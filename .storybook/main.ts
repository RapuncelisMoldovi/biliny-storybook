import type { StorybookConfig } from "@storybook/react-vite";

/**
 * The gallery is a documentation artifact: it must build from a clean clone with no
 * sibling checkout of the game repository, so nothing here reads outside this repo.
 */
const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    // Relative base lets the same build serve a Pages subpath or a domain root.
    return { ...config, base: process.env.STORYBOOK_BASE ?? "./" };
  },
  features: { onboarding: false },
  core: {
    disableTelemetry: true,
  },
  docs: {
    defaultName: "Docs",
  },
};

export default config;
