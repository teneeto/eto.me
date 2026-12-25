"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

export function Portrait({ className = "" }: { className?: string }) {
  function moveLight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-x", String((event.clientX - box.left) / box.width - 0.5));
    event.currentTarget.style.setProperty("--light-y", String((event.clientY - box.top) / box.height - 0.5));
  }

  return (
    <div className={`portrait ${className}`} onPointerMove={moveLight}>
      <Image
        src="portrait-studio"
        alt="Black and white portrait of Eto, smiling, in glasses and a striped polo shirt"
        width={1100}
        height={1020}
        priority
        data-grain-photo
        sizes="(min-width: 1024px) 640px, 110vw"
        className="portrait-photo absolute bottom-0 left-1/2 h-[80%] w-auto max-w-none -translate-x-1/2"
      />
    </div>
  );
}
