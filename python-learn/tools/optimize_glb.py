#!/usr/bin/env python3
"""Optimize a GLB file by resizing textures to max 1024px and converting
   opaque PNG textures to JPEG. This is a standalone Python fallback when
   @gltf-transform/cli is unavailable.

   Usage: python optimize_glb.py input.glb output.glb [--max-size 1024]
"""
import struct, json, io, sys, os

# GLB constants
GLB_MAGIC = 0x46546C67  # "glTF" little-endian
GLB_VERSION = 2
CHUNK_JSON = 0x4E4F534A  # "JSON" little-endian
CHUNK_BIN  = 0x004E4942  # "BIN\0" little-endian

MAX_SIZE = int(sys.argv[3]) if len(sys.argv) > 3 else 1024

def read_glb(path):
    with open(path, "rb") as f:
        data = f.read()
    magic, version, total_len = struct.unpack_from("<III", data, 0)
    assert magic == GLB_MAGIC, f"Bad magic: {magic:#x}"
    assert version == GLB_VERSION, f"Bad version: {version}"
    assert total_len == len(data), f"Length mismatch: header={total_len}, file={len(data)}"

    offset = 12
    chunks = []
    while offset < len(data):
        chunk_len, chunk_type = struct.unpack_from("<II", data, offset)
        chunk_data = data[offset + 8 : offset + 8 + chunk_len]
        chunks.append((chunk_type, chunk_data))
        # 4-byte align
        padded = (chunk_len + 3) & ~3
        offset += 8 + padded
    return chunks

def parse_chunks(chunks):
    """Return (gltf_json_dict, bin_bytes)."""
    gltf = None
    bin_data = None
    for ctype, cdata in chunks:
        if ctype == CHUNK_JSON:
            gltf = json.loads(cdata.decode("utf-8"))
        elif ctype == CHUNK_BIN:
            bin_data = bytearray(cdata)
    assert gltf is not None, "No JSON chunk"
    return gltf, bin_data

def optimize_image(raw_bytes, mime_type, max_size):
    """Return (new_bytes, new_mime) — resized & format-converted."""
    from PIL import Image
    img = Image.open(io.BytesIO(raw_bytes))

    # Resize if too large
    w, h = img.size
    if max(w, h) > max_size:
        ratio = max_size / max(w, h)
        new_w = int(w * ratio)
        new_h = int(h * ratio)
        img = img.resize((new_w, new_h), Image.LANCZOS)

    # Check for alpha channel / transparency
    has_alpha = img.mode in ("RGBA", "LA", "PA") or (img.mode == "P" and "transparency" in img.info)

    if has_alpha:
        # Keep PNG but optimize
        out = io.BytesIO()
        img.save(out, format="PNG", optimize=True)
        new_mime = "image/png"
    else:
        # Convert to RGB and save as JPEG (much smaller)
        if img.mode != "RGB":
            img = img.convert("RGB")
        out = io.BytesIO()
        img.save(out, format="JPEG", quality=85, optimize=True)
        new_mime = "image/jpeg"

    new_bytes = out.getvalue()
    print(f"    {mime_type} {w}x{h} -> {img.size[0]}x{img.size[1]} {new_mime}: {len(raw_bytes)} -> {len(new_bytes)} bytes")
    return new_bytes, new_mime

