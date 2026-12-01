"use client";

import { FormEvent } from "react";

export type InquiryField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "date" | "time" | "number" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  // Field takes the full row on wider screens
  wide?: boolean;
};

type InquiryFormProps = {
  email: string;
  subject: string;
  submit: string;
  fields: InquiryField[];
  title?: string;
  description?: string;
  theme?: "light" | "dark";
  className?: string;
  // Extra classes for the submit button (e.g. square corners)
  buttonClassName?: string;
  inputClassName?: string;
};

const themes = {
  light: {
    label: "text-neutral-700",
    input:
      "bg-neutral-50 text-neutral-900 ring-neutral-200 placeholder:text-neutral-400 focus:bg-white [color-scheme:light]",
    description: "text-neutral-500",
  },
  dark: {
    label: "text-white/70",
    input: "bg-white/5 text-white ring-white/15 placeholder:text-white/30 focus:bg-white/10 [color-scheme:dark]",
    description: "text-white/60",
  },
};

// Demo enquiry form: opens the visitor's mail client with the answers filled in (no backend needed)
export default function InquiryForm({
  email,
  subject,
  submit,
  fields,
  title,
  description,
  theme = "light",
  className = "",
  buttonClassName = "rounded-full",
  inputClassName = "rounded-xl",
}: InquiryFormProps) {
  const styles = themes[theme];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = fields
      .map((field) => `${field.label}: ${data.get(field.name) ?? ""}`)
      .join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const inputBase = `w-full px-4 py-3.5 text-sm outline-none ring-1 ring-inset transition focus:ring-2 focus:ring-brand ${styles.input} ${inputClassName}`;

  return (
    <form onSubmit={handleSubmit} className={className}>
      {title && <h3 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h3>}
      {description && <p className={`mt-2 text-sm leading-6 ${styles.description}`}>{description}</p>}
      <div className={`grid gap-4 sm:grid-cols-2 ${title || description ? "mt-8" : ""}`}>
        {fields.map((field) => (
          <label key={field.name} className={field.wide || field.type === "textarea" ? "sm:col-span-2" : ""}>
            <span className={`mb-1.5 block text-sm font-medium ${styles.label}`}>{field.label}</span>
            {field.type === "select" ? (
              <select name={field.name} required={field.required} defaultValue={field.options?.[0]} className={inputBase}>
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea name={field.name} rows={4} required={field.required} className={`${inputBase} resize-none`} />
            ) : (
              <input
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                min={field.type === "number" ? 1 : undefined}
                className={inputBase}
              />
            )}
          </label>
        ))}
      </div>
      <button
        type="submit"
        className={`mt-6 w-full bg-brand px-6 py-4 text-sm font-semibold text-on-brand transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30 ${buttonClassName}`}
      >
        {submit}
      </button>
    </form>
  );
}
