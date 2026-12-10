import type { ReactNode } from "react";
import "./carved-frame.css";

export type CarvedFrameProps = {
  children?: ReactNode;
  label?: string;
};

/** The heavy frame around a map or a hero doll. Corners are rivets, not a generated portrait. */
export function CarvedFrame({ children, label }: CarvedFrameProps) {
  return (
    <section className="carved" aria-label={label}>
      {children}
    </section>
  );
}
