import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./fonts/inter.css";
import { ThemeWrapper } from "./components/ThemeWrapper";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Only load necessary weights
  display: "swap",
  preload: true,
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Only preload if actually used
});

export const metadata: Metadata = {
  title: "Tegra Kmd - Entrepreneur & Designer | Digital Agency Portfolio",
  description:
    "Entrepreneur & Designer specializing in digital design, web development, and AI integration. Explore my portfolio, projects, and digital agency services.",
  keywords: [
    "Tegra Kmd",
    "Entrepreneur",
    "Designer",
    "Digital Agency",
    "Web Design",
    "Portfolio",
    "UI/UX",
    "React",
    "Next.js",
    "Tailark",
  ],
  authors: [{ name: "Tegra Kmd" }],
  creator: "Tegra Kmd",
  openGraph: {
    title: "Tegra Kmd - Entrepreneur & Designer",
    description:
      "Entrepreneur & Designer specializing in digital design and web development",
    type: "website",
    locale: "en_US",
    siteName: "Tegra Kmd Portfolio",
    images: [
      {
        url: "/tegrakmd.webp",
        width: 1200,
        height: 630,
        alt: "Tegra Kmd - Entrepreneur & Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tegra Kmd - Entrepreneur & Designer",
    description:
      "Entrepreneur & Designer specializing in digital design and web development",
    images: ["/tegrakmd.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Replace with actual code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="bg-sidebar-primary-foreground no-scrollbar">
      <body
        className={cn(
          inter.variable,
          geistSans.variable,
          geistMono.variable,
          "font-inter antialiased  w-full min-w-[250px]"
        )}>
        <ThemeWrapper>
          <div className="from-muted/50 to-background  no-scrollbar  ">
            {children}
            <Analytics />
          </div>
        </ThemeWrapper>
      </body>
    </html>
  );
}
