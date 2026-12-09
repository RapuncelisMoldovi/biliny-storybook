import "./stepper.css";

export type StepperProps = {
  /** Which direction the control spends a point. */
  sign: "+" | "−";
  disabled?: boolean;
  /** Names the stat it changes, for a screen reader: «Добавить Силу». */
  label: string;
  onClick?: () => void;
};

/** A 28 px square. One click, one point; disabled at the bounds. */
export function Stepper({ sign, disabled = false, label, onClick }: StepperProps) {
  return (
    <button
      type="button"
      className="stepper"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <span aria-hidden="true">{sign}</span>
    </button>
  );
}
