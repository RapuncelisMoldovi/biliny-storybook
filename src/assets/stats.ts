import agi from "./stats/stat-agi.png";
import mind from "./stats/stat-mind.png";
import str from "./stats/stat-str.png";
import vit from "./stats/stat-vit.png";
import will from "./stats/stat-will.png";

/** The five painted stat icons, 48 px source, shown at 24 px. */
export const STAT_ICON = { str, agi, mind, will, vit } as const;

export type StatIcon = keyof typeof STAT_ICON;
