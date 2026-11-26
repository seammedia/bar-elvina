"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BUSINESS } from "@/lib/config";
import { ENQUIRY_FLAG } from "@/lib/tracking";

type Props = {
  subjects?: string[];
  defaultSubject?: string;
  eventFields?: boolean;
};

export function ContactForm({
  subjects = ["Booking enquiry", "Function enquiry", "Bottomless", "Press", "General enquiry"],
  defaultSubject = "Booking enquiry",
  eventFields = false,
}: Props) {
  // The form sends in the background (FormSubmit's AJAX endpoint), so guests never leave the
  // site or see a FormSubmit or reCAPTCHA page (21 starts, 0 sends, 19-25 Nov). On success they go
  // to /thanks, where the flag lets that page count the conversion once.
  const formName = eventFields ? "functions" : "contact";
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data._honey) return; // bots fill the hidden field
    delete data._honey;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${BUSINESS.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `New ${formName === "functions" ? "function" : "website"} enquiry - elvina.com.au`,
          _template: "table",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "send failed");
      try {
        sessionStorage.setItem(ENQUIRY_FLAG, formName);
      } catch {}
      router.push(`/thanks?form=${formName}`);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required placeholder="you@email.com" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="phone">Mobile Number</label>
          <input
            id="phone"
            name="phone"
            type="text"
            inputMode="tel"
            required
            pattern="\+?[0-9 \(\)\-]{8,}"
            placeholder="04XX XXX XXX"
          />
        </div>
        {eventFields ? (
          <div className="field">
            <label htmlFor="event-date">Preferred Event Date</label>
            <input id="event-date" name="event_date" type="date" required />
          </div>
        ) : (
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <select id="subject" name="subject" defaultValue={defaultSubject}>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      {eventFields && (
        <div className="field-row">
          <div className="field">
            <label htmlFor="guest-count">Guest Count</label>
            <input id="guest-count" name="guest_count" type="number" min="2" required placeholder="Number of guests" />
          </div>
          <div className="field">
            <label htmlFor="event-type">Event Type</label>
            <select id="event-type" name="event_type" defaultValue={defaultSubject}>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      )}
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required placeholder="Date, headcount, and anything we should know..." />
      </div>
      <button type="submit" className="btn btn-tan" style={{ alignSelf: "flex-start" }} disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "error" && (
        <p role="alert">
          Sorry, that didn&apos;t send. Please try again, or email {BUSINESS.email} or call {BUSINESS.phone}.
        </p>
      )}
    </form>
  );
}
