import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import "./button.css";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "default" | "gold" | "primary";

export type ButtonProps = {
  /** Compact, ordinary, or the taller modal action. Padding follows the prototype. */
  size?: ButtonSize;
  /** Iron is the workhorse. Gold confirms. `primary` is the same gold button. */
  variant?: ButtonVariant;
  /** 32 px square, as the item-card close control. */
  square?: boolean;
  /** Cinzel and wide tracking, as «Путешествие» in the header. */
  display?: boolean;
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
  /** A toggle, not a one-shot action: «На всю ширину» and the like. Forwarded, like `aria-label`. */
  "aria-pressed"?: boolean;
};

const classes = (props: ButtonProps) =>
  [
    "btn",
    `btn--${props.size ?? "md"}`,
    props.variant && props.variant !== "default" ? `btn--${props.variant}` : "",
    props.square ? "btn--square" : "",
    props.display ? "btn--display" : "",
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
        aria-pressed={props["aria-pressed"]}
        aria-disabled={props.disabled ? true : undefined}
        aria-busy={props.pending ? true : undefined}
        tabIndex={props.disabled ? -1 : undefined}
        onClick={props.disabled ? (event) => event.preventDefault() : props.onClick}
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
      aria-pressed={props["aria-pressed"]}
      title={props.title}
      onClick={props.onClick}
    >
      {body}
    </button>
  );
}
