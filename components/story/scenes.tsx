import type { CSSProperties } from "react";
import { Cloud, Cut, ink, Layer, Palm, PaperPlane, RoundTree, Stars, SunAndMoon, windowLight } from "./paper";

/* ---------- Cover: a town built from phones and browser windows ---------- */

function PhoneTower({
  x,
  y,
  h,
  color,
  w = 104,
}: {
  x: number;
  y: number;
  h: number;
  color: string;
  w?: number;
}) {
  const top = y - h;
  return (
    <g>
      <Cut
        d={`M${x} ${y} V${top + 20} Q${x} ${top} ${x + 20} ${top} H${x + w - 20} Q${x + w} ${top} ${x + w} ${top + 20} V${y} Z`}
        color={ink("#24305c", "#0a1130")}
      />
      <rect x={x + 9} y={top + 11} width={w - 18} height={h} rx={12} style={{ fill: color }} />
      <rect
        x={x + w / 2 - 15}
        y={top + 18}
        width={30}
        height={7}
        rx={3.5}
        style={{ fill: ink("#24305c", "#0a1130") }}
      />
      <rect
        x={x + 20}
        y={top + 42}
        width={w - 40}
        height={44}
        rx={8}
        style={{ fill: ink("#ffffffd9", "#ffe39a") }}
      />
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row} style={{ fill: ink("#ffffffa6", row % 2 ? "#ffe39a55" : "#ffe39acc") }}>
          <circle cx={x + 28} cy={top + 110 + row * 30} r={8} />
          <rect x={x + 43} y={top + 104 + row * 30} width={w - 66 - (row % 3) * 8} height={12} rx={6} />
        </g>
      ))}
    </g>
  );
}

function BrowserHouse({ x, y, w, h, color }: { x: number; y: number; w: number; h: number; color: string }) {
  const top = y - h;
  return (
    <g>
      <Cut
        d={`M${x} ${y} V${top + 12} Q${x} ${top} ${x + 12} ${top} H${x + w - 12} Q${x + w} ${top} ${x + w} ${top + 12} V${y} Z`}
        color={ink("#ffffff", "#2c3870")}
      />
      <rect x={x + 10} y={top + 34} width={w - 20} height={h} style={{ fill: color }} />
      {["#f2542d", "#f7b32b", "#1fa187"].map((dot, index) => (
        <circle key={dot} cx={x + 20 + index * 18} cy={top + 18} r={5.5} fill={dot} />
      ))}
      <rect
        x={x + 26}
        y={top + 54}
        width={w * 0.44}
        height={16}
        rx={8}
        style={{ fill: ink("#ffffff", "#ffe39a") }}
      />
      <rect
        x={x + 26}
        y={top + 82}
        width={w - 52}
        height={10}
        rx={5}
        style={{ fill: ink("#ffffff99", "#ffe39a77") }}
      />
      <rect
        x={x + 26}
        y={top + 102}
        width={w - 80}
        height={10}
        rx={5}
        style={{ fill: ink("#ffffff99", "#ffe39a77") }}
      />
    </g>
  );
}

export function CoverBack() {
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={1235} y={190} r={76} />
        <Cloud x={170} y={150} scale={1.3} />
        <Cloud x={1330} y={300} scale={1} drift={-30} />
        <Cloud x={560} y={70} scale={0.8} drift={-24} />
        <Cut
          d="M-60 900 V600 C120 470 260 520 380 580 C520 430 700 420 860 560 C1000 440 1180 430 1300 560 C1420 500 1560 520 1680 600 V900 Z"
          color={ink("#6cc3d5", "#22306b")}
        />
      </Layer>
      <Layer order={1} depth={12}>
        <PhoneTower x={150} y={800} h={330} color={ink("#f2542d", "#a63a4a")} />
        <BrowserHouse x={290} y={800} w={220} h={210} color={ink("#1fa187", "#1b6e78")} />
        <PhoneTower x={452} y={800} h={286} color={ink("#f7b32b", "#b3763d")} />
        <PhoneTower x={1045} y={800} h={300} color={ink("#7b5cd6", "#5941a8")} />
        <BrowserHouse x={1180} y={800} w={240} h={220} color={ink("#f27c9a", "#99456f")} />
        <PhoneTower x={1370} y={800} h={360} color={ink("#1fa187", "#1b6e78")} />
      </Layer>
    </>
  );
}

