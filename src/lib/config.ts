// Site-wide config for Elvina

// SevenRooms reservation system. Book buttons across the site point here.
// TODO: Swap for the embedded SevenRooms widget code once Dorgan/Dingdus Bookings supply it.
export const BOOKING_URL = "https://www.sevenrooms.com/reservations/barelvina";

// Square gift voucher purchase page (supplied by Lucas, June 2026).
export const GIFT_VOUCHER_URL = "https://app.squareup.com/gift/ML2RT53PZQJMW/order";

// Functions Pack Dec 2026 (19 pages) from Margie, WhatsApp 2 Dec 2026. Replaced the 2 Oct pack.
export const FUNCTION_PACK_URL = "/elvina-function-pack.pdf";

// Menu files embedded on the menu page (tabbed viewer).
export const MENUS = [
  {
    "name": "Food Menu",
    "desc": "Our summer a la carte menu and set menus.",
    "file": "/menus/a-la-carte.pdf",
    "pages": [
      "/menus/previews/2026-12-02-v2/food-menu/page-1.jpg"
    ]
  },
  {
    "name": "Drinks",
    "desc": "Cocktails, wine, beer and non-alcoholic drinks.",
    "file": "/menus/drinks.pdf",
    "pages": [
      "/menus/previews/2026-12-02/drinks/page-1.jpg",
      "/menus/previews/2026-12-02/drinks/page-2.jpg",
      "/menus/previews/2026-12-02/drinks/page-3.jpg",
      "/menus/previews/2026-12-02/drinks/page-4.jpg",
      "/menus/previews/2026-12-02/drinks/page-5.jpg",
      "/menus/previews/2026-12-02/drinks/page-6.jpg"
    ]
  },
  {
    "name": "Wine List",
    "desc": "Our current wine list.",
    "file": "/menus/wine-list.pdf",
    "pages": [
      "/menus/previews/2026-12-02-v2/wine-list/page-1.jpg"
    ]
  },
  {
    "name": "Kids Menu",
    "desc": "For the little ones.",
    "file": "/menus/kids-menu.pdf",
    "pages": [
      "/menus/previews/2026-10-02/kids-menu/page-1.jpg"
    ]
  }
];

export const BUSINESS = {
  name: "Elvina",
  address: "Level One, 50 Old Barrenjoey Rd, Avalon Beach NSW 2107",
  email: "info@barelvina.com.au",
  phone: "02 8926 2340",
  phoneTel: "+61289262340",
  instagram: "https://www.instagram.com/barelvina/",
  hours: {
    wedThu: "3:00pm - late",
    fri: "12:00pm - late",
    sat: "12:00pm - late",
    sun: "12:00pm - late",
    monTue: "Closed",
  },
};

// Christmas and New Year hours (Lucas, WhatsApp 11 Nov 2026 12:24 pm, same as his 4 Nov email and the
// Business Profile special hours; 24 Dec changed to closed, Lucas WhatsApp 13 Nov 5:28 pm). Shown under the regular hours until `until`.
export const HOLIDAY_HOURS = {
  title: "Christmas & New Year",
  until: "2027-01-06T00:00:00+11:00",
  lines: [
    { days: "Mon 21 Dec", hours: "Closed" },
    { days: "Tue 22 Dec", hours: "3:00pm - late" },
    { days: "Wed 23 Dec", hours: "3:00pm - late" },
    { days: "Thu 24 Dec", hours: "Closed" },
    { days: "Fri 25 Dec", hours: "3:00pm - late" },
    { days: "Sat 26 Dec", hours: "12:00pm - midnight" },
    { days: "Sun 27 Dec", hours: "12:00pm - 8:00pm" },
    { days: "Mon 28 Dec", hours: "Closed" },
    { days: "Tue 29 Dec", hours: "3:00pm - late" },
    { days: "Wed 30 Dec", hours: "3:00pm - late" },
    { days: "Thu 31 Dec", hours: "3:00pm - 1:00am" },
    { days: "Fri 1 Jan", hours: "3:00pm - late" },
    { days: "Sat 2 Jan", hours: "12:00pm - midnight" },
    { days: "Sun 3 Jan", hours: "12:00pm - 8:00pm" },
    // One-off extra Tuesday, added 29 Dec 2026.
    { days: "Tue 5 Jan", hours: "3:00pm - late" },
  ],
};

