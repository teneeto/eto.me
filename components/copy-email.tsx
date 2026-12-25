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
    <p className="flex flex-wrap items-center gap-x-4">
      <a href={`mailto:${site.email}`} className="link py-2">
        {site.email}
      </a>
      <button type="button" onClick={copy} className="cursor-pointer py-2 text-muted hover:text-ink">
        Copy
      </button>
      <span role="status" className="text-muted">
        {status}
      </span>
    </p>
  );
}
