"use client";

import { useState, type FormEvent } from "react";
import { primaryButton } from "@/components/ui";

type Status =
  | { type: "idle" }
  | { type: "sending" }
  | { type: "sent"; email: string }
  | { type: "failed"; message: string };

const labelClass = "block mb-2 font-medium";
const fieldClass =
  "w-full px-4 py-3 text-base rounded-xl bg-ground text-ink border border-quiet/60 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-150";

export default function ContactForm({
  position,
  email: ownerEmail,
}: {
  position: "fullstack" | "frontend";
  email: string;
}) {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const sending = status.type === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus({ type: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, position }),
      });

      if (!response.ok) {
        const { error } = (await response.json()) as { error: string };
        setStatus({ type: "failed", message: error });
        return;
      }

      form.reset();
      setStatus({ type: "sent", email: String(fields.email) });
    } catch {
      setStatus({ type: "failed", message: "Your message could not be sent." });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-9 bg-panel/85 rounded-3xl border border-line"
    >
      <h3 className="mb-6 text-2xl font-semibold tracking-tight">
        Send me a message
      </h3>

      <div className="space-y-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            dir="auto"
            className={`${fieldClass} resize-y`}
          />
        </div>

        {/* Bot trap: see the `trap` field in /api/contact. */}
        <div className="hidden" aria-hidden="true">
          <input name="trap" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          disabled={sending}
          className={`${primaryButton} w-full disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {sending ? "Sending…" : "Send message"}
        </button>

        {/* Always mounted, so screen readers announce the result. */}
        <div aria-live="polite" className="text-sm wrap-break-word">
          {status.type === "sent" && (
            <p className="text-green-700 dark:text-green-400">
              Your message was sent. I&apos;ll reply to {status.email}.
            </p>
          )}
          {status.type === "failed" && (
            <p className="text-red-700 dark:text-red-400">
              {status.message} You can also email me at{" "}
              <a href={`mailto:${ownerEmail}`} className="underline">
                {ownerEmail}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
