import Image from "next/image";
import type { WorkItem } from "@/lib/work";

type SiteWindowProps = {
  item: WorkItem;
  sizes: string;
  loading?: "eager" | "lazy";
  className?: string;
};

/** A real screenshot in a small browser frame. */
export default function SiteWindow({
  item,
  sizes,
  loading = "lazy",
  className = "",
}: SiteWindowProps) {
  return (
    <div className={`overflow-hidden rounded-sm bg-unit lg:border-2 lg:border-seam ${className}`}>
      <div className="flex h-8 items-center gap-1.5 px-3 text-sm text-ice lg:h-9 lg:text-[0.9375rem]">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-[#5f8f92]" aria-hidden="true" />
        ))}
        <span className="ml-1.5">{item.domain}</span>
      </div>
      <Image
        src={item.image}
        alt={item.imageAlt}
        sizes={sizes}
        loading={loading}
        unoptimized
        className="aspect-[7/4] w-full object-cover object-top"
      />
    </div>
  );
}
