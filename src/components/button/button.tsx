import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import "./button.css";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "default" | "primary" | "gold" | "blue" | "ghost";

export type ButtonProps = {
  /** Visual size. Height is fixed: 32, 44 or 52. */
  size?: ButtonSize;
  /** `primary` and `gold` share the confirming gold fill from the prototype. */
  variant?: ButtonVariant;
  /** Optional 16 px glyph, decorative by default. */
  icon?: ReactNode;
  /** Fills the container width. */
  wide?: boolean;
  /** Async action in flight: `aria-busy`, the label dims, focus stays. */
  pending?: boolean;
  /** Renders an anchor, so Ctrl-click and middle-click survive. */
  href?: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  title?: string;
  "aria-label"?: string;
};

const classes = (props: ButtonProps) =>
  [
    "btn",
    `btn--${props.size ?? "md"}`,
    props.variant && props.variant !== "default" ? `btn--${props.variant}` : "",
    props.wide ? "btn--wide" : "",
    props.className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

export function Button(props: ButtonProps) {
  const body = (
    <>
      {props.icon ? (
        <span className="btn__icon" aria-hidden="true">
          {props.icon}
        </span>
      ) : null}
      {props.children}
    </>
  );

  if (props.href) {
    return (
      <a
        className={classes(props)}
        style={props.style}
        href={props.href}
        title={props.title}
        aria-label={props["aria-label"]}
        onClick={props.onClick}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes(props)}
      style={props.style}
      disabled={props.disabled}
      aria-busy={props.pending ? true : undefined}
      aria-label={props["aria-label"]}
      title={props.title}
      onClick={props.onClick}
    >
      {body}
    </button>
  );
}
