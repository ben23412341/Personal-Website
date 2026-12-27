import * as React from "react";

/**
 * The faces of the Experience deck: one line drawing per entry, seen while the
 * cards are stacked and on their way out, then gone once the writing is in.
 *
 * Every drawing shares a 320x240 field and is cropped to the card, so nothing
 * that matters sits in the outer 20 units top or bottom. In the resting hand
 * the cards on the left show their left edge and the cards on the right their
 * right, so each drawing carries interest all the way out to its sides.
 */

/** Coordinates are rounded so the server and every browser print the same. */
const r = (n: number) => Math.round(n * 10) / 10;

/** Half a pitch, goal at the top. To scale: 4.29 units to the metre. */
function Pitch() {
  return (
    <>
      {[0, 2, 4, 6].map((i) => (
        <rect
          key={i}
          x={14 + i * 41.7}
          y={14}
          width={41.7}
          height={240}
          fill="currentColor"
          stroke="none"
          opacity={0.06}
        />
      ))}
      <path d="M14 260V14H306V260" />
      <path d="M144 14V7H176V14" />
      <path d="M120.7 14V37.6H199.3V14" />
      <path d="M73.5 14V85H246.5V14" />
      <path d="M129.3 85A39 39 0 0 0 190.7 85" />
      <circle cx={160} cy={61} r={1.6} fill="currentColor" />
      <path d="M14 23A9 9 0 0 0 23 14M297 14A9 9 0 0 0 306 23" />
      <path d="M14 214H306M121 214A39 39 0 0 1 199 214" />
    </>
  );
}

/** Half-heights of the waveform's bars, from the left edge to the middle. */
const WAVE = [
  8, 16, 30, 46, 62, 48, 70, 84, 58, 36, 52, 74, 60, 34, 20, 28, 14, 8,
];

/** A recording: the waveform, with a play button in the gap at its centre. */
function Waveform() {
  const bars = [
    ...WAVE.map((h, i) => ({ x: 10 + i * 6.6, h })),
    ...WAVE.map((h, i) => ({ x: 310 - i * 6.6, h: WAVE[(i * 5 + 3) % 18] })),
  ];
  return (
    <>
      <path d="M0 120H320" opacity={0.4} />
      {bars.map(({ x, h }) => (
        <path key={x} d={`M${r(x)} ${120 - h}V${120 + h}`} strokeWidth={1.6} />
      ))}
      <circle cx={160} cy={120} r={26} fill="#101010" />
      <path d="M153 108L172 120L153 132Z" fill="currentColor" />
    </>
  );
}

