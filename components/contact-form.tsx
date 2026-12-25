"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field = "field text-ink";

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
    <form action={site.formEndpoint} method="POST" onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block text-[0.9375rem] text-muted">
          Name
          <input name="name" type="text" autoComplete="name" required className={field} />
        </label>
        <label className="block text-[0.9375rem] text-muted">
          Email
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="block text-[0.9375rem] text-muted">
        Message
        <textarea name="message" rows={5} required className={field} />
      </label>
      <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="button button-solid cursor-pointer disabled:cursor-wait"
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
