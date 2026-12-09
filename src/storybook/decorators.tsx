import type { Decorator } from "@storybook/react-vite";
import { ScreenFrame } from "./screen-frame";

type GalleryGlobals = {
  motion?: string;
  slots?: string;
  grid?: string;
};

/**
 * One wrapper for every story: it carries the toolbar switches (motion, art-slot outlines,
 * the 4 px grid) and it is the only place that knows a screen needs a scaled 1440×900 frame.
 */
export const withGallery: Decorator = (Story, context) => {
  const globals = context.globals as GalleryGlobals;
  const isScreen = context.parameters.screen === true;

  return (
    <div
      className="sb-root"
      data-motion={globals.motion ?? "full"}
      data-slots={globals.slots ?? "off"}
      data-grid={globals.grid ?? "off"}
    >
      {isScreen ? (
        <ScreenFrame>
          <Story />
        </ScreenFrame>
      ) : (
        <Story />
      )}
    </div>
  );
};