// One-off day shown in the footer, straight under the regular line it differs from. Hides itself after `until`.
export const FOOTER_ONE_OFF_HOURS = {
  under: "Fri",
  days: "Fri 1 Jan",
  hours: "3:00pm - late (New Year's Day)",
  until: "2027-01-02T00:00:00+11:00",
};

export const TRADING_HOURS = [
  { days: "Wed-Thu", hours: BUSINESS.hours.wedThu },
  { days: "Fri", hours: BUSINESS.hours.fri },
  { days: "Sat", hours: BUSINESS.hours.sat },
  { days: "Sun", hours: BUSINESS.hours.sun },
  { days: "Mon-Tue", hours: BUSINESS.hours.monTue },
];

export type EventSchedule = {
  days: string[];
  start: string;
  end?: string;
};

export type WhatsOnEvent = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  // One-off events: 1200x630 link preview image in /images/share.
  shareImage?: string;
  description: string;
  price: string;
  priceValue?: number;
  when: string;
  bookingUrl: string;
  // Online tickets finished, door sales only: shown in place of the booking links.
  bookingClosed?: string;
  schedules?: EventSchedule[];
  // One-off events: ISO start and end. They drop off the page after `until`.
  startDate?: string;
  until?: string;
  // Set when the client hasn't given a finish time: `until` still hides the card, but no endDate goes in the schema.
  endUnconfirmed?: boolean;
  // One-off events: when tickets went on sale (schema offers.validFrom). Use the real date, never a guess.
  onSaleFrom?: string;
  // Named act, only once the client has confirmed it (schema performer).
  performer?: string;
};

export const WHATS_ON_EVENTS: WhatsOnEvent[] = [
  // Lucas, WhatsApp 25 Nov 2026: one-off events on this page. Dated events first.
  {
    slug: "nye-white-party",
    name: "New Year's Eve White Party",
    image: "/images/whatson-nye-white-party-2026-12.jpg", // Margie's poster, page 1 only (2 Dec: "Just use the first one")
    alt: "New Year's Eve White Party at Elvina in Avalon Beach, Thursday 31 December",
    shareImage: "nye-white-party.jpg",
    description:
      "White dress-up, best attire prize, two DJs including a surprise guest, a Margarita on arrival and a sparkling tower at midnight.",
    price: "$25 on the door, subject to capacity",
    priceValue: 25,
    when: "Thursday 31 December, from 6pm",
    bookingUrl: "https://www.sevenrooms.com/xjgGhFsa",
    // Updated 31 Dec 2026: door entry continues, depending on capacity.
    bookingClosed: "Online tickets are sold out. Limited entry may be available on the door for $25, subject to capacity.",
    startDate: "2026-12-31T18:00:00+11:00",
    until: "2027-01-01T01:00:00+11:00",
    // Tickets on the website pop-up from 4 Nov (commit 3edb6fa).
    onSaleFrom: "2026-11-04T17:40:00+11:00",
  },
  {
    // Act, free entry and "party from 3pm" confirmed by Lucas, 23 Dec 2026. No set or finish time given.
    slug: "new-years-day",
    name: "New Year's Day",
    image: "/images/whatson-new-years-day-2027.jpg",
    alt: "New Year's Day at Elvina in Avalon Beach with Lose Yourself to Dance, Friday 1 January",
    shareImage: "new-years-day.jpg",
    description:
      "Start 2027 with Lose Yourself to Dance, all the way from Cardiff in the UK, playing 80s classics to house.",
    price: "Free entry",
    priceValue: 0,
    when: "Friday 1 January, party from 3pm",
    bookingUrl: BOOKING_URL,
    startDate: "2027-01-01T15:00:00+11:00",
    until: "2027-01-02T00:00:00+11:00",
    endUnconfirmed: true,
    performer: "Lose Yourself to Dance",
  },
  {
    slug: "aperitivo-time",
    name: "Aperitivo Time",
    image: "/images/whatson-aperitivo-2026-11.jpg",
    alt: "Aperitivo Time at Elvina in Avalon Beach",
    description:
      "Ease into the evening with $4.50 oysters, $15 margaritas, $15 spritzes, $7 Avalon Brewery beer and $10 vino classico.",
    price: "From $4.50",
    priceValue: 4.5,
    when: "Wednesday-Friday, 3pm-6pm",
    bookingUrl: BOOKING_URL,
    schedules: [
      { days: ["Wednesday", "Thursday", "Friday"], start: "15:00", end: "18:00" },
    ],
  },
  {
    slug: "wagyu-wednesday",
    name: "Wagyu Wednesday",
    image: "/images/whatson-wagyu.jpg",
    alt: "Wagyu Wednesday at Elvina in Avalon Beach",
    description:
      "250g Tajima MB4+ wagyu rump served with fries and eschalot butter.",
    price: "$33",
    priceValue: 33,
    when: "Every Wednesday from 5pm",
    bookingUrl: BOOKING_URL, // SevenRooms offer xov8ekXe cancelled 2 Dec 2026 (Lucas)
    schedules: [{ days: ["Wednesday"], start: "17:00" }],
  },
  // French Fridays and Vino Vinyl Fridays removed 10 Dec 2026 (Lucas, WhatsApp 5:00 pm).
];

