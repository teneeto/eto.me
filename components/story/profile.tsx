"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

const lines = [
  "Hello, I’m Eto!",
  "I build apps in React Native and React.",
  "I love to travel, so my story does too.",
  "Scroll down to open chapter one.",
];

const scraps = ["#f2542d", "#f7b32b", "#1fa187", "#7b5cd6", "#f27c9a", "#ffffff"];

/** Eto as a paper figure. He leans towards the pointer, and answers with paper scraps when pressed. */
export function Profile() {
  const [line, setLine] = useState(0);
  const figure = useRef<HTMLButtonElement>(null);
  const burst = useRef<HTMLSpanElement>(null);

  function lean(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  function settle() {
    figure.current?.style.setProperty("--x", "0");
    figure.current?.style.setProperty("--y", "0");
  }

  function greet() {
    setLine((current) => (current + 1) % lines.length);
    if (!burst.current || !document.documentElement.classList.contains("motion")) return;
    for (let index = 0; index < 26; index += 1) {
      const scrap = document.createElement("i");
      scrap.style.background = scraps[index % scraps.length];
      if (index % 3 === 0) scrap.style.clipPath = "polygon(0 0, 100% 50%, 0 100%, 25% 50%)";
      burst.current.append(scrap);
      const angle = Math.PI * (1.08 + Math.random() * 0.84);
      const reach = 170 + Math.random() * 260;
      const x = Math.cos(angle) * reach;
      const y = Math.sin(angle) * reach;
      const turn = Math.random() * 720 - 360;
      scrap.animate(
        [
          { transform: "translate(0, 0) scale(.3)", opacity: 1 },
          {
            transform: `translate(${x}px, ${y}px) rotate(${turn}deg)`,
            opacity: 1,
            offset: 0.45,
            easing: "ease-in",
          },
          { transform: `translate(${x * 1.25}px, ${y + 420}px) rotate(${turn * 2}deg)`, opacity: 0 },
        ],
        { duration: 1500 + Math.random() * 700, easing: "cubic-bezier(.1,.8,.3,1)" },
      ).onfinish = () => scrap.remove();
    }
  }

  return (
    <div className="profile">
      <button
        ref={figure}
        type="button"
        onPointerMove={lean}
        onPointerLeave={settle}
        onClick={greet}
        aria-label="Say hello to Eto"
        className="figure"
      >
        <span aria-hidden className="silhouette silhouette-far" />
        <span aria-hidden className="silhouette silhouette-near" />
        <Image
          src="cutout-hello"
          alt="Eto smiling in a black and cream striped polo shirt"
          width={788}
          height={1141}
          priority
          sizes="(min-width: 1024px) 460px, 70vw"
          className="figure-photo"
        />
      </button>
      <span ref={burst} aria-hidden className="burst" />
      <p role="status" key={line} className="speech">
        {lines[line]}
      </p>
    </div>
  );
}
