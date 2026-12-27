import Link from "next/link";
import RkyvesLogo from "@/components/RkyvesLogo";
import RackLights from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";
import {
  contactInfo,
  getMailtoUrl,
  getTelUrl,
  getWhatsAppUrl,
  services,
  siteConfig,
} from "@/lib/constants";

type FooterLink = { label: string; href: string };

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Services",
    links: services.map((service) => ({
      label: service.title,
      href: `/services#${service.id}`,
    })),
  },
  {
    heading: "Company",
    links: [
      { label: "Work", href: "/#clients" },
      { label: "Cullinos", href: "/cullinos" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Reach us",
    links: [
      { label: contactInfo.phone, href: getTelUrl() },
      { label: contactInfo.email, href: getMailtoUrl() },
      { label: "WhatsApp", href: getWhatsAppUrl() },
    ],
  },
];

const linkClass = "inline-block py-2 hover:text-lime lg:py-1.5";

function FooterAnchor({ label, href }: FooterLink) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {label}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={linkClass}
      {...(href.startsWith("http")
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-well text-mist">
      <div className="mx-auto max-w-[80rem] px-5 pb-28 pt-14 lg:pb-10 lg:pt-20">
        <div
          className="mb-8 flex items-center justify-between gap-3 rounded-sm border-2 border-seam bg-bay px-3 py-2.5 lg:hidden"
          aria-hidden="true"
        >
          <RackVents compact bars={8} />
          <RackLights count={6} />
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.3fr_0.8fr_1fr] lg:gap-10">
          <div>
            <RkyvesLogo size="lg" />
            <p className="mt-4">
              Pronounced “{siteConfig.pronunciation}”.
              <br />
              {contactInfo.city}
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="font-display text-lg font-semibold text-white">
                {column.heading}
              </h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterAnchor {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-seam pt-3 text-[0.9375rem] sm:flex sm:items-center sm:justify-between lg:mt-14">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="inline-block py-2 hover:text-lime">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-block py-2 hover:text-lime">
                Terms and conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