def rebuild_glb(gltf, bin_data):
    """Rebuild GLB after images in bin_data have been modified.
       We need to rebuild all bufferViews that reference image data,
       then regenerate the binary chunk.

       Strategy: collect all bufferViews, rebuild the binary buffer in order,
       updating byteOffset/byteLength as needed.
    """
    buffer_views = gltf.get("bufferViews", [])
    images = gltf.get("images", [])
    buffers = gltf.get("buffers", [])

    # Strip MMD extras from primitives (bones, IKs, rigidBodies, etc.)
    # These can be 250KB+ per primitive × 19 = ~4.8MB of JSON bloat.
    for mesh in gltf.get("meshes", []):
        mesh.pop("extras", None)
        mesh.pop("weights", None)
        for prim in mesh.get("primitives", []):
            prim.pop("extras", None)
            # Also strip morph targets if any survived
            prim.pop("targets", None)
    print("Stripped mesh/primitive extras (MMD physics data)")

    # Extract original image data and optimize
    optimized_images = {}  # image_index -> (new_bytes, new_mime)
    for i, img in enumerate(images):
        if "bufferView" not in img:
            print(f"  Image {i}: no bufferView (URI-based?), skipping")
            continue
        bv_idx = img["bufferView"]
        bv = buffer_views[bv_idx]
        offset = bv.get("byteOffset", 0)
        length = bv["byteLength"]
        raw = bytes(bin_data[offset : offset + length])
        mime = img.get("mimeType", "image/png")
        print(f"  Image {i}: bufferView {bv_idx}, {length} bytes, {mime}")
        new_bytes, new_mime = optimize_image(raw, mime, MAX_SIZE)
        optimized_images[i] = (new_bytes, new_mime)

    if not optimized_images:
        print("No images to optimize.")
        return None, None

    # Now rebuild the binary buffer.
    # We need to handle ALL bufferViews, not just image ones.
    # Simplest approach: rebuild the entire buffer by concatenating
    # all bufferViews in order, using optimized data for image bufferViews.

    # Map: which bufferViews are images
    image_bv_map = {}  # bv_idx -> (new_bytes, new_mime, img_idx)
    for img_idx, (new_bytes, new_mime) in optimized_images.items():
        bv_idx = images[img_idx]["bufferView"]
        image_bv_map[bv_idx] = (new_bytes, new_mime, img_idx)

    new_bin = bytearray()
    new_buffer_views = []

    for i, bv in enumerate(buffer_views):
        old_offset = bv.get("byteOffset", 0)
        old_length = bv["byteLength"]

        if i in image_bv_map:
            new_bytes, new_mime, img_idx = image_bv_map[i]
            new_offset = len(new_bin)
            new_bin.extend(new_bytes)
            # Pad to 4-byte alignment
            pad = (4 - (len(new_bin) % 4)) % 4
            new_bin.extend(b"\x00" * pad)
            new_bv = dict(bv)
            new_bv["byteOffset"] = new_offset
            new_bv["byteLength"] = len(new_bytes)
            new_buffer_views.append(new_bv)
            # Update image mimeType
            images[img_idx]["mimeType"] = new_mime
        else:
            # Copy original data
            old_data = bytes(bin_data[old_offset : old_offset + old_length])
            new_offset = len(new_bin)
            new_bin.extend(old_data)
            pad = (4 - (len(new_bin) % 4)) % 4
            new_bin.extend(b"\x00" * pad)
            new_bv = dict(bv)
            new_bv["byteOffset"] = new_offset
            new_buffer_views.append(new_bv)

    # Update gltf
    gltf["bufferViews"] = new_buffer_views
    if buffers:
        buffers[0]["byteLength"] = len(new_bin)

    return gltf, bytes(new_bin)

def write_glb(gltf, bin_data, path):
    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    # Pad JSON to 4-byte alignment
    json_pad = (4 - (len(json_bytes) % 4)) % 4
    json_bytes += b" " * json_pad

    # Pad binary to 4-byte alignment
    bin_pad = (4 - (len(bin_data) % 4)) % 4
    bin_data_padded = bin_data + b"\x00" * bin_pad

    json_chunk = struct.pack("<II", len(json_bytes), CHUNK_JSON) + json_bytes
    bin_chunk = struct.pack("<II", len(bin_data_padded), CHUNK_BIN) + bin_data_padded

    total_len = 12 + len(json_chunk) + len(bin_chunk)
    header = struct.pack("<III", GLB_MAGIC, GLB_VERSION, total_len)

    with open(path, "wb") as f:
        f.write(header)
        f.write(json_chunk)
        f.write(bin_chunk)

    print(f"Wrote {path}: {total_len} bytes ({total_len / 1024 / 1024:.1f} MB)")

def main():
    if len(sys.argv) < 3:
        print("Usage: python optimize_glb.py input.glb output.glb [--max-size 1024]")
        sys.exit(1)

    input_path = sys.argv[1]
    output_path = sys.argv[2]

    print(f"Reading: {input_path}")
    file_size = os.path.getsize(input_path)
    print(f"Input size: {file_size} bytes ({file_size / 1024 / 1024:.1f} MB)")

    chunks = read_glb(input_path)
    gltf, bin_data = parse_chunks(chunks)

    num_images = len(gltf.get("images", []))
    num_textures = len(gltf.get("textures", []))
    num_bv = len(gltf.get("bufferViews", []))
    print(f"GLB: {num_images} images, {num_textures} textures, {num_bv} bufferViews")
    print(f"Binary buffer: {len(bin_data)} bytes")

    new_gltf, new_bin = rebuild_glb(gltf, bin_data)
    if new_gltf is None:
        print("Nothing to do.")
        sys.exit(0)

    write_glb(new_gltf, new_bin, output_path)

    out_size = os.path.getsize(output_path)
    print(f"Output size: {out_size} bytes ({out_size / 1024 / 1024:.1f} MB)")
    print(f"Reduction: {file_size / out_size:.1f}x")

if __name__ == "__main__":
    main()
