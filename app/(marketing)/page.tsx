import type { Metadata } from "next";
import Link from "next/link";
import Cables from "@/components/marketing/Cables";
import ContactBand from "@/components/marketing/ContactBand";
import ProjectSteps from "@/components/marketing/ProjectSteps";
import Rack from "@/components/marketing/Rack";
import RackLights, { StatusLeds } from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";
import SiteWindow from "@/components/marketing/SiteWindow";
import {
  aboutContent,
  buildServices,
  careItems,
  contactInfo,
  projectSteps,
  siteConfig,
} from "@/lib/constants";
import { work } from "@/lib/work";

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: contactInfo.email,
  telephone: contactInfo.phone,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
};

/** Where each cable ends above its site window, matching Cables.tsx. */
const plugs = [
  "bg-lime lg:left-[25.9%]",
  "bg-orange lg:left-1/2",
  "bg-sky lg:left-[73.9%]",
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />

      <div className="mx-auto max-w-[80rem] px-5 pb-16 lg:pb-26">
        <section className="relative lg:mt-4 lg:pb-[270px]">
          <Cables />
          <div className="relative lg:grid lg:grid-cols-[48.4%_51.6%]">
            <div className="pb-10 pt-7 lg:max-w-[77%] lg:pt-6">
              <h1 className="font-display text-[3.1rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[min(5.25vw,4.3rem)]">
                <span className="block">Building a website is easy.</span>{" "}
                <span className="block">Keeping it alive is not.</span>
              </h1>
              <p className="mt-5 max-w-[34rem] text-xl leading-normal text-mist lg:mt-6 lg:text-[1.3rem]">
                Rkyves builds websites, online stores and business software, then
                looks after everything underneath them.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-8">
                <Link href="/contact" className="btn btn-lime">
                  Get in touch
                </Link>
                <Link href="/services" className="btn btn-outline">
                  See our services
                </Link>
              </div>
              <p className="mt-5 text-mist">No long-term contract, cancel anytime.</p>
              <div
                className="rack-perforation mt-7 rounded-md border-3 border-seam bg-bay p-2.5 lg:hidden"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between gap-3 rounded-sm border-2 border-seam bg-unit px-3 py-3">
                  <div className="flex items-center gap-3">
                    <span className="size-2.5 rounded-full bg-well" />
                    <RackVents compact bars={7} />
                  </div>
                  <div className="flex items-center gap-3">
                    <RackLights count={5} />
                    <span className="size-2.5 rounded-full bg-well" />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between px-1">
                  <StatusLeds count={3} />
                  <span className="font-display text-sm font-semibold tracking-wide text-mist">
                    RACK A · ONLINE
                  </span>
                </div>
              </div>
            </div>
            <Rack title="What we keep running for you" items={careItems} />
          </div>
          <div className="flex justify-center gap-8 py-1 lg:hidden" aria-hidden="true">
            <span className="flex flex-col items-center">
              <span className="h-3 w-5 rounded-t-[3px] bg-lime" />
              <span className="h-12 w-2.5 bg-lime" />
            </span>
            <span className="flex flex-col items-center">
              <span className="h-3 w-5 rounded-t-[3px] bg-orange" />
              <span className="h-12 w-2.5 bg-orange" />
            </span>
            <span className="flex flex-col items-center">
              <span className="h-3 w-5 rounded-t-[3px] bg-sky" />
              <span className="h-12 w-2.5 bg-sky" />
            </span>
          </div>
        </section>

        <section
          id="clients"
          aria-labelledby="clients-title"
          className="relative scroll-mt-20 lg:scroll-mt-[29rem]"
        >
          <h2
            id="clients-title"
            className="mt-6 font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:absolute lg:bottom-full lg:left-0 lg:mb-[270px] lg:mt-0 lg:max-w-[37.2%] lg:text-[min(3.3vw,2.6rem)]"
          >
            Open any of these. They are live right now.
          </h2>
          <ul className="mt-11 grid gap-12 md:grid-cols-3 md:gap-6 lg:mt-0 lg:gap-10">
            {work.map((item, index) => (
              <li key={item.id} className="group relative">
                <span
                  className={`absolute -top-4 left-10 h-5 w-7 rounded-t-[3px] lg:-top-5 lg:h-6 lg:w-8.5 lg:-translate-x-1/2 ${plugs[index]}`}
                  aria-hidden="true"
                />
                <SiteWindow
                  item={item}
                  sizes="(min-width: 1280px) 387px, (min-width: 768px) 32vw, 100vw"
                  className="relative group-hover:border-lime"
                />
                <h3 className="mt-4 font-display text-[1.45rem] font-semibold leading-tight text-white lg:mt-5 lg:text-[1.7rem]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 group-hover:text-lime"
                  >
                    {item.name}
                  </a>
                </h3>
                <p className="mt-1.5 text-mist">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="services" className="scroll-mt-18 bg-ice text-ink lg:scroll-mt-21">
        <div className="mx-auto max-w-[80rem] px-5 py-16 lg:py-26">
          <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[3.25rem]">
            What we build
          </h2>
          <ul className="mt-7 divide-y-3 divide-ink rounded-sm border-3 border-ink md:grid md:grid-cols-2 md:divide-y-0 lg:mt-11 lg:grid-cols-4">
            {buildServices.map((service) => (
              <li
                key={service.id}
                className="md:[&:nth-child(-n+2)]:border-b-3 md:odd:border-r-3 lg:[&:nth-child(-n+2)]:border-b-0 lg:[&:nth-child(-n+3)]:border-r-3"
              >
                <Link
                  href={`/services#${service.id}`}
                  className="block h-full px-5 py-6 hover:bg-white lg:px-6.5 lg:pb-10 lg:pt-7.5"
                >
                  <h3 className="font-display text-[1.45rem] font-semibold leading-[1.1] lg:min-h-16 lg:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-slate lg:mt-3.5 lg:text-lg lg:leading-normal">
                    {service.shortDescription}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-slate lg:text-lg">
            Running a restaurant?{" "}
            <Link
              href="/cullinos"
              className="font-medium text-ink underline underline-offset-4 hover:no-underline"
            >
              See what Cullinos does
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[80rem] px-5 py-16 lg:py-26">
        <section>
          <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
            How a project runs
          </h2>
          <ProjectSteps steps={projectSteps} />
        </section>

        <section className="mt-12 border-t-2 border-seam pt-12 lg:mt-24 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-22">
          <h2 className="max-w-[17ch] font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
            {aboutContent.promise}
          </h2>
          <div className="mt-4 text-xl leading-normal text-mist lg:mt-1.5 lg:text-[1.35rem]">
            <p>{aboutContent.founder}</p>
            <p className="mt-5">
              <Link
                href="/about"
                className="font-medium text-white underline underline-offset-4 hover:text-lime"
              >
                More about Rkyves
              </Link>
            </p>
          </div>
        </section>
      </div>

      <ContactBand />
    </>
  );
}
