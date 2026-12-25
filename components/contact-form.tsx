"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field = "field text-ink";

/** Sends to Netlify Forms. Netlify learns the fields from public/__forms.html, so keep the two in step. */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [fallback, setFallback] = useState(`mailto:${site.email}`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams([...values].map(([key, value]) => [key, String(value)])).toString(),
      });
      if (!response.ok) throw new Error(`Netlify answered ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      // Nothing typed is lost: the message stays in the form and is ready to go as an email.
      const subject = encodeURIComponent(`Message from ${values.get("name")}`);
      setFallback(
        `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(String(values.get("message")))}`,
      );
      setStatus("failed");
    }
  }

  return (
    <form name="contact" method="POST" action="/__forms.html" onSubmit={handleSubmit} className="space-y-8">
      <input type="hidden" name="form-name" value="contact" />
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
        <textarea name="message" rows={4} required className={field} />
      </label>
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="button cursor-pointer disabled:cursor-wait"
      >
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="font-semibold">
        {status === "sent" && "Your message was sent. I’ll reply by email."}
        {status === "failed" && (
          <>
            Your message wasn’t sent.{" "}
            <a href={fallback} className="link">
              Send it as an email instead
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
