"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  intent?: "contact" | "meeting";
};

export function ContactForm({ intent = "contact" }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-line bg-surface px-6 py-10 text-center">
        <p className="font-display text-2xl font-semibold text-steel">
          Thank you
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Your{" "}
          {intent === "meeting" ? "meeting request" : "message"} has been
          captured locally for this demo. Email us at Info@cratus.uk and our
          team will follow up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Work email" name="email" type="email" required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Company" name="company" />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      {intent === "meeting" ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Preferred date" name="date" type="date" />
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-steel">Topic</span>
            <select
              name="topic"
              className="rounded-sm border border-line bg-surface-elevated px-3 py-3 outline-none transition focus:border-steel"
              defaultValue="Cabinet solutions"
            >
              <option>Cabinet solutions</option>
              <option>Anti-theft / SAFE</option>
              <option>MONITOR platform</option>
              <option>Frame agreement / rollout</option>
              <option>Other</option>
            </select>
          </label>
        </div>
      ) : null}
      <label className="grid gap-2 text-sm">
        <span className="font-medium text-steel">
          {intent === "meeting" ? "What should we cover?" : "Message"}
        </span>
        <textarea
          name="message"
          required
          rows={5}
          className="resize-y rounded-sm border border-line bg-surface-elevated px-3 py-3 outline-none transition focus:border-steel"
          placeholder={
            intent === "meeting"
              ? "Tell us about your sites, volumes and timelines…"
              : "How can we help?"
          }
        />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a00d26]"
      >
        {intent === "meeting" ? "Request Meeting" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium text-steel">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-sm border border-line bg-surface-elevated px-3 py-3 outline-none transition focus:border-steel"
      />
    </label>
  );
}
