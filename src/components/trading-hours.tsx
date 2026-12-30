import { Fragment } from "react";
import { FOOTER_ONE_OFF_HOURS, HOLIDAY_HOURS, TRADING_HOURS } from "@/lib/config";

export function TradingHours({ holidays = false, footer = false }: { holidays?: boolean; footer?: boolean }) {
  const now = Date.now();
  const showHolidays = holidays && now < new Date(HOLIDAY_HOURS.until).getTime();
  const showOneOff = footer && now < new Date(FOOTER_ONE_OFF_HOURS.until).getTime();
  return (
    <div className="lines">
      {TRADING_HOURS.map((item) => (
        <Fragment key={item.days}>
          <div className="hour-line">
            <span>{item.days}</span>
            <span>{item.hours}</span>
          </div>
          {showOneOff && item.days === FOOTER_ONE_OFF_HOURS.under && (
            <div className="hour-line hour-line-one-off">
              <span>{FOOTER_ONE_OFF_HOURS.days}</span>
              <span>{FOOTER_ONE_OFF_HOURS.hours}</span>
            </div>
          )}
        </Fragment>
      ))}
      {showHolidays && (
        <>
          <div className="hour-line hour-line-heading">
            <span>{HOLIDAY_HOURS.title}</span>
          </div>
          {HOLIDAY_HOURS.lines.map((item) => (
            <div className="hour-line" key={item.days}>
              <span>{item.days}</span>
              <span>{item.hours}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
