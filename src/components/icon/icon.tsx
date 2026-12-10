import goldSource from "../../assets/icons/gold.png";
import silverSource from "../../assets/icons/silver.png";
import "./icon.css";

export type IconName = "gold" | "silver";

export const ICON_NAMES: Record<IconName, string> = {
  gold: "Золото",
  silver: "Сребро",
};

const SOURCES: Record<IconName, string> = {
  gold: goldSource,
  silver: silverSource,
};

export type IconSize = 16 | 20 | 24 | 32;

export type IconProps = {
  name: IconName;
  /** Height and width; the source is 64 px and always downscaled, never stretched. */
  size?: IconSize;
  /** Accessible name. Omit when the icon repeats a label that is already on screen. */
  label?: string;
};

/**
 * Painted coin icons kept for the prototype. Gold and silver are the only painted
 * icons in the gallery; the prototype still draws the purse as a diamond and text.
 */
export function Icon({ name, size = 16, label }: IconProps) {
  return (
    <img
      className="icon"
      src={SOURCES[name]}
      width={size}
      height={size}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      draggable={false}
    />
  );
}
