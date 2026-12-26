import { Saira, Saira_Semi_Condensed } from "next/font/google";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  display: "swap",
});

const sairaSemi = Saira_Semi_Condensed({
  variable: "--font-saira-semi",
  weight: ["500", "600"],
  subsets: ["latin"],
  display: "swap",
});

/** Typefaces of the public site. The staff and client areas keep Inter. */
export const marketingFonts = `${saira.variable} ${sairaSemi.variable}`;