export function CoverFront() {
  return (
    <>
      <Layer order={4} depth={26}>
        <Cut
          d="M-60 900 V760 C140 690 320 700 520 770 C660 815 900 830 1060 780 C1240 715 1430 700 1660 770 V900 Z"
          color={ink("#35b27c", "#1b5a63")}
        />
        <RoundTree x={30} y={770} scale={1.15} />
        <RoundTree x={560} y={800} scale={0.85} />
        <RoundTree x={1090} y={790} scale={0.95} />
        <RoundTree x={1580} y={765} scale={1.3} />
      </Layer>
      <Layer order={5} depth={40}>
        <Cut
          d="M-60 900 V850 C200 800 420 860 640 868 C900 876 1120 812 1660 852 V900 Z"
          color={ink("#1c8f68", "#123f4e")}
        />
        <PaperPlane
          id="cover"
          path="M-80 420 C160 180 420 120 640 230 C760 290 720 400 620 360 C520 310 760 90 1130 330"
        />
      </Layer>
    </>
  );
}

/* ---------- 1. An island in Seychelles ---------- */

export function IslandScene() {
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={560} y={390} />
        <Cloud x={960} y={330} />
        <Cloud x={260} y={400} scale={0.8} drift={-30} />
        <Cut
          d="M260 780 C400 560 520 610 600 540 C700 440 830 430 900 520 C980 480 1080 520 1140 600 C1240 620 1330 690 1420 780 Z"
          color={ink("#3bb083", "#1f5a68")}
        />
        <Cut
          d="M420 780 C540 650 640 690 720 640 C800 590 900 620 960 680 C1040 660 1130 700 1200 780 Z"
          color={ink("#23906b", "#174858")}
          lift={5}
        />
      </Layer>
      <Layer order={1} depth={14}>
        <Cut
          d="M-60 900 V738 Q0 712 60 738 T180 738 T300 738 T420 738 T540 738 T660 738 T780 738 T900 738 T1020 738 T1140 738 T1260 738 T1380 738 T1500 738 T1700 738 V900 Z"
          color={ink("#22b3bd", "#14597a")}
        />
        <g className="bob">
          <Cut
            d="M760 716 H1000 C988 760 960 776 930 776 H830 C798 776 772 756 760 716 Z"
            color={ink("#f2542d", "#c04a4a")}
          />
          <path d="M874 716 V440 H884 V716 Z" style={{ fill: ink("#8a5a3b", "#4a3650") }} />
          <Cut d="M892 456 C990 520 1012 610 1000 698 H892 Z" color={ink("#fffdf6", "#e9e2ff")} />
          <Cut d="M866 480 C806 550 782 620 776 698 H866 Z" color={ink("#f7b32b", "#d99440")} />
          <circle cx="938" cy="628" r="34" style={{ fill: ink("#f7b32b", "#ffd877") }} />
          <circle
            cx="938"
            cy="628"
            r="25"
            style={{ fill: "none", stroke: ink("#ffffff", "#8a5a2b"), strokeWidth: 4 }}
          />
          <path d="M929 612 V644 M929 628 L948 612 M929 628 L948 644" className="coin-mark" />
        </g>
      </Layer>
      <Layer order={2} depth={24}>
        <Cut
          d="M-60 900 V796 Q20 770 100 796 T260 796 T420 796 T580 796 T740 796 T900 796 T1060 796 T1220 796 T1380 796 T1540 796 T1700 796 V900 Z"
          color={ink("#118d9f", "#0d4163")}
        />
        <Cut
          d="M-60 900 V800 C120 770 340 800 480 850 C560 878 600 890 640 900 Z"
          color={ink("#ffe2a6", "#6b5f86")}
        />
        <Cut
          d="M1660 900 V790 C1480 770 1300 800 1180 850 C1110 878 1080 890 1040 900 Z"
          color={ink("#ffe2a6", "#6b5f86")}
        />
        <Cut
          d="M300 872 C290 800 340 756 400 762 C450 730 520 770 512 830 C524 850 520 868 508 876 Z"
          color={ink("#d99a8b", "#54466f")}
        />
        <Cut
          d="M420 884 C420 836 462 814 500 826 C548 822 566 858 556 886 Z"
          color={ink("#c07f74", "#453a62")}
          lift={6}
        />
        <Palm x={330} y={850} scale={1.25} />
        <Palm x={1300} y={866} scale={1.35} flip />
        <Palm x={1420} y={836} scale={1.1} />
        <PaperPlane
          id="island"
          path="M-80 560 C200 300 420 300 600 470 C680 540 780 470 730 390 C690 330 620 420 700 460 C860 520 1000 440 1090 380"
        />
      </Layer>
    </>
  );
}

