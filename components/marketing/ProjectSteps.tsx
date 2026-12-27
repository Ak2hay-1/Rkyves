import type { Item } from "@/lib/constants";

/** A short sequence drawn along one line. The last step is lit. */
export default function ProjectSteps({ steps }: { steps: Item[] }) {
  return (
    <ol className="mt-8 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-10 lg:border-t-3 lg:border-seam">
      {steps.map((step, index) => (
        <li key={step.title} className="relative pb-7 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-11">
          <span
            className={`absolute left-0 top-1 size-5.5 rounded-full bg-lime lg:-top-3 lg:border-3 lg:border-lime ${
              index === steps.length - 1 ? "bg-lime" : "lg:bg-ink"
            }`}
            aria-hidden="true"
          />
          <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-white lg:text-[1.7rem]">
            {step.title}
          </h3>
          <p className="mt-1.5 text-mist lg:mt-2 lg:text-lg">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
