import Link from "next/link";
import { contactInfo, getWhatsAppUrl } from "@/lib/constants";

/** Closing call to action used at the foot of the public pages. */
export default function ContactBand({
  title = "Tell us what you need built, or what you need looked after.",
  whatsappMessage,
}: {
  title?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-lime text-ink">
      <div className="mx-auto max-w-[80rem] px-5 py-16 lg:py-24">
        <h2 className="max-w-[56rem] text-balance font-display text-[2.35rem] font-semibold leading-[1.05] lg:text-[4rem]">
          {title}
        </h2>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-9">
          <Link href="/contact" className="btn btn-ink">
            Send a message
          </Link>
          <a
            href={getWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink-outline"
          >
            WhatsApp us
          </a>
        </div>
        <p className="mt-5">{contactInfo.replyTime}</p>
      </div>
    </section>
  );
}
