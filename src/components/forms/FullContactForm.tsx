"use client";

import { useState, type FormEvent } from "react";

export function FullContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
    subject: "",
    company: "",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ type: "error", text: "Name is required." });
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (!form.phone.trim()) {
      setStatus({ type: "error", text: "Phone number is required." });
      return;
    }
    if (!form.message.trim()) {
      setStatus({ type: "error", text: "Please leave a message describing your requirement." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact-page" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Unable to submit your request." });
      } else {
        setStatus({
          type: "success",
          text: "Thank you for contacting IBIS International. Our team will review your equipment details and respond shortly.",
        });
        setForm({
          name: "",
          email: "",
          phone: "",
          jobTitle: "",
          subject: "",
          company: "",
          message: "",
          website: "",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting form. Please call 706-654-3232 or email sales@ibis-usa.com.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full px-3.5 py-2.5 bg-[var(--bg-alt)] text-white border border-[var(--yellow-border)] rounded-[4px] text-[15px] focus:border-[var(--yellow)] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact_website">If you are human, leave this field blank</label>
        <input
          id="contact_website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c_name" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Name <span className="text-[var(--yellow)]">*</span>
          </label>
          <input
            id="c_name"
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c_email" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Email <span className="text-[var(--yellow)]">*</span>
          </label>
          <input
            id="c_email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c_phone" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Phone <span className="text-[var(--yellow)]">*</span>
          </label>
          <input
            id="c_phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c_company" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Company
          </label>
          <input
            id="c_company"
            type="text"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c_jobTitle" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Job Title
          </label>
          <input
            id="c_jobTitle"
            type="text"
            value={form.jobTitle}
            onChange={(e) => updateField("jobTitle", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="c_subject" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
            Subject / Equipment Model
          </label>
          <input
            id="c_subject"
            type="text"
            placeholder="e.g., VSC-100, MAC-150, Drum Filter Media"
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="c_message" className="block mb-1.5 text-sm font-bold text-[var(--text-body)]">
          Message <span className="text-[var(--yellow)]">*</span>
        </label>
        <textarea
          id="c_message"
          rows={5}
          required
          placeholder="Include machine make/model, serial number, part reference, airflow, or required delivery date..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto min-w-[180px] px-8 py-3 bg-[var(--yellow)] text-black border-2 border-[var(--yellow)] rounded-[4px] text-base font-bold uppercase cursor-pointer transition-all duration-200 hover:bg-black hover:text-[var(--yellow)] disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </div>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`px-4 py-3 rounded-[4px] text-sm ${
            status.type === "success"
              ? "bg-[rgba(253,224,71,0.12)] border border-[var(--yellow-border-hover)] text-[var(--yellow-light)]"
              : "bg-red-500/15 border border-red-500/50 text-red-200"
          }`}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}
