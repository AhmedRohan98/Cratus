"use client";

import type { FormEvent } from "react";
import { contactEmail } from "@/lib/data";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "company", label: "Company", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
] as const;

export function FacilityVisitForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = fields.map(({ name, label }) => `${label}: ${String(data.get(name)).trim()}`).join("\r\n");
    const subject = encodeURIComponent("Request a visit to the Cratus facility");
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ name, label, type, autoComplete }) => (
          <label key={name} className="grid min-w-0 gap-2 text-sm font-medium text-steel">
            {label}
            <input
              name={name}
              type={type}
              autoComplete={autoComplete}
              required
              className="min-w-0 rounded-sm border border-line bg-surface-elevated px-3 py-3 focus-visible:outline-2 focus-visible:outline-accent"
            />
          </label>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-muted">
        This opens an email draft for you to send to{" "}
        <a href={`mailto:${contactEmail}`} className="font-semibold text-accent underline underline-offset-4">
          {contactEmail}
        </a>.
      </p>
      <button
        type="submit"
        className="justify-self-start rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a00d26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Open email draft
      </button>
    </form>
  );
}
