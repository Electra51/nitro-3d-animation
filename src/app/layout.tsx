import Navbar from "@/shared/Navbar";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const sakana = localFont({
  src: "../../public/fonts/Sakana.ttf",
  variable: "--font-sakana",
});

export const metadata: Metadata = {
  title: "Nitro — Energy Drink",
  description: "Zero sugar, full flavour. Nitro energy drink since 2002.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sakana.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
