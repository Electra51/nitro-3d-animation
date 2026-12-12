import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { displayFont } from "./fonts";
import "./globals.css";
import "./stage.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const title = "Nitro Energy Drink";
const description =
  "Nitro energy drink: zero sugar, full flavour. Five high-intensity flavours since 2002.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: title,
  openGraph: {
    title,
    description,
    siteName: title,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
