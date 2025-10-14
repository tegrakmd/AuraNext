// Path configuration for the project
// This centralizes all path aliases and makes them easily maintainable

export const paths = {
  // Source directories
  components: "@/components",
  lib: "@/lib",
  types: "@/types",
  utils: "@/lib/utils",
  config: "@/config",

  // App directory (Next.js 13+)
  app: "@/app",
  appComponents: "@/app/components",
  appLib: "@/app/lib",

  // Public assets
  public: "@/public",
  images: "@/public",
  fonts: "@/app/fonts",

  // UI components
  ui: "@/components/ui",

  // Specific component groups
  features: "@/components/features",
  forms: "@/components/forms",
  icons: "@/components/icons",
  logos: "@/components/logos",
} as const;

// Helper function to create path aliases
export const createPath = (
  base: keyof typeof paths,
  ...segments: string[]
): string => {
  return [paths[base], ...segments].join("/");
};

// Common path helpers
export const getComponentPath = (componentName: string): string =>
  createPath("components", componentName);

export const getUIPath = (componentName: string): string =>
  createPath("ui", componentName);

export const getImagePath = (imageName: string): string =>
  createPath("images", imageName);

export const getFontPath = (fontName: string): string =>
  createPath("fonts", fontName);

// Type for path keys (useful for autocomplete)
export type PathKey = keyof typeof paths;
