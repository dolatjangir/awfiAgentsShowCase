// Waves traced from the 1024px-wide reference. Each wave has a top and a bottom
// cubic edge; the fine contour lines are interpolated between the two.
type Wave = { top: number[]; bottom: number[]; color: string; opacity: number };

const waves: Wave[] = [
  { // left, back
    top: [0,77, 30,80, 65,110, 98,150, 135,193, 190,230, 345,275],
    bottom: [0,215, 40,185, 90,200, 140,232, 200,270, 260,290, 345,278],
    color: "#72b9f8", opacity: 0.7,
  },
  { // left, front
    top: [0,216, 25,190, 60,180, 95,187, 160,200, 220,265, 350,276],
    bottom: [0,312, 40,305, 90,285, 150,278, 220,272, 270,290, 350,278],
    color: "#4f8ff5", opacity: 0.6,
  },
  { // right, back
    top: [690,265, 760,247, 820,238, 872,200, 925,160, 950,95, 1024,97],
    bottom: [690,268, 770,285, 850,268, 910,232, 955,205, 985,182, 1024,180],
    color: "#66b4f8", opacity: 0.72,
  },
  { // right, front
    top: [695,282, 780,256, 850,272, 915,232, 955,207, 975,178, 1024,178],
    bottom: [695,284, 800,305, 880,305, 940,288, 975,278, 1000,270, 1024,268],
    color: "#5a8cf4", opacity: 0.55,
  },
];

const line = (p: number[]) => `M${p[0]} ${p[1]}C${p.slice(2).join(" ")}`;

// Closed shape: along the top edge, then back along the bottom edge.
function area({ top, bottom }: Wave) {
  const back: number[] = [];
  for (let i = bottom.length - 2; i >= 0; i -= 2) back.push(bottom[i], bottom[i + 1]);
  return `${line(top)}L${back[0]} ${back[1]}C${back.slice(2).join(" ")}Z`;
}

const between = (w: Wave, t: number) =>
  line(w.top.map((v, i) => Math.round((v + (w.bottom[i] - v) * t) * 10) / 10));

export default function HeroBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 46 1024 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/5 w-full md:h-full"
    >
      <defs>
        {waves.map((w, i) => (
          <linearGradient key={i} id={`wave-${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={w.color} stopOpacity={w.opacity} />
            <stop offset="0.45" stopColor={w.color} stopOpacity={w.opacity * 0.6} />
            <stop offset="1" stopColor={w.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {waves.map((w, i) => (
        <g key={i}>
          <path d={area(w)} fill={`url(#wave-${i})`} />
          <g fill="none" strokeWidth="0.7" vectorEffect="non-scaling-stroke">
            {Array.from({ length: 22 }, (_, n) => (
              <path
                key={n}
                d={between(w, n / 24)}
                stroke={n % 2 ? "#ffffff" : w.color}
                strokeOpacity={(1 - n / 22) * 0.55}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}