import amulet from "./gear/gear_amulet.png";
import belt from "./gear/gear_belt.png";
import boots from "./gear/gear_boots.png";
import charm from "./gear/gear_charm.png";
import chest from "./gear/gear_chest.png";
import gloves from "./gear/gear_gloves.png";
import helm from "./gear/gear_helm.png";
import legs from "./gear/gear_legs.png";
import ring from "./gear/gear_ring.png";
import weapon from "./gear/gear_weapon.png";

/** One painted silhouette per equipment slot; shared by the paper doll and the bag. */
export const GEAR_ART = {
  weapon,
  chest,
  helm,
  legs,
  gloves,
  boots,
  belt,
  ring,
  amulet,
  charm,
} as const;

export type GearArt = keyof typeof GEAR_ART;
