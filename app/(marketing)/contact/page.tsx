import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageIntro from "@/components/marketing/PageIntro";
import {
  contactInfo,
  getMailtoUrl,
  getTelUrl,
  getWhatsAppUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send Rkyves a message, or reach us on WhatsApp, by phone or by email, to talk about a website, business software or hosting.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "WhatsApp",
    value: contactInfo.phone,
    href: getWhatsAppUrl(),
    icon: MessageCircle,
    external: true,
  },
  { label: "Call", value: contactInfo.phone, href: getTelUrl(), icon: Phone },
  { label: "Email", value: contactInfo.email, href: getMailtoUrl(), icon: Mail },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        title="Tell us what you need."
        lead="A new site, software for the business, or something you already run that needs looking after."
      />

      <div className="bg-ice text-ink">
        <div className="mx-auto max-w-[80rem] px-5 py-14 lg:grid lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-22">
          <section aria-labelledby="message-title">
            <h2
              id="message-title"
              className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[2.75rem]"
            >
              Send a message
            </h2>
            <p className="mt-3 text-lg text-slate">{contactInfo.replyTime}</p>
            <ContactForm />
          </section>

          <section aria-labelledby="direct-title" className="mt-16 lg:mt-0">
            <h2
              id="direct-title"
              className="font-display text-[2.2rem] font-semibold leading-[1.08] lg:text-[2.75rem]"
            >
              Reach us directly
            </h2>
            <p className="mt-3 text-lg text-slate">For a quick chat, WhatsApp is easiest.</p>
            <ul className="mt-7 grid gap-2 lg:divide-y-3 lg:divide-ink lg:rounded-sm lg:border-3 lg:border-ink">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label} className="rounded-sm bg-white lg:rounded-none lg:bg-transparent">
                  <a
                    href={href}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-white"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon className="size-6 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="block font-display text-xl font-semibold leading-tight">
                        {label}
                      </span>
                      <span className="text-slate">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
