import { useState, useEffect } from 'react';
import { getNote, saveNote } from '../../lib/progress';

interface NoteEditorProps {
  lessonId: string;
  lessonTitle: string;
}

export function NoteEditor({ lessonId, lessonTitle }: NoteEditorProps) {
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existingNote = getNote(lessonId);
    if (existingNote) {
      setNote(existingNote);
    }
  }, [lessonId]);

  const handleSave = () => {
    saveNote(lessonId, note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="note-editor">
      <div className="note-editor__header">
        <h3 className="note-editor__title">📝 学习笔记</h3>
        <span className="note-editor__subtitle">{lessonTitle}</span>
      </div>
      <textarea
        className="note-editor__textarea"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="在这里记录你的学习心得、疑问或重要知识点..."
        rows={6}
      />
      <div className="note-editor__actions">
        <button className="note-editor__save" onClick={handleSave}>
          {saved ? '✅ 已保存' : '💾 保存笔记'}
        </button>
        <span className="note-editor__hint">
          {note.length > 0 ? `${note.length} 字` : '笔记会自动保存到本地'}
        </span>
      </div>
    </div>
  );
}
