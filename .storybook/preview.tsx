import type { Preview } from "@storybook/react-vite";
import { withGallery } from "../src/storybook/decorators";
import { storybookTheme } from "./theme";
import "../src/styles/index.css";

const preview: Preview = {
  decorators: [withGallery],
  initialGlobals: {
    motion: "full",
    slots: "off",
    grid: "off",
  },
  globalTypes: {
    motion: {
      description: "Motion preference for the ambient and interaction layers",
      toolbar: {
        title: "Motion",
        icon: "play",
        items: [
          { value: "full", title: "Full motion" },
          { value: "reduced", title: "Reduced motion" },
        ],
        dynamicTitle: true,
      },
    },
    slots: {
      description: "Outline every art slot with its id and size",
      toolbar: {
        title: "Art slots",
        icon: "outline",
        items: [
          { value: "off", title: "Slots hidden" },
          { value: "on", title: "Slots outlined" },
        ],
        dynamicTitle: true,
      },
    },
    grid: {
      description: "Overlay the 4 px spacing grid",
      toolbar: {
        title: "Grid",
        icon: "grid",
        items: [
          { value: "off", title: "Grid off" },
          { value: "on", title: "4 px grid" },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: "centered",
    docs: { theme: storybookTheme },
    controls: { expanded: true },
    a11y: { test: "error" },
    options: {
      storySort: {
        order: ["Foundations", "Components", "Patterns", "Screens", "Contributing"],
      },
    },
  },
};

export default preview;
