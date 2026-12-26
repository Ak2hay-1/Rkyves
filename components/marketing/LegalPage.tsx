import PageIntro from "@/components/marketing/PageIntro";

type LegalPageProps = {
  title: string;
  lead: string;
  lastUpdated: string;
  children: React.ReactNode;
};

/** Reading layout for the privacy policy and the terms. */
export default function LegalPage({ title, lead, lastUpdated, children }: LegalPageProps) {
  return (
    <>
      <PageIntro title={title} lead={lead} />
      <div className="bg-ice text-ink">
        <div className="legal mx-auto max-w-[80rem] px-5 py-14 lg:py-22">
          <div className="max-w-[44rem] text-lg leading-relaxed text-slate">
            <p>Last updated: {lastUpdated}</p>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
