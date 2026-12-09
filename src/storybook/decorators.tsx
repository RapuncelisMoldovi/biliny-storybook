import type { Decorator } from "@storybook/react-vite";

type GalleryGlobals = {
  motion?: string;
  slots?: string;
  grid?: string;
};

/**
 * One wrapper for every story: it carries the toolbar switches (motion, art-slot
 * outlines, the 4 px grid). The gallery is components and patterns only, so there
 * is no screen frame to apply.
 */
export const withGallery: Decorator = (Story, context) => {
  const globals = context.globals as GalleryGlobals;

  return (
    <div
      className="sb-root"
      data-motion={globals.motion ?? "full"}
      data-slots={globals.slots ?? "off"}
      data-grid={globals.grid ?? "off"}
    >
      <Story />
    </div>
  );
};
