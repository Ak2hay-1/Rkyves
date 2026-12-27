import type { CSSProperties } from "react";

type LedRole = "power" | "disk" | "net" | "io";

const activityRoles: LedRole[] = ["disk", "net", "io", "disk", "net"];

function roleFor(index: number, count: number): LedRole | "off" {
  if (index === count - 1) return "off";
  if (index === 0) return "power";
  return activityRoles[(index - 1) % activityRoles.length];
}

function activityStyle(index: number): CSSProperties {
  return {
    animationDelay: `${((index * 0.37) % 1.4).toFixed(2)}s`,
    animationDuration: `${0.82 + (index % 5) * 0.17}s`,
  };
}

type RackLightsProps = {
  count: number;
  className?: string;
};

/** Decorative rack LEDs: steady power, irregular activity, one unlit spare. */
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
        const role = roleFor(i, count);
        return (
          <circle
            key={i}
            cx={5 + i * 16}
            cy="5"
            r="5"
            className={
              role === "off"
                ? "fill-seam"
                : role === "power"
                  ? "rack-led rack-led-power fill-lime"
                  : `rack-led rack-led-${role} fill-lime`
            }
            style={role === "power" || role === "off" ? undefined : activityStyle(i)}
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

/** Compact status LEDs for headers and faceplates. */
export function StatusLeds({ count = 3, className = "" }: StatusLedsProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
      data-rack-lights=""
    >
      {Array.from({ length: count }, (_, i) => {
        const role = i === 0 ? "power" : activityRoles[(i - 1) % activityRoles.length];
        return (
          <span
            key={i}
            className={`rack-led rack-led-${role} size-2 rounded-full bg-lime`}
            style={role === "power" ? undefined : activityStyle(i)}
          />
        );
      })}
    </span>
  );
}