export const currentWhatsOnEvents = () =>
  WHATS_ON_EVENTS.filter((e) => !e.until || Date.now() < new Date(e.until).getTime());

export type PopupFeature = {
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  // Leave both out when there is nothing to book online.
  href?: string;
  cta?: string;
  until: string;
};

export type PopupCard = {
  title: string;
  when: string;
  // Replaces `when` until the given time, for a week with different hours.
  whenOneOff?: { text: string; until: string };
  detail: string;
  image: string;
  imageAlt: string;
  href: string;
  fit?: "contain" | "cover";
  bg?: string;
};

// Site-wide pop-up (Lucas, 16 Oct 2026; redesigned 11 Dec 2026 after Lucas asked for images on the pop-up
// because the phone view hid the image and felt "too texty and bland"). Change `id` whenever the message
// changes so returning visitors see it again; set `enabled: false` to switch it off.
export const POPUP = {
  enabled: true,
  id: "whats-on-nye-sold-out-online-2026-12-31",
  eyebrow: "What's On",
  title: "This week in Avalon",
  note: "Open for holiday Tuesdays, 29 Dec & 5 Jan ~ 3pm to late.",
  noteUntil: "2027-01-06T00:00:00+11:00",
  features: [
    {
      label: "Thu 31 Dec ~ from 6pm",
      title: "NYE White Party",
      text: "Online tickets are sold out. Limited entry may be available on the door for $25, subject to capacity. Margarita on arrival, midnight sparkling tower & surprise DJ guest.",
      image: "/images/whatson-nye-white-party-2026-12.jpg",
      imageAlt: "New Year's Eve White Party poster at Bar Elvina",
      until: "2027-01-01T02:00:00+11:00",
    },
  ] as PopupFeature[],
  cards: [
    {
      title: "Aperitivo Time",
      when: "Wed-Fri ~ 3-6pm",
      detail: "$4.50 oysters ~ $15 spritz",
      image: "/images/whatson-aperitivo-2026-11.jpg",
      imageAlt: "Aperitivo Time poster at Bar Elvina",
      href: BOOKING_URL,
      fit: "contain",
      bg: "#F2EDE2",
    },
    {
      title: "Wagyu Wednesday",
      when: "Wed ~ from 5pm",
      detail: "250g Tajima rump ~ $33",
      image: "/images/whatson-wagyu.jpg",
      imageAlt: "Wagyu Wednesday $33 poster at Bar Elvina",
      href: BOOKING_URL,
      fit: "contain",
      bg: "#ECA73B",
    },
    {
      title: "Weekend Lunch",
      when: "Fri-Sun ~ from 12pm",
      // Fri 1 Jan 2027 opens at 3pm, so no Friday lunch that week.
      whenOneOff: { text: "Sat-Sun ~ from 12pm", until: "2027-01-02T00:00:00+11:00" },
      detail: "Share plates & set menus",
      image: "/images/popup-weekend-lunch-2026-12.jpg",
      imageAlt: "Shared lunch plates on the table at Bar Elvina",
      href: BOOKING_URL,
      fit: "cover",
      bg: "#F4ECD5",
    },
  ] as PopupCard[],
  delayMs: 1200,
  hideForDays: 7,
};

