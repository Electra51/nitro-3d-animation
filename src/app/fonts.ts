import localFont from "next/font/local";

export const displayFont = localFont({
  src: "./fonts/Sakana.ttf",
  weight: "800",
  style: "normal",
  display: "swap",
  variable: "--font-nitro-display",
  preload: true,
  adjustFontFallback: false,
});
