import type { CSSProperties, ReactNode, SVGProps } from "react";

/** One colour for daytime and one for night. The theme picks between them. */
export const ink = (day: string, night: string) => `light-dark(${day}, ${night})`;

type CutProps = SVGProps<SVGPathElement> & { d: string; color: string; lift?: number };

/** A piece of cut paper: a shadow on whatever is behind it, a fill and a pale cut edge. */
export function Cut({ d, color, lift = 9, ...props }: CutProps) {
  return (
    <g>
      <path d={d} transform={`translate(${lift} ${-lift * 0.35})`} className="paper-shadow" />
      <path d={d} style={{ fill: color }} className="paper-edge" {...props} />
    </g>
  );
}

type LayerProps = {
  /** Order in which the layers stand up. The first one is furthest away. */
  order: number;
  /** How far the layer slides when the pointer moves. */
  depth?: number;
  children: ReactNode;
};

export function Layer({ order, depth = 0, children }: LayerProps) {
  return (
    <div className="layer" style={{ "--order": order, "--depth": depth } as CSSProperties}>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="layer-art" aria-hidden>
        {children}
      </svg>
    </div>
  );
}

export function Cloud({
  x,
  y,
  scale = 1,
  drift = 40,
}: {
  x: number;
  y: number;
  scale?: number;
  drift?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="drift" style={{ "--drift": `${drift}px` } as CSSProperties}>
        <Cut
          d="M0 60 C-34 60 -40 14 -4 14 C2 -26 62 -34 78 2 C112 -14 146 14 132 34 C158 36 156 60 134 60 Z"
          color={ink("#ffffff", "#33406f")}
          lift={7}
        />
      </g>
    </g>
  );
}

export function SunAndMoon({ x, y, r = 62 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.45} style={{ fill: ink("#ffffff55", "#ffffff12") }} />
      <circle cx={x} cy={y} r={r} style={{ fill: ink("#ffcf33", "#fff3cf") }} />
      <g style={{ fill: ink("transparent", "#e2d3a6") }}>
        <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} />
        <circle cx={x + r * 0.32} cy={y + r * 0.3} r={r * 0.13} />
        <circle cx={x + r * 0.2} cy={y - r * 0.45} r={r * 0.09} />
      </g>
    </g>
  );
}

const starSpots = [
  [90, 330],
  [210, 420],
  [330, 300],
  [455, 390],
  [560, 310],
  [640, 440],
  [735, 335],
  [850, 300],
  [930, 410],
  [1040, 325],
  [1130, 430],
  [1235, 300],
  [1330, 400],
  [1440, 320],
  [1530, 440],
  [505, 180],
  [700, 120],
  [890, 170],
  [1080, 100],
  [610, 60],
  [980, 40],
  [300, 120],
  [1300, 150],
];

export function Stars() {
  return (
    <g style={{ fill: ink("transparent", "#fff6d8") }}>
      {starSpots.map(([x, y], index) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2} Z`}
          className="twinkle"
          style={{ animationDelay: `${(index % 7) * -0.6}s` }}
        />
      ))}
    </g>
  );
}

/** The paper plane that links the chapters. It flies along the path when a page opens. */
export function PaperPlane({ id, path }: { id: string; path: string }) {
  return (
    <g>
      <mask id={`${id}-trail`} maskUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="1300">
        <path d={path} pathLength={1} className="trail-reveal" />
      </mask>
      <path
        d={path}
        mask={`url(#${id}-trail)`}
        className="trail"
        style={{ stroke: ink("#ffffff", "#ffffff99") }}
      />
      <g className="plane" style={{ offsetPath: `path("${path}")` }}>
        <path d="M38 0 L-34 -30 L-18 0 Z" style={{ fill: ink("#ffffff", "#fff6e0") }} />
        <path d="M38 0 L-34 26 L-18 0 Z" style={{ fill: ink("#dfe6f2", "#cfc6e6") }} />
        <path d="M38 0 L-18 0 L-22 14 Z" style={{ fill: ink("#aebbd2", "#9c93bd") }} />
      </g>
    </g>
  );
}

export function Palm({
  x,
  y,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}) {
  const leaf = ink("#1f9d6b", "#1c6a63");
  const leafDark = ink("#137a55", "#134f52");
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <Cut
        d="M-12 0 C-6 -90 6 -170 46 -240 L62 -232 C32 -160 20 -84 16 0 Z"
        color={ink("#a8683c", "#5b3f56")}
      />
      <g className="sway">
        <path d="M54 -238 C0 -300 -70 -290 -104 -236 C-54 -256 0 -250 54 -238 Z" style={{ fill: leafDark }} />
        <path
          d="M54 -238 C100 -310 180 -300 214 -236 C156 -262 104 -254 54 -238 Z"
          style={{ fill: leafDark }}
        />
        <path d="M54 -238 C10 -260 -60 -230 -74 -160 C-34 -206 10 -226 54 -238 Z" style={{ fill: leaf }} />
        <path d="M54 -238 C106 -262 172 -226 184 -156 C146 -206 102 -226 54 -238 Z" style={{ fill: leaf }} />
        <path d="M54 -238 C38 -300 62 -346 112 -356 C84 -318 74 -280 54 -238 Z" style={{ fill: leaf }} />
        <circle cx="46" cy="-228" r="11" style={{ fill: ink("#7a4a2a", "#3d2c46") }} />
        <circle cx="66" cy="-224" r="11" style={{ fill: ink("#8f5833", "#49344f") }} />
      </g>
    </g>
  );
}

export function RoundTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-7 0 L-5 -70 L5 -70 L7 0 Z" style={{ fill: ink("#8a5a3b", "#4a3650") }} />
      <Cut
        d="M0 -168 C46 -168 62 -128 52 -100 C70 -72 40 -44 0 -46 C-40 -44 -70 -72 -52 -100 C-62 -128 -46 -168 0 -168 Z"
        color={ink("#2ba36f", "#1d6562")}
        lift={6}
      />
      <path d="M0 -58 L0 -124 M0 -86 L18 -106 M0 -76 L-18 -98" className="twig" />
    </g>
  );
}

export const windowLight = ink("#24406b", "#ffd877");