/* ---------- 2. A market in Lagos ---------- */

function Stall({ x, colors, goods }: { x: number; colors: [string, string]; goods: string }) {
  const stripes = [0, 1, 2, 3, 4, 5];
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M8 640 H20 V806 H8 Z M192 640 H204 V806 H192 Z" style={{ fill: ink("#7d4d31", "#3c2c4c") }} />
      <Cut d="M0 740 H212 V806 H0 Z" color={ink("#b5713f", "#59406a")} lift={5} />
      {stripes.map((stripe) => (
        <path
          key={stripe}
          d={`M${10 + stripe * 32} 590 H${42 + stripe * 32} L${36 + stripe * 38 - 4} 650 Q${17 + stripe * 38 - 4} 678 ${-2 + stripe * 38 - 4} 650 Z`}
          style={{ fill: stripe % 2 ? ink("#fffdf6", "#d8cdf0") : ink(...colors) }}
          className="paper-edge"
        />
      ))}
      {[0, 1, 2, 3, 4].map((item) => (
        <g key={item} style={{ fill: goods }}>
          <circle cx={34 + item * 36} cy={730} r={16} />
          <circle cx={52 + item * 34} cy={708} r={14} opacity={item < 4 ? 1 : 0} />
        </g>
      ))}
    </g>
  );
}

const lagosBlocks = [
  { x: 60, w: 130, h: 250, day: "#e8703a", night: "#5c2c62" },
  { x: 205, w: 100, h: 330, day: "#f4f0e6", night: "#4a3a7c" },
  { x: 320, w: 150, h: 220, day: "#2b9a8c", night: "#1f4f70" },
  { x: 1130, w: 120, h: 300, day: "#f4f0e6", night: "#4a3a7c" },
  { x: 1262, w: 150, h: 230, day: "#d94f38", night: "#6b2f57" },
  { x: 1425, w: 120, h: 340, day: "#2b9a8c", night: "#1f4f70" },
];

function Bus() {
  const yellow = ink("#ffc61a", "#e0a32e");
  return (
    <g className="drive">
      <Cut
        d="M600 846 V728 Q600 706 622 706 H880 Q908 706 924 732 L950 776 Q956 786 956 798 V846 Z"
        color={yellow}
      />
      <path
        d="M600 790 H956 V800 H600 Z M600 808 H956 V818 H600 Z"
        style={{ fill: ink("#1c2340", "#130c22") }}
      />
      <g style={{ fill: ink("#c9f0f5", "#fff0b8") }}>
        <rect x="620" y="726" width="64" height="48" rx="6" />
        <rect x="696" y="726" width="64" height="48" rx="6" />
        <rect x="772" y="726" width="64" height="48" rx="6" />
        <path d="M850 726 H882 Q896 726 904 738 L924 774 H850 Z" />
      </g>
      <rect x="940" y="822" width="16" height="14" rx="4" style={{ fill: ink("#fff3c4", "#fffbe0") }} />
      {[680, 884].map((cx) => (
        <g key={cx} className="wheel">
          <circle cx={cx} cy={848} r={29} style={{ fill: ink("#1c2340", "#0d0818") }} />
          <circle cx={cx} cy={848} r={13} style={{ fill: ink("#e9e4d8", "#9c93bd") }} />
          <path
            d={`M${cx - 11} 848 H${cx + 11} M${cx} 837 V859`}
            style={{ stroke: ink("#1c2340", "#0d0818"), strokeWidth: 3 }}
          />
        </g>
      ))}
    </g>
  );
}

