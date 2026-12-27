import type { Metadata } from "next";
import Link from "next/link";
import MarketingShell from "@/components/marketing/MarketingShell";
import { StatusLeds } from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const places = [
  { href: "/services", label: "Services" },
  { href: "/cullinos", label: "Cullinos" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-[80rem] px-5 pb-20 pt-8 lg:grid lg:grid-cols-[48.4%_51.6%] lg:items-center lg:pb-32 lg:pt-20">
        <div className="lg:max-w-[28rem]">
          <h1 className="font-display text-[2.9rem] font-semibold leading-[1.02] text-white sm:text-6xl xl:text-[4.3rem]">
            This page isn&apos;t in our archives.
          </h1>
          <p className="mt-5 text-xl leading-normal text-mist lg:mt-6">
            The link may be old, or the page has moved.
          </p>
          <Link href="/" className="btn btn-lime mt-7 w-full sm:w-auto lg:mt-8">
            Back to home
          </Link>
          <div
            className="mt-7 flex items-center justify-between gap-3 rounded-sm bg-bay px-3 py-2.5 lg:hidden"
            aria-hidden="true"
          >
            <RackVents compact bars={8} />
            <StatusLeds count={4} />
          </div>
        </div>

        <nav
          aria-label="Other pages"
          className="mt-12 rounded-md bg-bay p-3 lg:mt-0 lg:border-3 lg:border-seam lg:p-4.5"
        >
          <p
            className="mb-2 flex h-34 items-center justify-center rounded-sm bg-unit font-display text-6xl font-semibold text-[#5f8f92] lg:border-2 lg:border-dashed lg:border-seam lg:bg-transparent"
            aria-hidden="true"
          >
            404
          </p>
          <ul className="space-y-2">
            {places.map((place) => (
              <li key={place.href}>
                <Link
                  href={place.href}
                  className="flex h-20 items-center gap-4 rounded-sm bg-unit px-6 font-display text-2xl font-semibold text-white hover:bg-[#1d585d] lg:border-2 lg:border-seam lg:hover:border-lime lg:hover:bg-unit"
                >
                  <span
                    className="h-4 w-7 rounded-[3px] border-3 border-well bg-lime"
                    aria-hidden="true"
                  />
                  {place.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </MarketingShell>
  );
}
