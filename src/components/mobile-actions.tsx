"use client";

import { usePathname } from "next/navigation";
import { BOOKING_URL, BUSINESS } from "@/lib/config";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Level+One%2C+50+Old+Barrenjoey+Rd%2C+Avalon+Beach+NSW+2107";

export function MobileActions() {
  const path = usePathname();
  const functions = path === "/functions" || path.startsWith("/functions/");
  return (
    <nav className="mobile-actions" aria-label="Quick actions">
      {functions && <a href="#enquire" data-enquiry="mobile">Enquire</a>}
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book</a>
      <a href={`tel:${BUSINESS.phoneTel}`}>Call</a>
      {!functions && <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">Directions</a>}
    </nav>
  );
}