export function MarketScene() {
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={1040} y={380} r={70} />
        <Cloud x={420} y={340} />
        <path d="M-60 676 H1660 V692 H-60 Z" style={{ fill: ink("#e08a2e", "#4b2a6a") }} />
        <Cut
          d="M780 760 L806 330 H818 L844 760 H826 L820 620 H804 L798 760 Z"
          color={ink("#fff6e0", "#8371bd")}
        />
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <path
            key={n}
            d={`M812 ${340 + n * 26} L${812 - n * 74} 678 M812 ${340 + n * 26} L${812 + n * 74} 678`}
            style={{ stroke: ink("#fff6e0", "#8371bd"), strokeWidth: 3 }}
          />
        ))}
      </Layer>
      <Layer order={1} depth={14}>
        {lagosBlocks.map(({ x, w, h, day, night }) => (
          <g key={x}>
            <Cut d={`M${x} 820 V${800 - h} H${x + w} V820 Z`} color={ink(day, night)} />
            {Array.from({ length: Math.floor(h / 52) * 3 }, (_, index) => (
              <rect
                key={index}
                x={x + 14 + (index % 3) * ((w - 24) / 3)}
                y={800 - h + 20 + Math.floor(index / 3) * 50}
                width={(w - 24) / 3 - 10}
                height={28}
                rx={3}
                style={{ fill: index % 4 === 1 ? ink("#24406b88", "#ffffff18") : windowLight }}
              />
            ))}
          </g>
        ))}
      </Layer>
      <Layer order={2} depth={22}>
        <Stall x={290} colors={["#f2542d", "#b8405a"]} goods={ink("#ff8a3c", "#d9793f")} />
        <Stall x={520} colors={["#1fa187", "#23797c"]} goods={ink("#e5402f", "#b83a4d")} />
        <Stall x={900} colors={["#7b5cd6", "#6a4fc0"]} goods={ink("#8cc63f", "#5f9a55")} />
        <Stall x={1130} colors={["#f2542d", "#b8405a"]} goods={ink("#ffd23c", "#d6a53c")} />
        <Palm x={210} y={810} scale={1.2} />
        <Palm x={1420} y={810} scale={1.3} flip />
      </Layer>
      <Layer order={3} depth={34}>
        <Cut d="M-60 900 V800 H1660 V900 Z" color={ink("#5b5f78", "#1e1735")} />
        <path
          d="M-60 868 H1660"
          style={{ stroke: ink("#ffe9a8", "#ffd87788"), strokeWidth: 7, strokeDasharray: "56 44" }}
        />
        <Bus />
        <PaperPlane
          id="market"
          path="M-80 330 C160 480 330 560 520 480 C700 400 740 300 960 470 C1010 510 1050 520 1100 500"
        />
      </Layer>
    </>
  );
}

/* ---------- 3. Fields outside Budapest ---------- */

