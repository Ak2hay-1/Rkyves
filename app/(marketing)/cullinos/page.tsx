import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/marketing/ContactBand";
import RackLights, { StatusLeds } from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";
import SiteWindow from "@/components/marketing/SiteWindow";
import {
  contactInfo,
  cullinosProduct,
  getMailtoUrl,
  getTelUrl,
  getWhatsAppUrl,
} from "@/lib/constants";
import { work } from "@/lib/work";

export const metadata: Metadata = {
  title: "Cullinos: restaurant software",
  description: cullinosProduct.description,
  alternates: { canonical: "/cullinos" },
};

const demoMessage = "Hello Rkyves, I'd like a Cullinos demo.";
const cullinosSite = work.find((item) => item.id === "cullinos")!;

export default function CullinosPage() {
  return (
    <>
      <section className="mx-auto max-w-[80rem] px-5 pb-16 pt-8 lg:grid lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16 lg:pb-26 lg:pt-14">
        <div>
          <h1 className="font-display text-[3.1rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {cullinosProduct.name}
          </h1>
          <p className="mt-2 font-display text-2xl font-semibold text-lime lg:text-[1.75rem]">
            {cullinosProduct.tagline}
          </p>
          <p className="mt-5 max-w-[34rem] text-xl leading-normal text-mist lg:mt-6">
            {cullinosProduct.description} Made by Rkyves.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8">
            <Link href="/contact" className="btn btn-lime">
              Book a demo
            </Link>
            <a
              href={cullinosProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Visit cullinos.com
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-mist">
            <li>
              <a
                href={getWhatsAppUrl(demoMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-2 hover:text-lime"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={getTelUrl()} className="inline-block py-2 hover:text-lime">
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a
                href={getMailtoUrl("Cullinos enquiry")}
                className="inline-block py-2 hover:text-lime"
              >
                {contactInfo.email}
              </a>
            </li>
          </ul>
          <div
            className="mt-7 flex items-center justify-between gap-3 rounded-sm bg-bay px-3 py-2.5 lg:hidden"
            aria-hidden="true"
          >
            <RackVents compact bars={8} />
            <div className="flex items-center gap-3">
              <StatusLeds count={3} />
              <RackLights count={4} />
            </div>
          </div>
        </div>
        <SiteWindow
          item={cullinosSite}
          sizes="(min-width: 1280px) 628px, (min-width: 1024px) 50vw, 100vw"
          loading="eager"
          className="mt-10 lg:mt-0"
        />
      </section>

      <div className="bg-ice text-ink">
        <div className="mx-auto max-w-[80rem] px-5 py-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:py-26">
          <section>
            <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[3.25rem]">
              What it does
            </h2>
            <ul className="mt-7 grid gap-2 lg:mt-10 lg:divide-y-3 lg:divide-ink lg:rounded-sm lg:border-3 lg:border-ink">
              {cullinosProduct.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3.5 rounded-sm bg-white px-5 py-4 lg:rounded-none lg:bg-transparent lg:px-6 lg:text-lg">
                  <span
                    className="h-4 w-6 shrink-0 rounded-[3px] border-3 border-ink bg-orange"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 lg:mt-0">
            <h2 className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[3.25rem]">
              Plans
            </h2>
            <ul className="mt-7 grid gap-2 lg:mt-10 lg:divide-y-3 lg:divide-ink lg:rounded-sm lg:border-3 lg:border-ink">
              {cullinosProduct.plans.map((plan) => (
                <li
                  key={plan.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-0.5 rounded-sm bg-white px-5 py-4 lg:rounded-none lg:bg-transparent lg:px-6"
                >
                  <h3 className="font-display text-xl font-semibold leading-tight lg:text-[1.45rem]">
                    {plan.name}
                  </h3>
                  <p className="font-display text-xl font-semibold lg:text-[1.45rem]">
                    {plan.price}
                  </p>
                  <p className="w-full text-slate">{plan.limits}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-slate">
              All prices per month, excl. GST.{" "}
              <a
                href={cullinosProduct.pricingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline underline-offset-4 hover:no-underline"
              >
                Full plan details on cullinos.com
              </a>
            </p>
          </section>
        </div>
      </div>

      <ContactBand
        title="Tell us about your restaurant, and we will show you Cullinos."
        whatsappMessage={demoMessage}
      />
    </>
  );
}
