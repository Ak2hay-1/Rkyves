import type { Item } from "@/lib/constants";
import RackLights from "@/components/marketing/RackLights";
import RackVents from "@/components/marketing/RackVents";

/** Drawn front of a rack unit: vents and lights. Decoration only, it shows no live status. */
function UnitFront() {
  return (
    <div className="hidden shrink-0 flex-col items-end gap-3.5 xl:flex" aria-hidden="true">
      <RackVents />
      <RackLights count={10} />
    </div>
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
    <div className={`flex items-stretch gap-1.5 lg:block ${className}`}>
      <span className="rack-rail w-2 shrink-0 rounded-sm lg:hidden" aria-hidden="true" />
      <div className="min-w-0 flex-1 rounded-md border-3 border-seam bg-bay px-3 pb-1.5 lg:px-4.5 lg:pb-2.5">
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
                <div className="mt-3 flex items-end justify-between gap-3 lg:hidden">
                  <RackVents compact bars={7} />
                  <RackLights count={6} />
                </div>
              </div>
              <UnitFront />
            </li>
          ))}
        </ul>
      </div>
      <span className="rack-rail w-2 shrink-0 rounded-sm lg:hidden" aria-hidden="true" />
    </div>
  );
}