export function FieldsScene() {
  const stone = ink("#fff2e6", "#4a4590");
  const roof = ink("#c4553f", "#7a3768");
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={1090} y={400} />
        <Cloud x={330} y={360} />
        <Cloud x={1180} y={330} scale={0.8} drift={-30} />
        <Cut
          d="M-60 900 V640 C200 560 420 600 620 640 C900 690 1200 560 1660 620 V900 Z"
          color={ink("#d98aa5", "#33306f")}
        />
      </Layer>
      <Layer order={1} depth={12}>
        <Cut d="M480 740 V600 H1120 V740 Z" color={stone} />
        <Cut d="M700 602 V540 H900 V602 Z" color={stone} lift={5} />
        <Cut d="M724 542 C724 446 780 410 800 404 C820 410 876 446 876 542 Z" color={roof} />
        <path d="M800 404 V346 M790 364 H810" style={{ stroke: stone, strokeWidth: 7 }} />
        <path d="M752 540 C752 470 778 430 800 414 C822 430 848 470 848 540" className="rib" />
        {[492, 560, 628, 952, 1020, 1088].map((x) => (
          <g key={x}>
            <path
              d={`M${x - 11} 602 V540 L${x} 470 L${x + 11} 540 V602 Z`}
              style={{ fill: x % 8 === 0 ? roof : stone }}
              className="paper-edge"
            />
          </g>
        ))}
        {Array.from({ length: 17 }, (_, index) => (
          <path
            key={index}
            d={`M${500 + index * 36} 700 V650 Q${512 + index * 36} 626 ${524 + index * 36} 650 V700 Z`}
            style={{ fill: ink("#8c5470", "#ffd877") }}
          />
        ))}
        <path d="M480 716 H1120" style={{ stroke: ink("#d9b3a3", "#2c2a66"), strokeWidth: 6 }} />
      </Layer>
      <Layer order={2} depth={20}>
        <Cut
          d="M-60 900 V750 C300 690 560 700 820 742 C1100 780 1360 740 1660 700 V900 Z"
          color={ink("#f5c04a", "#6c5a7d")}
        />
        {Array.from({ length: 15 }, (_, row) => (
          <path
            key={row}
            d={`M${-500 + row * 190} 900 Q${60 + row * 108} 800 ${330 + row * 68} ${734 + Math.min(row, 14 - row) * 3}`}
            style={{ stroke: ink("#d99a24", "#54466b"), strokeWidth: 7, fill: "none" }}
          />
        ))}
        <RoundTree x={330} y={740} />
        <RoundTree x={1260} y={760} scale={1.1} />
      </Layer>
      <Layer order={3} depth={34}>
        <Cut
          d="M-60 900 V840 C300 812 600 850 900 850 C1200 850 1400 820 1660 836 V900 Z"
          color={ink("#3aa86b", "#1b5560")}
        />
        <g className="tractor">
          <Cut d="M640 806 V744 H760 L772 640 H880 L902 744 V806 Z" color={ink("#e23d2c", "#b13a4d")} />
          <path d="M786 656 H866 L882 738 H776 Z" style={{ fill: ink("#c9f0f5", "#fff0b8") }} />
          <path d="M664 744 V680 H678 V744 Z" style={{ fill: ink("#4a4f68", "#1a1430") }} />
          <g className="puff" style={{ fill: ink("#ffffffcc", "#ffffff33") }}>
            <circle cx="668" cy="660" r="13" />
            <circle cx="648" cy="636" r="17" />
            <circle cx="620" cy="610" r="22" />
          </g>
          {[
            { cx: 684, cy: 822, r: 36 },
            { cx: 860, cy: 798, r: 62 },
          ].map(({ cx, cy, r }) => (
            <g key={cx} className="wheel">
              <circle
                cx={cx}
                cy={cy}
                r={r}
                style={{
                  fill: ink("#23283f", "#0d0818"),
                  stroke: ink("#23283f", "#0d0818"),
                  strokeWidth: 8,
                  strokeDasharray: "11 7",
                }}
              />
              <circle cx={cx} cy={cy} r={r * 0.52} style={{ fill: ink("#fff2e6", "#d9c9ee") }} />
              <path
                d={`M${cx - r * 0.45} ${cy} H${cx + r * 0.45} M${cx} ${cy - r * 0.45} V${cy + r * 0.45}`}
                style={{ stroke: ink("#e23d2c", "#b13a4d"), strokeWidth: 6 }}
              />
            </g>
          ))}
        </g>
        <PaperPlane
          id="fields"
          path="M-80 420 C140 560 380 520 500 420 C600 340 660 300 720 380 C780 450 640 470 660 390 C700 280 940 300 1040 520"
        />
      </Layer>
    </>
  );
}

/* ---------- 5. A festival ---------- */