const NODES: readonly [number, number, number][] = [
  // x, y, radius
  [18, 62, 2], [40, 150, 3], [66, 96, 5], [84, 188, 2], [104, 48, 3],
  [124, 132, 3], [150, 82, 2], [160, 176, 5], [188, 118, 3], [196, 46, 2],
  [220, 160, 2], [226, 82, 5], [250, 122, 3], [258, 42, 3], [262, 194, 3],
  [282, 88, 2], [290, 152, 6], [306, 50, 2], [312, 112, 3], [312, 200, 2],
];
/** Every pair of nodes close enough to be joined. */
const EDGES = NODES.flatMap(([x1, y1], i) =>
  NODES.slice(i + 1)
    .filter(([x2, y2]) => (x2 - x1) ** 2 + (y2 - y1) ** 2 < 72 ** 2)
    .map(([x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`),
).join("");

/** A knowledge society, as a graph. */
function Network() {
  return (
    <>
      <path d={EDGES} opacity={0.55} />
      {NODES.map(([x, y, size]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={size}
          fill={size > 4 ? "#101010" : "currentColor"}
        />
      ))}
    </>
  );
}

/** The three houses, drawn up as an elevation. */
function Houses() {
  return (
    <>
      <path d="M0 192H320" />
      <path d="M0 198H320" opacity={0.35} strokeDasharray="3 5" />
      {[14, 118, 222].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {/* Roof, with the truss inside it */}
          <path d="M-6 118L42 70L90 118Z" />
          <path
            d="M42 70V118M42 118L18 94M42 118L66 94M18 94V118M66 94V118"
            opacity={0.5}
          />
          {/* Walls, door and window */}
          <path d="M2 118V192M82 118V192" />
          <path d="M14 192V144H36V192M31 169V171" />
          <path d="M48 144H72V166H48ZM60 144V166M48 155H72" />
          {/* Dimension line */}
          <path d="M2 48H82M2 43V53M82 43V53" opacity={0.5} />
        </g>
      ))}
    </>
  );
}

/** Costa Rica: a low sun, a volcano and the Pacific. */
function Coast() {
  const swell = (y: number, shift: number) =>
    `M${-40 + shift} ${y}` + "q10 -9 20 0t20 0".repeat(10);
  return (
    <>
      <circle cx={62} cy={86} r={30} />
      <circle cx={62} cy={86} r={40} opacity={0.5} />
      <circle cx={62} cy={86} r={51} opacity={0.3} />
      <circle cx={62} cy={86} r={63} opacity={0.18} />
      <path
        d="M-10 160L40 146L84 128L150 62Q160 54 170 62L236 128L282 146L330 160"
        fill="#101010"
      />
      <path d="M150 62Q160 70 170 62" />
      <path
        d="M118 126L156 84M202 126L166 84M140 140L159 104M182 140L164 106"
        opacity={0.45}
      />
      <path d="M160 48Q152 40 160 32T158 14" opacity={0.6} />
      <rect y={160} width={320} height={90} fill="#101010" stroke="none" />
      <path d="M0 160H320" />
      <path d={swell(174, 0)} opacity={0.8} />
      <path d={swell(189, 12)} opacity={0.6} />
      <path d={swell(204, 4)} opacity={0.45} />
      <path d={swell(219, 16)} opacity={0.3} />
    </>
  );
}

/** One ear of wheat along a cubic, as grains either side of its stem. */
const STEM = [
  [158, 214], [84, 208], [34, 158], [44, 44],
] as const;
const GRAINS = Array.from({ length: 11 }, (_, i) => {
  const t = 0.3 + i * 0.066;
  const u = 1 - t;
  const at = (k: 0 | 1) =>
    u ** 3 * STEM[0][k] +
    3 * u * u * t * STEM[1][k] +
    3 * u * t * t * STEM[2][k] +
    t ** 3 * STEM[3][k];
  const slope = (k: 0 | 1) =>
    u * u * (STEM[1][k] - STEM[0][k]) +
    2 * u * t * (STEM[2][k] - STEM[1][k]) +
    t * t * (STEM[3][k] - STEM[2][k]);
  return {
    x: r(at(0)),
    y: r(at(1)),
    angle: r((Math.atan2(slope(1), slope(0)) * 180) / Math.PI),
  };
});

function WheatEar() {
  const grain = "M0 0C4 -6 13 -6 19 0C13 4 4 4 0 0Z";
  return (
    <>
      <path
        d={`M${STEM[0].join(" ")}C${STEM.slice(1)
          .map((p) => p.join(" "))
          .join(" ")}`}
      />
      {GRAINS.map(({ x, y, angle }) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <path d={grain} transform={`rotate(${r(angle - 34)})`} />
          <path d={grain} transform={`rotate(${r(angle + 34)}) scale(1 -1)`} />
        </g>
      ))}
      <path d={grain} transform="translate(44 44) rotate(-82)" />
    </>
  );
}

/** Two ears of wheat, meeting under whatever sits in the middle. */
function Wheat() {
  return (
    <>
      <WheatEar />
      <g transform="translate(320 0) scale(-1 1)">
        <WheatEar />
      </g>
    </>
  );
}

/** Stands in for any entry that has no drawing of its own yet. */
function Rings() {
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={160} cy={120} r={14 + i * 16} />
      ))}
    </>
  );
}

const DRAWINGS: Record<string, () => React.JSX.Element> = {
  "cherry-beach-soccer-camps": Pitch,
  "educational-content": Waveform,
  tks: Network,
  "raise-a-roof-jamaica": Houses,
  "costa-rica-trip-fundraiser": Coast,
  "st-anns-food-bank": Wheat,
};

/**
 * A card's face, laid over the card itself. Clear by default, which is the
 * settled value; the section brings it up for the stacked deck.
 */
export function ExperienceArt({ slug }: { slug: string }) {
  const Drawing = DRAWINGS[slug] ?? Rings;

  return (
    <div
      data-card-art
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border border-white/30 bg-[radial-gradient(120%_110%_at_50%_0%,#1d1d1d,#0c0c0c_70%)] shadow-[0_18px_50px_rgba(0,0,0,0.75)]"
      style={{ opacity: 0 }}
    >
      <svg
        viewBox="0 0 320 240"
        preserveAspectRatio={
          Drawing === Pitch ? "xMidYMin slice" : "xMidYMid slice"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full text-white/55"
      >
        <Drawing />
      </svg>
      {/* The inner rule of a playing card */}
      <div className="absolute inset-[7px] border border-white/10" />
    </div>
  );
}
