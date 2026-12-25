"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function CopyEmail() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied");
    } catch {
      setStatus("Your browser blocked copying. Please select the address instead.");
    }
    setTimeout(() => setStatus(""), 4000);
  }

  return (
    <div>
      <a
        href={`mailto:${site.email}`}
        className="link inline-block py-1 text-[clamp(1.2rem,2.9vw,2.25rem)] font-medium tracking-tight break-all"
      >
        {site.email}
      </a>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={`mailto:${site.email}`} className="button button-solid">
          Write an email
        </a>
        <button type="button" onClick={copy} className="button cursor-pointer">
          Copy address
        </button>
        <span role="status">{status}</span>
      </div>
    </div>
  );
}