export function FestivalScene() {
  const wheel = { x: 1010, y: 560, r: 178 };
  const cabins = ["#f7b32b", "#1fa187", "#f2542d", "#7b5cd6", "#f7b32b", "#1fa187", "#f2542d", "#7b5cd6"];
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={690} y={370} r={54} />
        <Cloud x={280} y={360} />
        <Cut
          d="M-60 900 V700 C220 610 460 640 700 700 C980 640 1300 620 1660 700 V900 Z"
          color={ink("#ef7f78", "#4a2262")}
        />
      </Layer>
      <Layer order={1} depth={14}>
        <path
          d={`M${wheel.x} ${wheel.y} L${wheel.x - 96} 830 M${wheel.x} ${wheel.y} L${wheel.x + 96} 830`}
          style={{ stroke: ink("#5a3a78", "#8f7bd0"), strokeWidth: 14 }}
        />
        <g className="big-wheel" style={{ transformOrigin: `${wheel.x}px ${wheel.y}px` }}>
          <circle
            cx={wheel.x}
            cy={wheel.y}
            r={wheel.r}
            style={{ fill: "none", stroke: ink("#5a3a78", "#8f7bd0"), strokeWidth: 10 }}
          />
          <circle
            cx={wheel.x}
            cy={wheel.y}
            r={wheel.r * 0.62}
            style={{ fill: "none", stroke: ink("#5a3a78", "#8f7bd0"), strokeWidth: 5 }}
          />
          {cabins.map((color, index) => {
            const angle = (index * Math.PI) / 4;
            const x = Math.round(wheel.x + Math.cos(angle) * wheel.r);
            const y = Math.round(wheel.y + Math.sin(angle) * wheel.r);
            return (
              <g key={index}>
                <path
                  d={`M${wheel.x} ${wheel.y} L${x} ${y}`}
                  style={{ stroke: ink("#5a3a78", "#8f7bd0"), strokeWidth: 5 }}
                />
                <circle cx={x} cy={y} r={25} fill={color} className="paper-edge" />
                <circle cx={x} cy={y} r={10} style={{ fill: ink("#fffdf6", "#fff0b8") }} />
              </g>
            );
          })}
          <circle cx={wheel.x} cy={wheel.y} r={20} style={{ fill: ink("#f7b32b", "#ffd877") }} />
        </g>
      </Layer>
      <Layer order={2} depth={22}>
        <Cut d="M430 850 V690 H800 V850 Z" color={ink("#fffdf6", "#cbb9ee")} />
        {[0, 1, 2, 3, 4].map((stripe) => (
          <path
            key={stripe}
            d={`M${430 + stripe * 74} 690 H${467 + stripe * 74} V850 H${430 + stripe * 74} Z`}
            style={{ fill: ink("#f2542d", "#c2456a") }}
          />
        ))}
        <Cut
          d="M390 700 C520 640 590 560 615 480 C640 560 710 640 840 700 Q815 724 790 700 Q765 724 740 700 Q715 724 690 700 Q665 724 640 700 Q615 724 590 700 Q565 724 540 700 Q515 724 490 700 Q465 724 440 700 Q415 724 390 700 Z"
          color={ink("#7b5cd6", "#6a4fc0")}
        />
        <path
          d="M615 482 V430 L664 448 L615 464"
          style={{ fill: ink("#f7b32b", "#ffd877"), stroke: ink("#5a3a78", "#8f7bd0"), strokeWidth: 5 }}
        />
        <path d="M568 850 V770 Q615 716 662 770 V850 Z" style={{ fill: ink("#4a2a5e", "#ffe39a") }} />
        <RoundTree x={330} y={850} scale={1.2} />
        <RoundTree x={1260} y={850} scale={1.25} />
      </Layer>
      <Layer order={3} depth={36}>
        <path
          d="M-40 470 Q240 610 540 500 M1080 500 Q1330 620 1640 470"
          style={{ fill: "none", stroke: ink("#5a3a78", "#cbb9ee"), strokeWidth: 4 }}
        />
        {[
          [40, 508],
          [130, 536],
          [230, 549],
          [330, 546],
          [430, 530],
          [1170, 536],
          [1270, 554],
          [1370, 550],
          [1470, 528],
          [1560, 498],
        ].map(([x, y], index) => (
          <path
            key={x}
            d={`M${x - 18} ${y} H${x + 18} L${x} ${y + 40} Z`}
            fill={cabins[index % 4]}
            className="paper-edge"
          />
        ))}
        <Cut
          d="M-60 900 V846 C300 812 700 862 1000 846 C1260 832 1460 850 1660 840 V900 Z"
          color={ink("#2ba36f", "#1d4f5e")}
        />
        {[
          { x: 470, y: 560, c: "#f7b32b" },
          { x: 860, y: 470, c: "#1fa187" },
          { x: 905, y: 540, c: "#f2542d" },
        ].map(({ x, y, c }) => (
          <g key={x} className="bob">
            <path
              d={`M${x} ${y + 40} C${x - 10} ${y + 120} ${x + 14} ${y + 180} ${x} 850`}
              className="string"
            />
            <path
              d={`M${x} ${y - 44} C${x + 44} ${y - 44} ${x + 38} ${y + 18} ${x} ${y + 42} C${x - 38} ${y + 18} ${x - 44} ${y - 44} ${x} ${y - 44} Z`}
              fill={c}
              className="paper-edge"
            />
          </g>
        ))}
        <PaperPlane
          id="festival"
          path="M-80 640 C120 420 300 330 520 390 C700 440 760 330 880 330 C1000 330 1100 330 1190 380"
        />
      </Layer>
    </>
  );
}

/* ---------- 6. Abuja, today ---------- */