// Five distinct spaces - functions are a key revenue priority.
// All five now have dedicated photography supplied by Lucas (June 2026).
// Space pages (/functions/<slug>), draft 2 Dec 2026 (Lucas: "EACH space as its own page").
// Numbers from Lucas, 27 Nov: seated / standing. bookTable = guests can also book it as a table via SevenRooms.
export type Room = {
  slug: string; name: string; capacity: string; seated: number; standing: number;
  desc: string; image: string; shareImage: string; gallery: string[]; intro: string; bestFor: string[]; notes: string[]; bookTable: boolean; plan?: string;
};
export const ROOMS: Room[] = [
  {
    slug: "dining-room",
    name: "Dining Room",
    capacity: "Seats 20 · Stands 30",
    seated: 20, standing: 30,
    desc: "Our inside dining room. Warm, intimate, the heart of the venue.",
    image: "/images/room-foyer.jpg",
    shareImage: "dining-room.jpg",
    gallery: ["/images/spaces/dining-room-arched-windows.jpg"],
    intro: "The heart of Elvina: warm interiors, arched windows and a relaxed coastal feel. Take it for lunch or a group dinner, as part of the restaurant or just for your table.",
    bestFor: ["Celebrations and group dinners", "Group lunches", "Birthdays and anniversaries"],
    notes: ["Can sit alongside the Dining Terrace for bigger groups"],
    bookTable: true,
  },
  {
    slug: "dining-terrace",
    name: "Dining Terrace",
    capacity: "Seats 30 · Stands 50",
    seated: 30, standing: 50,
    desc: "Covered dining with the sea air. Cool in summer, warm in winter.",
    image: "/images/venue-terrace.jpg",
    shareImage: "dining-terrace.jpg",
    gallery: [],
    intro: "Afternoon sun, open and airy, and connected to the restaurant. Cool and breezy in summer, heated in the cooler months.",
    bestFor: ["Group lunches", "Engagement parties", "Group celebrations"],
    notes: ["Covered, with heating in the cooler months"],
    bookTable: true,
  },
  {
    slug: "private-dining-room",
    name: "Private Dining Room",
    capacity: "Seats 25 · Stands 30",
    seated: 25, standing: 30,
    desc: "A private room at the back, yours for the evening.",
    image: "/images/room-function.jpg",
    shareImage: "private-dining-room.jpg",
    gallery: [],
    plan: "/images/spaces/plan-private-dining-room.jpg",
    intro: "Elegant and secluded, for birthdays, family celebrations, corporate dinners and lunches. It opens onto the Garden Terrace and its private bar.",
    bestFor: ["Intimate private celebrations", "Corporate dinners", "Family milestones"],
    notes: ["Pair it with the Garden Terrace: 45 seated or 70 standing, with your own bar"],
    bookTable: false,
  },
  {
    slug: "garden-terrace",
    name: "Garden Terrace",
    capacity: "Seats 20 · Stands 40",
    seated: 20, standing: 40,
    desc: "An open-air garden out back. Lunch in the sun and drinks at golden hour.",
    image: "/images/room-garden.jpg",
    shareImage: "garden-terrace.jpg",
    gallery: ["/images/spaces/garden-long-table.jpg"],
    intro: "Open-air, with natural light and sea air, and a private bar with its own drinks service. Made for aperitivo, cocktail parties and golden hour.",
    bestFor: ["Aperitivo and cocktail parties", "Engagements", "Golden hour drinks"],
    notes: ["Private bar with dedicated drinks service", "Pair it with the Private Dining Room: 45 seated or 70 standing"],
    bookTable: false,
  },
  {
    slug: "the-bar",
    name: "The Bar",
    capacity: "Seats 12 · Stands 20",
    seated: 12, standing: 20,
    desc: "A little bar setting for a drink, a snack, and a slow afternoon.",
    image: "/images/room-bar.jpg",
    shareImage: "the-bar.jpg",
    gallery: ["/images/venue-bar.jpg"],
    intro: "Social and lively, by the window. Small drinks-led gatherings that can run into the evening.",
    bestFor: ["Smaller drinks-led events", "After-work drinks", "Pre-dinner aperitivo"],
    notes: [],
    bookTable: true,
  },
];

// Whole-venue hire page (/functions/exclusive-hire). Numbers from Lucas, 27 Nov.
export const EXCLUSIVE_HIRE = {
  slug: "exclusive-hire",
  name: "Exclusive Venue Hire",
  seated: 80, standing: 150,
  image: "/images/hero-terrace.jpg",
  shareImage: "terrace.jpg",
  intro: "The whole venue, every space, completely private. For weddings and big celebrations, including Mondays and Tuesdays when we're closed to the public.",
  bestFor: ["Weddings and receptions", "Milestone birthdays", "End-of-year parties"],
};
