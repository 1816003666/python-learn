import { Button } from "../ui/Button";

export function RunButton({
  onRun,
  running,
  disabled,
}: {
  onRun: () => void;
  running: boolean;
  disabled?: boolean;
}) {
  return (
    <Button
      onClick={onRun}
      disabled={running || disabled}
      className="run-btn"
      size="lg"
    >
      {running ? (
        <>
          <span className="spinner" aria-hidden="true" />
          运行中…
        </>
      ) : (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
          </svg>
          运行代码
        </>
      )}
    </Button>
  );
}
