import "./knot-divider.css";

/** A forged rule: a fading gold line with a diamond in the middle. */
export function KnotDivider() {
  return (
    <div className="knot" role="separator">
      <span aria-hidden="true" />
    </div>
  );
}
