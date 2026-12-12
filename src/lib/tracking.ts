// Google tag for elvina.com.au: Google Ads account 884-525-7356 (AW-18374239337) and
// GA4 property "Elvina Website" (559035682, Seam's GA account 318706947), web stream 16132420235.
// Added 15 Oct 2026. Both Ads conversion actions below were created as Secondary, so they are
// reported but not used for bidding until the plan is agreed with Lucas.
export const ADS_ID = "AW-18374239337";
export const GA4_ID = "G-05MV2W8KZ8";
export const ENQUIRY_LABEL = "-kBMCOr5wJ0dEOnIwrlE"; // "Enquiry form - elvina.com.au (Seam)"
export const BOOK_CLICK_LABEL = "OXWtCO35wJ0dEOnIwrlE"; // "Book click to SevenRooms - elvina.com.au (Seam)"

// Meta pixel (dataset "Elvina website", in Lucas's "Elvina" business portfolio 2595833570869622,
// the same portfolio as ad account 3050131985340789). Added 19 Oct 2026.
export const META_PIXEL_ID = "1098603329479782";

// Set when an enquiry form is submitted; read once on /thanks so the conversion only counts a
// submission that FormSubmit accepted and redirected back, never a direct visit to /thanks.
export const ENQUIRY_FLAG = "elvina_enquiry";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined =>
  typeof window !== "undefined" ? (window as unknown as { gtag?: Gtag }).gtag : undefined;
const fbq = (): Gtag | undefined =>
  typeof window !== "undefined" ? (window as unknown as { fbq?: Gtag }).fbq : undefined;

export function trackEnquiry(form: string) {
  fbq()?.("track", "Lead", { content_name: form });
  const g = gtag();
  if (!g) return;
  g("event", "generate_lead", { form });
  g("event", "conversion", { send_to: `${ADS_ID}/${ENQUIRY_LABEL}`, value: 1.0, currency: "AUD" });
}

export function trackBookClick(page: string) {
  fbq()?.("trackCustom", "BookClick", { page });
  const g = gtag();
  if (!g) return;
  g("event", "book_click", { page });
  g("event", "conversion", { send_to: `${ADS_ID}/${BOOK_CLICK_LABEL}`, value: 1.0, currency: "AUD" });
}

export function trackContactClick(kind: "phone" | "email") {
  gtag()?.("event", kind === "phone" ? "phone_click" : "email_click");
  fbq()?.("track", "Contact", { method: kind });
}

export function trackPopup(action: "popup_view" | "popup_close" | "popup_book" | "popup_whats_on", id: string) {
  gtag()?.("event", action, { popup_id: id });
}

// Diagnostic GA4 events only. No form values or Google Ads conversions.
export function trackFunctionAction(
  action: "functions_form_start" | "function_pack_download" | "functions_enquire_click",
  placement?: string,
) {
  gtag()?.("event", action, { send_to: GA4_ID, page_path: window.location.pathname, ...(placement && { placement }) });
}
