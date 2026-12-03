"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { CONTACT_ENDPOINT, CONTACT_IS_PREVIEW } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const enquiries = [
  "Software Development",
  "Digital Solutions",
  "AI & Automation",
  "Product Development",
  "Partnership",
  "General Enquiry",
] as const;

const schema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.email("Enter a valid business email address."),
  company: z.string(),
  phone: z
    .string()
    .refine((v) => !v || /^[+()\d\s-]{7,20}$/.test(v), "Enter a valid phone number."),
  enquiry: z.enum(enquiries, { error: "Select a type of enquiry." }),
  budget: z.string(),
  message: z.string().min(20, "Describe your project in at least 20 characters."),
  website: z.string().max(0), // honeypot
});

type Field = keyof z.infer<typeof schema>;
type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const inputCls =
  "min-h-11 w-full border-b border-fg/30 bg-transparent py-3 text-base text-fg outline-none transition-colors placeholder:text-fg-2 focus:border-fg aria-[invalid=true]:border-[#c93b2b]";

function Row({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="label text-fg-2">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-nav text-fg-2">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-nav font-medium text-[#c93b2b]">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Contact form.
 *  - Validated client side with zod; every field has a visible label,
 *    inline error and aria-invalid / aria-describedby wiring.
 *  - Spam protection: hidden honeypot field + minimum fill time. A server
 *    endpoint should add rate limiting / captcha (see NEXT_PUBLIC_CONTACT_ENDPOINT).
 *  - NEVER fakes success: with no endpoint configured it says plainly that
 *    nothing was sent.
 */
export function ContactForm({ fallbackEmail }: { fallbackEmail?: string }) {
  const uid = useId();
  const id = (f: Field) => `${uid}-${f}`;
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(0);
  const summary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const values = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]),
    );

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      setStatus("idle");
      const first = (Object.keys(next)[0] ?? "") as Field;
      form.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    setErrors({});

    if (Date.now() - startedAt.current < 3000) {
      setStatus("error");
      return;
    }
    if (!CONTACT_ENDPOINT) {
      setStatus("unconfigured");
      summary.current?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
    summary.current?.focus();
  }

  const err = (f: Field) => errors[f];
  const a11y = (f: Field, hint?: boolean) => ({
    id: id(f),
    name: f,
    "aria-invalid": err(f) ? true : undefined,
    "aria-describedby": err(f) ? `${id(f)}-error` : hint ? `${id(f)}-hint` : undefined,
  });

  return (
    <form id="form" noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Row id={id("name")} label="Full name" error={err("name")}>
          <input {...a11y("name")} type="text" autoComplete="name" required className={inputCls} />
        </Row>
        <Row id={id("email")} label="Business email" error={err("email")}>
          <input {...a11y("email")} type="email" autoComplete="email" required className={inputCls} />
        </Row>
        <Row id={id("company")} label="Company" optional error={err("company")}>
          <input {...a11y("company")} type="text" autoComplete="organization" className={inputCls} />
        </Row>
        <Row id={id("phone")} label="Phone number" optional error={err("phone")}>
          <input {...a11y("phone")} type="tel" autoComplete="tel" className={inputCls} />
        </Row>
        <Row id={id("enquiry")} label="Type of enquiry" error={err("enquiry")}>
          <select {...a11y("enquiry")} required defaultValue="" className={cn(inputCls, "appearance-none")}>
            <option value="" disabled className="text-fg-2">
              Select one
            </option>
            {enquiries.map((o) => (
              <option key={o} value={o} className="bg-surface text-fg">
                {o}
              </option>
            ))}
          </select>
        </Row>
        <Row id={id("budget")} label="Project budget" optional hint="A rough range helps us respond with the right team.">
          <input {...a11y("budget", true)} type="text" className={inputCls} />
        </Row>
      </div>

      <Row id={id("message")} label="Project description" error={err("message")}>
        <textarea {...a11y("message")} rows={5} required className={cn(inputCls, "resize-y")} />
      </Row>

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" variant="accent" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending" : "Send Enquiry"}
        </Button>
      </div>

      <div ref={summary} tabIndex={-1} role="status" aria-live="polite" className="outline-none">
        {status === "success" && (
          <p className="max-w-[52ch] rounded-[20px] border border-brand-green bg-brand-green/10 p-5 text-fg">
            Thank you. Your enquiry has been received and we will be in touch.{CONTACT_IS_PREVIEW && " (Preview build: the enquiry was validated and logged by the server, not emailed.)"}
          </p>
        )}
        {status === "unconfigured" && (
          <div className="max-w-[56ch] rounded-[20px] border border-dashed border-fg/40 p-5 text-fg">
            <p className="font-medium">Your message has not been sent.</p>
            <p className="mt-2 text-fg-2">
              This form is not connected to an inbox yet.
              {fallbackEmail ? (
                <>
                  {" "}
                  Please write to{" "}
                  <a className="underline underline-offset-4" href={`mailto:${fallbackEmail}`}>
                    {fallbackEmail}
                  </a>{" "}
                  instead.
                </>
              ) : (
                " Contact details will be published here once verified."
              )}
            </p>
          </div>
        )}
        {status === "error" && (
          <p className="max-w-[52ch] rounded-[20px] border border-[#c93b2b] bg-[#c93b2b]/5 p-5 text-fg">
            Something went wrong and your message was not sent. Please wait a moment and try again.
          </p>
        )}
      </div>
    </form>
  );
}
