import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { marketingFonts } from "@/lib/fonts";

/** Frame shared by every public page and the 404 page. */
export default function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${marketingFonts} marketing relative flex min-h-dvh flex-col bg-ink font-body text-[1.0625rem] leading-normal text-ice`}
    >
      <a
        href="#main"
        className="btn btn-lime absolute left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Skip to the page
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
