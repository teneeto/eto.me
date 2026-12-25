"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field =
  "mt-2 w-full border-2 border-aubergine bg-paper px-4 py-3 text-base focus-visible:outline-offset-0";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Form service answered ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form action={site.formEndpoint} method="POST" onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">
          Name
          <input name="name" type="text" autoComplete="name" required className={field} />
        </label>
        <label className="block font-semibold">
          Email
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="block font-semibold">
        Message
        <textarea name="message" rows={6} required className={field} />
      </label>
      <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-13 cursor-pointer bg-aubergine px-8 font-semibold text-paper transition-colors hover:bg-plum disabled:cursor-wait"
      >
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="font-semibold">
        {status === "sent" && "Your message was sent. I’ll reply by email."}
        {status === "failed" && (
          <>
            Your message wasn’t sent. Please email me at{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>{" "}
            instead.
          </>
        )}
      </p>
    </form>
  );
}
