import type { Metadata } from "next";
import MarketingShell from "@/components/marketing/MarketingShell";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <MarketingShell>{children}</MarketingShell>;
}
