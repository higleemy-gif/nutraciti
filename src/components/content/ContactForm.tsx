"use client";

import { useState, type FormEvent } from "react";
import { EMAIL } from "@/lib/brand";

const TOPICS = ["Product", "Order", "Returns", "Other"] as const;
type Field = "name" | "email" | "phone" | "message";

const inputCls = "mt-1 w-full px-space-md py-3 rounded border bg-background-base text-text-heading placeholder:text-text-muted font-body-md text-body-md focus:outline-none focus:border-gold focus:border-[1.5px] transition-colors";

// Contact form (guide 11). No email service is connected to the site yet, so the form
// does not claim to have sent anything: it opens the visitor's email app with the
// message filled in, addressed to the customer care inbox.
export default function ContactForm({ initialTopic, initialMessage }: { initialTopic?: (typeof TOPICS)[number]; initialMessage?: string }) {
  const [values, setValues] = useState({ name: "", email: "", phone: "", topic: initialTopic ?? "Product", message: initialMessage ?? "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [opened, setOpened] = useState(false);

  const set = (k: keyof typeof values, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = "Please enter a valid email address.";
    if (values.phone.trim() && !/^[6-9][0-9]{9}$/.test(values.phone.trim())) e.phone = "Please enter a valid 10-digit mobile number.";
    if (!values.message.trim()) e.message = "Please enter your message.";
    return e;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) { setOpened(false); return; }
    const body = [
      values.message.trim(),
      "",
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: +91 ${values.phone.trim()}` : "",
    ].filter((line, i, all) => line !== "" || i < all.length - 1).join("\n");
    const subject = `${values.topic} enquiry from ${values.name.trim()}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const field = (k: Field) => ({
    id: `contact-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    className: `${inputCls} ${errors[k] ? "border-accent-alert" : "border-border-subtle"}`,
  });
  const error = (k: Field) => errors[k] ? <p id={`contact-${k}-error`} className="mt-1 font-body-sm text-[12px] text-accent-alert">{errors[k]}</p> : null;
  const label = "font-label-caps text-[11px] uppercase tracking-wider text-text-muted";

  return (
    <form noValidate onSubmit={submit} className="bg-surface-card border border-border-subtle rounded-xl p-space-lg space-y-space-md">
      <h2 className="font-headline-sm text-headline-sm text-text-heading">Send us a message</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div><label htmlFor="contact-name" className={label}>Name</label><input {...field("name")} autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />{error("name")}</div>
        <div><label htmlFor="contact-email" className={label}>Email</label><input {...field("email")} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />{error("email")}</div>
        <div><label htmlFor="contact-phone" className={label}>Phone (optional)</label><input {...field("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" value={values.phone} onChange={(e) => set("phone", e.target.value.replace(/[^0-9]/g, "").slice(0, 10))} />{error("phone")}</div>
        <div>
          <label htmlFor="contact-topic" className={label}>Topic</label>
          <select id="contact-topic" value={values.topic} onChange={(e) => set("topic", e.target.value)} className={`${inputCls} border-border-subtle`}>
            {TOPICS.map((t) => (<option key={t} value={t}>{t}</option>))}
          </select>
        </div>
      </div>
      <div><label htmlFor="contact-message" className={label}>Message</label><textarea {...field("message")} rows={6} value={values.message} onChange={(e) => set("message", e.target.value)} />{error("message")}</div>
      <button type="submit" className="w-full sm:w-auto px-space-xl py-3 rounded bg-gradient-gold-end text-on-primary font-button-text text-button-text uppercase tracking-widest hover:bg-primary-container transition-colors">Send message</button>
      <p className="font-body-sm text-body-sm text-text-muted">This opens your email app with your message ready to send to {EMAIL}.</p>
      <p role="status" className="font-body-sm text-body-sm text-on-surface-variant">
        {opened ? <>Your email app should now be open with your message. If it did not open, email us at <a href={`mailto:${EMAIL}`} className="text-bronze underline underline-offset-2">{EMAIL}</a>.</> : null}
      </p>
    </form>
  );
}
