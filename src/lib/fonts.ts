import { JetBrains_Mono, Roboto } from "next/font/google";
import localFont from "next/font/local";

// English text in Roboto, Bangla in Noto Serif Bengali; code in JetBrains Mono, with Noto Serif
// Bengali for the Bangla letters it does not have (see globals.css).
export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

// Bangla letters look smaller and thinner than Roboto's at the same size: they are drawn 12%
// larger, and normal text (400) uses the weight 500 (the face starts at 500, so the browser
// takes 500 for anything less). Only for Bangla letters: the rest stays Roboto's.
export const notoBengali = localFont({
  src: [{ path: "../fonts/noto-serif-bengali.woff2", weight: "500 900", style: "normal" }],
  variable: "--font-bengali",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    { prop: "size-adjust", value: "112%" },
    { prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1" },
  ],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
});

export const fontVariables = [roboto.variable, notoBengali.variable, jetbrainsMono.variable].join(" ");
