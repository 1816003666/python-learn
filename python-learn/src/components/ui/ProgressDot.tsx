export function ProgressDot({
  state,
}: {
  state: "done" | "current" | "todo";
}) {
  return <span className={`dot dot--${state}`} aria-hidden="true" />;
}
