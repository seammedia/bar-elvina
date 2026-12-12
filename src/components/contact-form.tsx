"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BUSINESS } from "@/lib/config";
import { ENQUIRY_FLAG, trackFunctionAction } from "@/lib/tracking";

type Props = {
  subjects?: string[];
  defaultSubject?: string;
  eventFields?: boolean;
  space?: string;
};

export function ContactForm({
  subjects = ["Booking enquiry", "Function enquiry", "Press", "General enquiry"],
  defaultSubject = "Booking enquiry",
  eventFields = false,
  space,
}: Props) {
  // The form sends in the background (FormSubmit's AJAX endpoint), so guests never leave the
  // site or see a FormSubmit or reCAPTCHA page (21 starts, 0 sends, 19-25 Nov). On success they go
  // to /thanks, where the flag lets that page count the conversion once.
  const formName = eventFields ? "functions" : "contact";
  const router = useRouter();
  const started = useRef(false);
  const [byPhone, setByPhone] = useState(false);

  function onStart(e: FormEvent<HTMLFormElement>) {
    if (!eventFields || started.current || (e.target as HTMLInputElement).name === "_honey") return;
    started.current = true;
    trackFunctionAction("functions_form_start");
  }
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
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
    <form className={eventFields ? "contact-form event-form" : "contact-form"}
      id={eventFields ? "enquire" : undefined} tabIndex={eventFields ? -1 : undefined}
      aria-label={eventFields ? "Event enquiry" : "Contact"} onChange={onStart} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      {eventFields && (
        <>
          <h2>Enquire about {space || "your event"}</h2>
          <p>An estimate is fine. You can choose a date later.</p>
          {space && <input type="hidden" name="space" value={space} />}
        </>
      )}
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required pattern={eventFields ? ".*\\S.*" : undefined} placeholder="Your name" />
        </div>
        {eventFields && (
          <div className="field">
            <label htmlFor="guest-count">Guests</label>
            <input id="guest-count" name="guest_count" type="number" min="2" inputMode="numeric" required placeholder="e.g. 25" />
          </div>
        )}
        {!eventFields && (
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@email.com" />
          </div>
        )}
      </div>
      {eventFields ? (
        <>
          <div className="field">
            <div className="contact-choice">
              <label htmlFor={byPhone ? "phone" : "email"}>{byPhone ? "Phone" : "Email"}</label>
              <button type="button" onClick={() => setByPhone(!byPhone)}>
                {byPhone ? "Use email instead" : "Use phone instead"}
              </button>
            </div>
            <input hidden={byPhone} disabled={byPhone} id="email" name="email" type="email" autoComplete="email" required={!byPhone} placeholder="you@email.com" />
            <input hidden={!byPhone} disabled={!byPhone} id="phone" name="phone" type="tel" autoComplete="tel" required={byPhone}
              pattern="\+?(?:[ \(\)\-]*[0-9]){8,15}[ \(\)\-]*" placeholder="04XX XXX XXX" />
          </div>
          <div className="field">
            <label htmlFor="event-type">Event type</label>
            <select id="event-type" name="event_type" defaultValue={defaultSubject}>
              {subjects.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <details>
            <summary>Add a date or message (optional)</summary>
            <div className="field">
              <label htmlFor="event-date">Preferred date</label>
              <input id="event-date" name="event_date" type="date" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell us what you have in mind" />
            </div>
          </details>
        </>
      ) : (
        <>
          <div className="field-row">
            <div className="field">
              <label htmlFor="phone">Mobile Number</label>
              <input id="phone" name="phone" type="text" inputMode="tel" autoComplete="tel" required
                pattern="\+?[0-9 \(\)\-]{8,}" placeholder="04XX XXX XXX" />
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <select id="subject" name="subject" defaultValue={defaultSubject}>
                {subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required placeholder="Date, headcount, and anything we should know..." />
          </div>
        </>
      )}
      <button type="submit" className={eventFields ? "btn btn-dark" : "btn btn-tan"} style={{ alignSelf: "flex-start" }} disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : eventFields ? "Send enquiry" : "Send Message"}
      </button>
      {status === "error" && (
        <p role="alert">
          Sorry, that didn&apos;t send. Please try again, or email {BUSINESS.email} or call {BUSINESS.phone}.
        </p>
      )}
    </form>
  );
}
