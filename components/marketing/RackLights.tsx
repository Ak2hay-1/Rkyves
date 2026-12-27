type RackLightsProps = {
  count: number;
  className?: string;
};

/** Decorative rack LEDs. The last light stays dim; the lime ones blink. */
export default function RackLights({ count, className = "" }: RackLightsProps) {
  return (
    <svg
      width={count * 16}
      height="10"
      viewBox={`0 0 ${count * 16} 10`}
      className={className}
      aria-hidden="true"
      data-rack-lights=""
    >
      {Array.from({ length: count }, (_, i) => {
        const live = i < count - 1;
        return (
          <circle
            key={i}
            cx={5 + i * 16}
            cy="5"
            r="5"
            className={live ? "rack-led fill-lime" : "fill-seam"}
            style={
              live
                ? {
                    animationDelay: `${(i % 6) * 0.18}s`,
                    animationDuration: `${1.55 + (i % 3) * 0.22}s`,
                  }
                : undefined
            }
          />
        );
      })}
    </svg>
  );
}

type StatusLedsProps = {
  count?: number;
  className?: string;
};

/** Compact blinking LEDs for headers, rails and faceplates. */
export function StatusLeds({ count = 3, className = "" }: StatusLedsProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
      data-rack-lights=""
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="rack-led size-2 rounded-full bg-lime shadow-[0_0_6px_rgba(198,242,78,0.55)]"
          style={{
            animationDelay: `${i * 0.24}s`,
            animationDuration: `${1.6 + (i % 3) * 0.2}s`,
          }}
        />
      ))}
    </span>
  );
}
