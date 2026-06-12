import { Lexend, Nunito_Sans, JetBrains_Mono } from "next/font/google";

// Display — Lexend: calm, highly legible, modern healthcare
export const display = Lexend({
  subsets: ["latin", "latin-ext"], // latin-ext = Czech diakritika
  weight: ["400", "500", "600", "700"],
  variable: "--ff-display",
  display: "swap",
});

// Body — Nunito Sans: warm, friendly, trustworthy
export const body = Nunito_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--ff-body",
  display: "swap",
});

// Mono — labels, hours, prices
export const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--ff-mono",
  display: "swap",
});
