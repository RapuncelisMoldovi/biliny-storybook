import attack from "./skills/attack.png";
import flee from "./skills/flee.png";
import guard from "./skills/guard.png";
import klich from "./skills/klich.png";
import potionHealth from "./skills/potion_health.png";
import pryazha from "./skills/pryazha.png";
import rassechenie from "./skills/rassechenie.png";
import sglaz from "./skills/sglaz.png";
import sokrushenie from "./skills/sokrushenie.png";
import stoyka from "./skills/stoyka.png";
import vypad from "./skills/vypad.png";

/** The first painted skill icons, 256 px source, shown inside the 64 px tiles. */
export const SKILL_ART = {
  attack,
  flee,
  guard,
  klich,
  potion_health: potionHealth,
  pryazha,
  rassechenie,
  sglaz,
  sokrushenie,
  stoyka,
  vypad,
} as const;

export type SkillArt = keyof typeof SKILL_ART;
