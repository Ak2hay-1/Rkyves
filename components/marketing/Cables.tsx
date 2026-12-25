/**
 * Three cables from the rack to the site windows on the home page, lg and up.
 * Drawn on a 1240 x 1070 field: the rack is 800 tall with its left edge at 600,
 * the windows start at 1070. Widths stretch with the page, heights are fixed.
 */
const cables = [
  {
    className: "stroke-lime",
    path: "M606 127H560C500 127 490 187 490 247V880C490 960 420 968 320 968H200C120 968 100 1000 100 1070",
  },
  {
    className: "stroke-orange",
    path: "M606 273H576C534 273 522 323 522 383V890C522 970 620 950 620 1030V1070",
  },
  {
    className: "stroke-sky",
    path: "M606 419H590C562 419 554 459 554 509V860C554 930 620 926 720 926H1020C1120 926 1139 970 1139 1070",
  },
];

export default function Cables() {
  return (
    <svg
      viewBox="0 0 1240 1070"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden size-full lg:block"
      fill="none"
      aria-hidden="true"
    >
      {cables.map((cable, index) => (
        <g key={cable.className} vectorEffect="non-scaling-stroke">
          <path
            d={cable.path}
            className="stroke-well"
            strokeWidth="16"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={cable.path}
            pathLength={1}
            className={`cable ${cable.className}`}
            style={{ animationDelay: `${index * 0.12}s` }}
            strokeWidth="9"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </svg>
  );
}