export function CityScene() {
  const people = ["#8a5236", "#5c3524", "#b97a50"];
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={450} y={400} r={66} />
        <Cloud x={960} y={330} />
        <Cloud x={200} y={330} scale={0.9} drift={-30} />
        <Cut
          d="M480 860 C500 700 520 560 610 480 C690 410 830 390 930 430 C1050 480 1090 600 1130 700 C1150 760 1170 820 1180 860 Z"
          color={ink("#a9705a", "#3a3569")}
        />
        <path
          d="M640 500 C626 600 632 700 620 800 M720 446 C708 560 724 680 712 800 M850 420 C862 540 850 660 868 800 M980 470 C1000 580 1000 700 1024 800"
          className="rock-line"
        />
      </Layer>
      <Layer order={1} depth={14}>
        <Cut
          d="M-60 900 V740 C200 690 400 700 640 750 C900 800 1200 700 1660 740 V900 Z"
          color={ink("#5cb270", "#1f5662")}
        />
        <RoundTree x={300} y={760} scale={1.1} />
        <RoundTree x={400} y={775} scale={0.8} />
        <RoundTree x={1270} y={760} scale={1.2} />
      </Layer>
      <Layer order={2} depth={24}>
        <Cut d="M640 860 V520 H1000 V860 Z" color={ink("#fffdf6", "#3d4a8c")} />
        <Cut d="M620 526 V496 H1020 V526 Z" color={ink("#f2542d", "#b8405a")} lift={5} />
        {Array.from({ length: 12 }, (_, index) => {
          const x = 664 + (index % 4) * 82;
          const y = 546 + Math.floor(index / 4) * 82;
          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={66}
                height={62}
                rx={5}
                style={{ fill: ink("#bfe6ee", index % 5 === 3 ? "#27316b" : "#ffe39a") }}
              />
              {index % 5 !== 3 && (
                <g>
                  <path
                    d={`M${x + 13} ${y + 62} Q${x + 13} ${y + 38} ${x + 33} ${y + 38} Q${x + 53} ${y + 38} ${x + 53} ${y + 62} Z`}
                    fill={["#f2542d", "#1fa187", "#7b5cd6", "#f7b32b"][index % 4]}
                  />
                  <circle cx={x + 33} cy={y + 27} r={12} fill={people[index % 3]} />
                </g>
              )}
            </g>
          );
        })}
        <path d="M786 860 V806 H854 V860 Z" style={{ fill: ink("#24406b", "#ffd877") }} />
      </Layer>
      <Layer order={3} depth={36}>
        <Cut
          d="M-60 900 V852 C260 830 560 862 820 856 C1100 850 1400 834 1660 856 V900 Z"
          color={ink("#2b8f5c", "#143f4e")}
        />
        <RoundTree x={560} y={868} scale={1.15} />
        <RoundTree x={1090} y={866} scale={1.3} />
        <RoundTree x={1180} y={872} scale={0.9} />
        <PaperPlane
          id="city"
          path="M-80 360 C140 300 330 470 560 440 C680 420 700 330 800 340 C920 350 1000 440 1110 420"
        />
      </Layer>
    </>
  );
}

/* ---------- The end: open water ---------- */

export function SeaBack() {
  const wave = (y: number) =>
    `M-60 900 V${y} ${Array.from({ length: 14 }, (_, i) => `Q${i * 124} ${y - 24} ${62 + i * 124} ${y}`).join(" ")} L1700 900 Z`;
  return (
    <>
      <Layer order={0} depth={6}>
        <Stars />
        <SunAndMoon x={690} y={610} r={96} />
        <Cloud x={420} y={400} scale={1.2} />
        <Cloud x={960} y={360} drift={-30} />
      </Layer>
      <Layer order={1} depth={14}>
        <Cut d={wave(676)} color={ink("#4fc3d6", "#1c4a86")} />
      </Layer>
      <Layer order={2} depth={22}>
        <Cut d={wave(744)} color={ink("#23a6bd", "#163b70")} />
      </Layer>
    </>
  );
}

export function SeaFront() {
  return (
    <Layer order={4} depth={32}>
      <Cut d="M-60 900 V842 C200 820 420 856 640 850 L700 900 Z" color={ink("#118d9f", "#102c58")} />
      <Cut d="M720 856 H1660 V900 H720 Z" color={ink("#b5713f", "#54406e")} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((plank) => (
        <path
          key={plank}
          d={`M${800 + plank * 110} 858 V900`}
          style={{ stroke: ink("#8f5630", "#3c2c54"), strokeWidth: 5 } as CSSProperties}
        />
      ))}
      <PaperPlane
        id="sea"
        path="M1120 700 C1020 520 860 420 760 480 C680 530 720 610 780 570 C860 500 640 380 470 460"
      />
    </Layer>
  );
}
