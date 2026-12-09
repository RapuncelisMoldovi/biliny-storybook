import goldSource from "../../assets/icons/gold.png";
import silverSource from "../../assets/icons/silver.png";
import heartSource from "../../assets/icons/heart.png";
import "./icon.css";

export type IconName = "gold" | "silver" | "heart";

export const ICON_NAMES: Record<IconName, string> = {
  gold: "Золото",
  silver: "Сребро",
  heart: "Здоровье",
};

const SOURCES: Record<IconName, string> = {
  gold: goldSource,
  silver: silverSource,
  heart: heartSource,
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
 * Painted coin and heart icons. At 16 px they sit beside a bar or a price; the image is
 * decorative by default so a screen reader hears the number once, not the noun twice.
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
