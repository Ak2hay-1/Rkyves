import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/marketing/ContactBand";
import PageIntro from "@/components/marketing/PageIntro";
import Rack from "@/components/marketing/Rack";
import { buildServices, careItems, hostingService } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description:
    "Websites, online stores, admin panels, integrations, ERP and POS software, and the hosting, security and backups that keep them running.",
};

const ports = ["bg-lime", "bg-orange", "bg-sky"];
const index = [hostingService, ...buildServices];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="We build it, then keep it running."
        lead="From your first website to the software that runs the business, with the hosting and care underneath."
      >
        <nav aria-label="Services on this page" className="mt-9 lg:mt-14">
          <ul className="rounded-md bg-bay p-2 lg:grid lg:grid-cols-5 lg:gap-2 lg:border-3 lg:border-seam">
            {index.map((service, i) => (
              <li key={service.id} className="mb-2 last:mb-0 lg:mb-0">
                <a
                  href={`#${service.id}`}
                  className="flex h-full items-center gap-3.5 rounded-sm bg-unit px-4 py-3.5 font-display text-lg font-semibold leading-tight text-white hover:bg-[#1d585d] lg:flex-col lg:items-start lg:justify-between lg:gap-8 lg:border-2 lg:border-seam lg:py-5 lg:text-[1.35rem] lg:hover:border-lime"
                >
                  <span
                    className={`h-4 w-7 shrink-0 rounded-[3px] border-3 border-well ${ports[i % ports.length]}`}
                    aria-hidden="true"
                  />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section
        id={hostingService.id}
        className="scroll-mt-18 bg-ink lg:scroll-mt-21 lg:border-t-2 lg:border-seam"
      >
        <div className="mx-auto max-w-[80rem] px-5 py-16 lg:grid lg:grid-cols-[48.4%_51.6%] lg:py-26">
          <div className="pb-9 lg:max-w-[28rem]">
            <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
              {hostingService.title}
            </h2>
            <p className="mt-4 text-xl leading-normal text-mist lg:mt-6">
              {hostingService.description}
            </p>
            <h3 className="mt-7 font-display text-xl font-semibold text-white lg:mt-9">
              Also included
            </h3>
            <ul className="mt-3 space-y-2.5">
              {hostingService.features.map((feature) => (
                <Feature key={feature} port="bg-lime border-seam">
                  {feature}
                </Feature>
              ))}
            </ul>
            <p className="mt-7 text-mist lg:mt-9">No long-term contract, cancel anytime.</p>
          </div>
          <Rack title="What we keep running for you" items={careItems} headingLevel="h3" />
        </div>
      </section>

      <div className="bg-ice text-ink">
        <div className="mx-auto max-w-[80rem] divide-y-3 divide-ink px-5">
          {buildServices.map((service, i) => (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-18 py-14 lg:grid lg:scroll-mt-21 lg:grid-cols-[48.4%_51.6%] lg:py-22"
            >
              <div className="lg:max-w-[29rem]">
                <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[3.25rem]">
                  {service.title}
                </h2>
                <p className="mt-4 text-lg leading-normal text-slate lg:mt-6 lg:text-xl">
                  {service.description}
                </p>
                {service.id === "erp-pos" ? (
                  <p className="mt-5 text-slate lg:text-lg">
                    For restaurants, we make{" "}
                    <Link
                      href="/cullinos"
                      className="font-medium text-ink underline underline-offset-4 hover:no-underline"
                    >
                      Cullinos
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
              <ul className="mt-8 grid gap-2 self-start lg:mt-1 lg:gap-0 lg:overflow-hidden lg:rounded-sm lg:border-3 lg:border-ink">
                {service.features.map((feature) => (
                  <Feature
                    key={feature}
                    port={`${ports[(i + 1) % ports.length]} border-ink`}
                    className="rounded-sm bg-white px-5 py-4 lg:rounded-none lg:border-b-3 lg:border-ink lg:bg-transparent lg:px-6.5 lg:text-lg lg:last:border-b-0"
                  >
                    {feature}
                  </Feature>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <ContactBand />
    </>
  );
}

function Feature({
  port,
  className = "",
  children,
}: {
  port: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <li className={`flex items-center gap-3.5 ${className}`}>
      <span
        className={`h-4 w-6 shrink-0 rounded-[3px] border-3 ${port}`}
        aria-hidden="true"
      />
      {children}
    </li>
  );
}
