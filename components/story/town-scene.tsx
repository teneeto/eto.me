"use client";

import { useState, type CSSProperties } from "react";
import { pullRequests } from "@/lib/pull-requests";
import { Cloud, Cut, ink, Layer, PaperPlane, RoundTree, Stars, SunAndMoon } from "./paper";

type House = {
  x: number;
  w: number;
  top: number;
  day: string;
  night: string;
  roof: "gable" | "step" | "curve";
  windows: number;
};

const ground = 846;

/** Five townhouses that share 29 windows, one for each pull request. */
const houses: House[] = [
  { x: 410, w: 150, top: 560, day: "#f2542d", night: "#8f3555", roof: "gable", windows: 6 },
  { x: 560, w: 164, top: 500, day: "#f7b32b", night: "#9a6240", roof: "step", windows: 6 },
  { x: 724, w: 150, top: 548, day: "#1fa187", night: "#1f6673", roof: "curve", windows: 6 },
  { x: 874, w: 164, top: 490, day: "#f27c9a", night: "#8a3f72", roof: "gable", windows: 6 },
  { x: 1038, w: 150, top: 552, day: "#7b5cd6", night: "#4d3d99", roof: "step", windows: 5 },
];

function roofPath({ x, w, top, roof }: House) {
  const mid = x + w / 2;
  if (roof === "gable") return `M${x} ${ground} V${top} L${mid} ${top - 96} L${x + w} ${top} V${ground} Z`;
  if (roof === "curve")
    return `M${x} ${ground} V${top} C${x + 30} ${top - 6} ${x + 26} ${top - 84} ${mid} ${top - 90} C${x + w - 26} ${top - 84} ${x + w - 30} ${top - 6} ${x + w} ${top} V${ground} Z`;
  const step = w / 7;
  return `M${x} ${ground} V${top} h${step} v-30 h${step} v-30 h${step} v-30 h${step} v30 h${step} v30 h${step} v30 h${step} V${ground} Z`;
}

const spots = houses.flatMap((house) =>
  Array.from({ length: house.windows }, (_, index) => ({
    x: house.x + 13 + (index % 3) * ((house.w - 20) / 3),
    y: house.top + 18 + Math.floor(index / 3) * 82,
  })),
);

const fullDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export function TownScene() {
  const [active, setActive] = useState(pullRequests.findIndex(({ number }) => number === 39652));
  const pullRequest = pullRequests[active] ?? pullRequests[0];

  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={1130} y={390} r={56} />
        <Cloud x={350} y={370} />
        <Cloud x={1220} y={450} scale={0.8} drift={-30} />
        <Cut
          d="M-60 900 V700 H60 V600 L110 540 L160 600 V680 H260 V560 H300 L316 440 L332 560 H372 V700 H1230 V600 H1330 V500 L1370 420 L1410 500 V640 H1520 V560 H1660 V900 Z"
          color={ink("#93bdeb", "#26326f")}
        />
      </Layer>
      <div className="layer" style={{ "--order": 1, "--depth": 14 } as CSSProperties}>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
          className="layer-art"
          role="group"
          aria-label="29 windows, each linking to a merged pull request"
        >
          {houses.map((house) => (
            <g key={house.x}>
              <Cut d={roofPath(house)} color={ink(house.day, house.night)} />
              <circle
                cx={house.x + house.w / 2}
                cy={house.top - 28}
                r={12}
                style={{ fill: ink("#fffdf6", "#1a1f45") }}
              />
              <path
                d={`M${house.x + house.w / 2 - 20} ${ground} V${ground - 58} Q${house.x + house.w / 2} ${ground - 84} ${house.x + house.w / 2 + 20} ${ground - 58} V${ground} Z`}
                style={{ fill: ink("#4a2f2a", "#17122e") }}
              />
            </g>
          ))}
          {pullRequests.map((item, index) => {
            const { x, y } = spots[index];
            return (
              <a
                key={item.number}
                href={`https://github.com/Expensify/App/pull/${item.number}`}
                aria-label={`${item.title}, merged ${fullDate.format(new Date(item.merged))}`}
                className="town-window"
                style={{ "--window": index } as CSSProperties}
                data-active={index === active || undefined}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <rect x={x - 3} y={y - 6} width={46} height={76} fill="transparent" />
                <path
                  d={`M${x} ${y + 62} V${y + 16} Q${x + 20} ${y - 8} ${x + 40} ${y + 16} V${y + 62} Z`}
                  className="town-glass"
                />
                <path
                  d={`M${x + 20} ${y + 5} V${y + 62} M${x} ${y + 34} H${x + 40}`}
                  className="town-frame"
                />
              </a>
            );
          })}
        </svg>
      </div>
      <Layer order={2} depth={30}>
        <Cut
          d="M-60 900 V846 C300 832 700 852 1000 844 C1300 836 1460 850 1660 842 V900 Z"
          color={ink("#8d7f9c", "#241d46")}
        />
        <RoundTree x={350} y={856} scale={1.25} />
        <RoundTree x={1250} y={856} scale={1.25} />
        <g transform="translate(700 876)">
          <Cut
            d="M-22 0 C-26 -34 -14 -46 0 -46 C14 -46 26 -34 22 0 Z"
            color={ink("#2b5fb0", "#3b56a8")}
            lift={4}
          />
          <path d="M-15 -44 C-18 -14 18 -14 15 -44 Z" style={{ fill: ink("#fffdf6", "#e3dbf7") }} />
          <circle cx="0" cy="-50" r="13" style={{ fill: ink("#eab58d", "#c08f86") }} />
          <path d="M-17 -54 C-8 -62 8 -62 17 -54 L5 -96 Z" style={{ fill: ink("#e23d2c", "#d9506a") }} />
        </g>
        <PaperPlane
          id="town"
          path="M-80 480 C120 340 330 380 460 440 C540 480 560 370 640 350 C760 320 780 420 840 410 C920 400 1000 360 1080 440"
        />
      </Layer>
      <div className="town-note">
        <strong>{pullRequest.title}</strong>
        <span>Merged {fullDate.format(new Date(pullRequest.merged))}</span>
      </div>
    </>
  );
}
