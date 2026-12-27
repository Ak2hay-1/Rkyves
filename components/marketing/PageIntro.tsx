import { StatusLeds } from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";

type PageIntroProps = {
  title: string;
  lead?: string;
  children?: React.ReactNode;
};

/** Heading block at the top of every inner page. */
export default function PageIntro({ title, lead, children }: PageIntroProps) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[80rem] px-5 pb-14 pt-8 lg:pb-20 lg:pt-16">
        <h1 className="max-w-[18ch] text-balance font-display text-[2.9rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-[38rem] text-xl leading-normal text-mist lg:mt-7 lg:text-[1.35rem]">
            {lead}
          </p>
        ) : null}
        <div
          className="mt-7 flex items-center justify-between gap-3 rounded-sm border-2 border-seam bg-bay px-3 py-2.5 lg:hidden"
          aria-hidden="true"
        >
          <RackVents compact bars={8} />
          <StatusLeds count={4} />
        </div>
        {children}
      </div>
    </section>
  );
}
