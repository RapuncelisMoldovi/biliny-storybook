import "./toast.css";

export type ToastTone = "info" | "good" | "bad";

export type ToastProps = {
  tone?: ToastTone;
  children: string;
};

/** Rectangular notice from the prototype: info, good, bad. */
export function Toast({ tone = "info", children }: ToastProps) {
  const mark = tone === "good" ? "✓" : tone === "bad" ? "!" : "i";
  return (
    <div className={`toast toast--${tone}`} role="status">
      <span className="toast__mark" aria-hidden="true">{mark}</span>
      <span>{children}</span>
    </div>
  );
}
