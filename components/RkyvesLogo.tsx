import Link from "next/link";

type RkyvesLogoProps = {
  size?: "md" | "lg";
  href?: string;
};

export default function RkyvesLogo({ size = "md", href = "/" }: RkyvesLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 text-white">
      <svg
        viewBox="0 0 24 24"
        className={size === "lg" ? "size-7" : "size-6"}
        aria-hidden="true"
      >
        <path
          d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4Z"
          fill="#c6f24e"
        />
      </svg>
      <span
        className={`font-display font-semibold leading-none ${
          size === "lg" ? "text-3xl" : "text-[1.6rem]"
        }`}
      >
        Rkyves
      </span>
    </span>
  );

  return href ? (
    <Link href={href} className="-my-2 inline-block shrink-0 py-2">
      {content}
    </Link>
  ) : (
    content
  );
}
