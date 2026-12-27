import type { Metadata } from "next";
import ContactBand from "@/components/marketing/ContactBand";
import PageIntro from "@/components/marketing/PageIntro";
import ProjectSteps from "@/components/marketing/ProjectSteps";
import { aboutContent, siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Rkyves is a technology company in Mumbai that builds websites and business software, and stays to keep them working.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Technology built around your business."
        lead={aboutContent.founder}
      />

      <section className="bg-ice text-ink">
        <div className="mx-auto max-w-[80rem] px-5 py-16 lg:py-26">
          <div className="lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <h2 className="max-w-[17ch] font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[3.25rem]">
              {aboutContent.promise}
            </h2>
            <div className="mt-5 space-y-5 text-lg leading-normal text-slate lg:mt-1.5 lg:text-xl">
              {aboutContent.why.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <h2 className="mt-16 font-display text-[2.2rem] font-semibold leading-[1.08] lg:mt-26 lg:text-[3.25rem]">
            How we work
          </h2>
          <ul className="mt-7 grid gap-2 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-[3px] lg:rounded-sm lg:border-3 lg:border-ink lg:bg-ink">
            {aboutContent.approach.map((item) => (
              <li key={item.title} className="rounded-sm bg-white px-5 py-6 lg:rounded-none lg:bg-ice lg:px-6.5 lg:pb-9 lg:pt-7.5">
                <h3 className="font-display text-[1.45rem] font-semibold leading-tight lg:text-[1.7rem]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-slate lg:mt-2.5 lg:text-lg">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-[80rem] px-5 py-16 lg:py-26">
        <section>
          <h2 className="max-w-[24ch] font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
            Start with a website. Add the rest when you need it.
          </h2>
          <ProjectSteps steps={aboutContent.growth} />
        </section>

        <section className="mt-12 pt-12 lg:mt-24 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:border-t-2 lg:border-seam lg:pt-22">
          <div>
            <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
              Where we are heading
            </h2>
            <p className="mt-4 text-xl leading-normal text-mist lg:mt-6">
              {aboutContent.vision}
            </p>
          </div>
          <div className="mt-12 lg:mt-0">
            <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] text-white lg:text-[3.25rem]">
              How to say it
            </h2>
            <p className="mt-4 text-xl leading-normal text-mist lg:mt-6">
              {siteConfig.name} is pronounced “{siteConfig.pronunciation}”.
            </p>
          </div>
        </section>
      </div>

      <ContactBand />
    </>
  );
}
