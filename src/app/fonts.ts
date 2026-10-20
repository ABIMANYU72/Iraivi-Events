import { Inter, Noto_Sans_Tamil, Noto_Serif_Tamil, Playfair_Display } from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-playfair",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

// Loaded now, used later through :lang(ta) rules. preload is off so Zone 1 pages do not pay for them.
export const notoSerifTamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-serif-tamil",
});

export const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-tamil",
});

export const fontVariables = [
  playfair.variable,
  inter.variable,
  notoSerifTamil.variable,
  notoSansTamil.variable,
].join(" ");
