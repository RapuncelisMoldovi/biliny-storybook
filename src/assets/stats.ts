/** The five stat marks from the prototype hero sheet. */
export const STAT_MARK = {
  str: "⚔️",
  agi: "🏹",
  mind: "🔮",
  will: "🛡️",
  vit: "❤️",
} as const;

export type StatIcon = keyof typeof STAT_MARK;
