"use client";

import { useState, type FormEvent } from "react";

export function FooterContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus({ type: "error", text: "Name cannot be blank." });
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (!trimmedMessage) {
      setStatus({ type: "error", text: "Message cannot be blank." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: honeypot,
          source: "footer-form",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Unable to send your message." });
      } else {
        setStatus({
          type: "success",
          text: "Thank you for your enquiry. Our team at IBIS International will follow up shortly.",
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting your enquiry. Please call 706-654-3232.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <fieldset className="border-0 m-0 p-0">
        <legend className="sr-only">Contact Us</legend>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="footer_website">Leave this field blank</label>
          <input
            id="footer_website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="mb-4">
            <label htmlFor="field_name" className="block mb-1.5 text-[15px] font-bold text-[var(--text-body)]">
              Name <span className="text-[var(--yellow)]">*</span>
            </label>
            <input
              type="text"
              id="field_name"
              name="name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-[var(--bg-card)] text-white border border-[var(--yellow-border)] rounded-[4px] text-[15px] focus:border-[var(--yellow)] focus:outline-none"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="field_email" className="block mb-1.5 text-[15px] font-bold text-[var(--text-body)]">
              Email <span className="text-[var(--yellow)]">*</span>
            </label>
            <input
              type="email"
              id="field_email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 bg-[var(--bg-card)] text-white border border-[var(--yellow-border)] rounded-[4px] text-[15px] focus:border-[var(--yellow)] focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="field_message" className="block mb-1.5 text-[15px] font-bold text-[var(--text-body)]">
            Message <span className="text-[var(--yellow)]">*</span>
          </label>
          <textarea
            id="field_message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2.5 bg-[var(--bg-card)] text-white border border-[var(--yellow-border)] rounded-[4px] text-[15px] min-h-[112px] resize-y focus:border-[var(--yellow)] focus:outline-none"
          />
        </div>

        <div className="text-center mt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-block min-w-[150px] px-8 py-3 bg-[var(--yellow)] text-black border-2 border-[var(--yellow)] rounded-[4px] text-[16px] font-bold uppercase cursor-pointer transition-all duration-200 hover:bg-black hover:text-[var(--yellow)] disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Submit"}
          </button>
        </div>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-3 px-3 py-2.5 rounded-[4px] text-[14px] text-center ${
              status.type === "success"
                ? "bg-[rgba(253,224,71,0.12)] border border-[var(--yellow-border-hover)] text-[var(--yellow-light)]"
                : "bg-red-500/15 border border-red-500/50 text-red-200"
            }`}
          >
            {status.text}
          </p>
        )}
      </fieldset>
    </form>
  );
}
