"use client";

import { useState, type FormEvent } from "react";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";
import { contactInfo, serviceInterestOptions } from "@/lib/constants";

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  serviceInterest: "",
  message: "",
  leaveEmpty: "",
};

const fieldOrder: (keyof ContactFormData)[] = [
  "name",
  "email",
  "phone",
  "serviceInterest",
  "message",
];

const inputClass =
  "mt-2 block w-full scroll-mt-32 rounded-[3px] border-2 border-[#5f8f92] bg-white px-4 py-3 text-lg text-ink placeholder:text-[#5a7476] hover:border-ink focus:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-invalid:border-[#b3261e]";

const fallbackError = `Your message could not be sent. Please email ${contactInfo.email} or use WhatsApp instead.`;

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("idle");
    setStatusMessage("");

    const result = contactFormSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ContactFormData;
        fieldErrors[field] ??= issue.message;
      }
      setErrors(fieldErrors);
      const firstInvalid = fieldOrder.find((field) => fieldErrors[field]);
      const input = firstInvalid && document.getElementById(firstInvalid);
      if (input) {
        // The header sticks to the top, so centre the field instead of
        // letting focus() scroll it to just behind the header.
        input.focus({ preventScroll: true });
        input.scrollIntoView({ block: "center" });
      }
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(data.error ?? fallbackError);
        return;
      }

      setStatus("success");
      setStatusMessage(data.message ?? "Thank you, we have received your message.");
      setForm(initialForm);
    } catch {
      setStatus("error");
      setStatusMessage(fallbackError);
    }
  }

  const field = (name: "name" | "email" | "phone" | "message") => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    className: inputClass,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <input {...field("name")} type="text" autoComplete="name" required />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <input {...field("email")} type="email" autoComplete="email" required />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div>
          <Label htmlFor="phone" optional>
            Phone
          </Label>
          <input {...field("phone")} type="tel" autoComplete="tel" />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div>
          <Label htmlFor="serviceInterest" optional>
            Service
          </Label>
          <select
            id="serviceInterest"
            name="serviceInterest"
            value={form.serviceInterest}
            onChange={handleChange}
            className={inputClass}
          >
            {serviceInterestOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <textarea
          {...field("message")}
          rows={6}
          placeholder="What does your business do, and what do you need?"
          required
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      {/* Spam trap: out of sight, out of the tab order and hidden from screen readers. */}
      <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="leaveEmpty">Leave this empty</label>
        <input
          id="leaveEmpty"
          name="leaveEmpty"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.leaveEmpty}
          onChange={handleChange}
        />
      </div>

      <div role="status">
        {statusMessage ? (
          <p
            className={`rounded-[3px] border-2 bg-white px-4 py-3 text-lg ${
              status === "success"
                ? "border-[#1f6b3a] text-[#1f6b3a]"
                : "border-[#b3261e] text-[#b3261e]"
            }`}
          >
            {statusMessage}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        aria-disabled={status === "loading"}
        className="btn btn-ink w-full sm:w-auto sm:px-9"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Label({
  htmlFor,
  optional = false,
  children,
}: {
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-lg font-medium">
      {children}
      {optional ? <span className="font-normal text-slate"> (optional)</span> : null}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1.5 text-[#b3261e]">
      {message}
    </p>
  ) : null;
}
