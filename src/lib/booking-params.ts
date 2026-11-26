// Carries the ad click and campaign tags from the landing URL into every SevenRooms booking link,
// so Meta (fbclid), Google Ads (gclid) and GA4 (utm_*) can credit the booking made on
// sevenrooms.com. Without this the click is lost on the hop and bookings show as "Direct".
// Captured on landing and kept in sessionStorage for the visit, so a guest who lands on one page
// and books from another still carries them. Params already on a link are never overwritten.
// Added 26 Nov 2026 (Lucas's tracking review). GA4's own cross-domain _gl is added separately
// by gtag's linker (google-tag.tsx).
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"] as const;
const STORE = "elvina_booking_params";

type Params = Partial<Record<(typeof KEYS)[number], string>>;

export function captureLandingParams() {
  try {
    const url = new URLSearchParams(window.location.search);
    const found: Params = {};
    for (const k of KEYS) {
      const v = url.get(k);
      if (v) found[k] = v;
    }
    // A new tagged landing replaces the earlier set; an untagged page keeps what we have.
    if (Object.keys(found).length) sessionStorage.setItem(STORE, JSON.stringify(found));
  } catch {}
}

function stored(): Params {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) || "{}") as Params;
  } catch {
    return {};
  }
}

export function decorateBookingLink(a: HTMLAnchorElement | null | undefined) {
  if (!a) return;
  const href = a.getAttribute("href") || "";
  if (!href.includes("sevenrooms.com")) return;
  const params = stored();
  if (!Object.keys(params).length) return;
  try {
    const u = new URL(href, window.location.href);
    let changed = false;
    for (const k of KEYS) {
      const v = params[k];
      if (v && !u.searchParams.has(k)) {
        u.searchParams.set(k, v);
        changed = true;
      }
    }
    if (changed) a.setAttribute("href", u.toString());
  } catch {}
}

export function decorateAllBookingLinks(root: ParentNode = document) {
  root.querySelectorAll<HTMLAnchorElement>('a[href*="sevenrooms.com"]').forEach(decorateBookingLink);
}
