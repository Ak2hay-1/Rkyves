import type { Item } from "@/lib/constants";

/** Drawn front of a rack unit: vents and lights. Decoration only, it shows no live status. */
function UnitFront() {
  return (
    <div className="hidden shrink-0 flex-col items-end gap-3.5 xl:flex" aria-hidden="true">
      <svg width="97" height="56" viewBox="0 0 97 56" className="fill-ink">
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={i * 13} width="6" height="56" rx="3" />
        ))}
      </svg>
      <Lights count={10} />
    </div>
  );
}

function Lights({ count, className = "" }: { count: number; className?: string }) {
  return (
    <svg
      width={count * 16}
      height="10"
      viewBox={`0 0 ${count * 16} 10`}
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={5 + i * 16}
          cy="5"
          r="5"
          className={i < count - 1 ? "fill-lime" : "fill-seam"}
        />
      ))}
    </svg>
  );
}

function Screws() {
  const screw = "absolute left-2.5 size-2.5 rounded-full bg-well lg:left-3.5";
  return (
    <>
      <span className={`${screw} top-2.5`} aria-hidden="true" />
      <span className={`${screw} bottom-2.5`} aria-hidden="true" />
    </>
  );
}

type RackProps = {
  title: string;
  items: Item[];
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * The care services drawn as units in a rack.
 * From lg up its height is fixed (800px for five units), because the home page
 * cables leave it at known points.
 */
export default function Rack({
  title,
  items,
  headingLevel: Heading = "h2",
  className = "",
}: RackProps) {
  const ItemHeading = Heading === "h2" ? "h3" : "h4";

  return (
    <div
      className={`rounded-md border-3 border-seam bg-bay px-3 pb-1.5 lg:px-4.5 lg:pb-2.5 ${className}`}
    >
      <Heading className="flex h-12 items-center px-1 font-display text-lg font-semibold text-mist lg:h-13.5 lg:text-xl">
        {title}
      </Heading>
      <ul>
        {items.map((item) => (
          <li
            key={item.title}
            className="relative mb-2 rounded-sm border-2 border-seam bg-unit px-8 py-4 lg:flex lg:h-34.5 lg:items-center lg:justify-between lg:gap-4 lg:py-0 lg:pl-10 lg:pr-6"
          >
            <Screws />
            <div className="max-w-88">
              <ItemHeading className="font-display text-[1.45rem] font-semibold leading-tight text-white lg:text-[1.7rem]">
                {item.title}
              </ItemHeading>
              <p className="mt-1 leading-snug text-[#d3e4e3]">{item.description}</p>
              <Lights count={6} className="mt-3 lg:hidden" />
            </div>
            <UnitFront />
          </li>
        ))}
      </ul>
    </div>
  );
}
