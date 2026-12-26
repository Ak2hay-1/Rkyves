import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/marketing/LegalPage";
import { contactInfo, siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${siteConfig.name} collects, uses, and protects your information.`,
  alternates: { canonical: "/privacy" },
};

const lastUpdated = "August 24, 2026";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      lead={`How ${siteConfig.name} collects, uses, and protects information when you use our website and services.`}
      lastUpdated={lastUpdated}
    >
      <section>
        <h2>1. Who we are</h2>
        <p>
          {siteConfig.name} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates
          the website at <Link href="/">{siteConfig.url}</Link>. We provide technology and
          digital solutions for businesses, including websites, stores, admin tools, and
          related services.
        </p>
        <p>
          Contact: <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          {contactInfo.phone ? (
            <>
              {" "}
              ·{" "}
              <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>
                {contactInfo.phone}
              </a>
            </>
          ) : null}
          . Location: {contactInfo.address}.
        </p>
      </section>

      <section>
        <h2>2. Information we collect</h2>
        <p>We may collect:</p>
        <ul>
          <li>
            <strong>Contact details</strong> you submit through our contact form or by
            email/WhatsApp — such as name, email address, phone number, and message
            content.
          </li>
          <li>
            <strong>Service interest</strong> if you indicate which offering you want to
            discuss.
          </li>
          <li>
            <strong>Technical data</strong> that may be collected automatically by our
            hosting provider (for example IP address, browser type, and pages visited) for
            security, performance, and analytics.
          </li>
        </ul>
        <p>We do not knowingly collect personal information from children under 16.</p>
      </section>

      <section>
        <h2>3. How we use information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Respond to inquiries and provide quotes or project discussions</li>
          <li>Deliver and improve our website and services</li>
          <li>Send follow-up communications related to your request</li>
          <li>Maintain security, prevent abuse, and meet legal obligations</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </section>

      <section>
        <h2>4. Sharing and processors</h2>
        <p>
          We may share information with trusted service providers who help us operate the
          site — for example email delivery (Resend), hosting (Vercel), and domain/DNS
          providers. These parties process data only as needed to provide their services.
        </p>
        <p>
          We may also disclose information if required by law, or to protect the rights,
          safety, and security of {siteConfig.name}, our users, or others.
        </p>
      </section>

      <section>
        <h2>5. Retention</h2>
        <p>
          We keep inquiry and contact records for as long as needed to respond to you,
          manage ongoing work, and meet legal or accounting requirements. You may ask us
          to delete your contact details where we are not required to retain them.
        </p>
      </section>

      <section>
        <h2>6. Security</h2>
        <p>
          We take reasonable technical and organisational measures to protect personal
          data. No method of transmission or storage is completely secure; please use
          strong unique passwords for any accounts we provide as part of a project.
        </p>
      </section>

      <section>
        <h2>7. Your choices</h2>
        <p>
          You may request access to, correction of, or deletion of personal information we
          hold about you, or ask questions about this policy, by emailing{" "}
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>. Depending on
          your location, additional rights may apply under applicable law.
        </p>
      </section>

      <section>
        <h2>8. External links</h2>
        <p>
          Our site may link to third-party websites (including client projects). We are
          not responsible for the privacy practices of those sites. Review their policies
          before sharing information with them.
        </p>
      </section>

      <section>
        <h2>9. Changes</h2>
        <p>
          We may update this Privacy Policy from time to time. The &quot;Last
          updated&quot; date at the top of this page will change when we do. Continued use
          of the site after changes means you accept the updated policy.
        </p>
      </section>

      <p>
        See also our <Link href="/terms">Terms and conditions</Link>.
      </p>
    </LegalPage>
  );
}
