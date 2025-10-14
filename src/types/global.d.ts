// Global type declarations

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test";
      NEXT_PUBLIC_ANALYTICS_ID?: string;
      NEXT_PUBLIC_SITE_URL?: string;
      NEXT_PUBLIC_GA_ID?: string;
      NEXT_PUBLIC_VERCEL_URL?: string;
    }
  }

  // Extend Window interface for browser-specific APIs
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }

  // CSS Custom Properties
  interface CSSProperties {
    [key: `--${string}`]: string | number;
  }
}

// Module declarations for non-TypeScript modules
declare module "*.svg" {
  import React from "react";
  const SVG: React.VFC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.webp" {
  const content: string;
  export default content;
}

declare module "*.avif" {
  const content: string;
  export default content;
}

declare module "*.gif" {
  const content: string;
  export default content;
}

declare module "*.ico" {
  const content: string;
  export default content;
}

// Next.js specific types
declare module "next" {
  interface NextPageContext {
    query: Record<string, string | string[] | undefined>;
  }
}

// Tailwind CSS class names type (for future use)
// type TailwindClassName = string;

export {};
