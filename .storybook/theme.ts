import { create } from "storybook/theming";

/** One dark theme for the manager and for every docs page. */
export const storybookTheme = create({
  base: "dark",
  brandTitle: "Былины · Storybook",
  brandUrl: "./",
  colorPrimary: "#c9a227",
  colorSecondary: "#c9a227",
  appBg: "#13100c",
  appContentBg: "#13100c",
  appPreviewBg: "#13100c",
  appBorderColor: "#3b3227",
  appBorderRadius: 8,
  fontBase: 'Arial, "Segoe UI", sans-serif',
  fontCode: 'Consolas, "Courier New", monospace',
  textColor: "#ece0c8",
  textInverseColor: "#13100c",
  textMutedColor: "#9a8c74",
  barBg: "#161310",
  barTextColor: "#b3a68d",
  barHoverColor: "#f0d98a",
  barSelectedColor: "#f0d98a",
  inputBg: "#181410",
  inputBorder: "#7d6a4f",
  inputTextColor: "#ece0c8",
  inputBorderRadius: 6,
});
