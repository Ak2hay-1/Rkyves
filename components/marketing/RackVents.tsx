type RackVentsProps = {
  bars?: number;
  className?: string;
  compact?: boolean;
};

/** Drawn server vents. Decoration only. */
export default function RackVents({
  bars = 8,
  className = "",
  compact = false,
}: RackVentsProps) {
  const gap = compact ? 7 : 13;
  const bar = compact ? 3.5 : 6;
  const height = compact ? 28 : 56;
  const width = (bars - 1) * gap + bar;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={`fill-ink ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: bars }, (_, i) => (
        <rect key={i} x={i * gap} width={bar} height={height} rx={bar / 2} />
      ))}
    </svg>
  );
}
