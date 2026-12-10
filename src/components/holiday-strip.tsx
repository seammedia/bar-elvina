import { HOLIDAY_HOURS } from "@/lib/config";

// Lucas, voice note 9 Dec 2026: "reinforce trading hours of a Christmas including the two Tuesdays".
// Pinned at the top of What's On; hides itself after HOLIDAY_HOURS.until (4 Jan).
export function HolidayStrip() {
  if (Date.now() >= new Date(HOLIDAY_HOURS.until).getTime()) return null;
  return (
    <section className="holiday-strip" aria-labelledby="holiday-strip-title">
      <div className="container">
        <h2 id="holiday-strip-title">{HOLIDAY_HOURS.title} hours</h2>
        <p className="holiday-strip-note">
          Open both Tuesdays (22 and 29 Dec). Closed Christmas Eve.
        </p>
        <ul>
          {HOLIDAY_HOURS.lines.map((item) => (
            <li key={item.days} className={item.hours === "Closed" ? "is-closed" : undefined}>
              <span>{item.days}</span>
              <span>{item.hours}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
