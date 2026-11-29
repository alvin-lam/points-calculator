/* Solaseed Air (6J): Solaseed Smile Club miles on flights operated by
   Solaseed Air, from its "搭乗マイルについて" (flight miles) guide
   (solaseedair.jp/smileclub/guide/flight_mile.html, November 2026):
   - A fixed number of miles per one-way flight by route, at four rates of
     the route's base miles (IATA section distance): 150%, 100%, 75% and
     50%. The official table lists each route at each rate, rounded down
     (Haneda - Miyazaki: 841, 561, 420, 280).
   - The rate depends on the fare (from 19 May 2026): Standard and
     Solaseed biz-wari 150%; Sora Value, caregiver discount, Sora-jima-wari
     and shareholder discount 100%; Early Sora Value and the bookable Young
     and Senior fares 75%; Solaseed Special and the package tour and group
     fares (個人包括旅行運賃, 包括団体旅行運賃, 包括旅行割引運賃) 50%. Fares
     not listed earn nothing.
   - The program has no status tiers that add miles.
   Flights sold under an ANA codeshare number earn ANA miles instead. */
const rules = {
  name: "Solaseed Air | Solaseed Smile Club",
  programName: "Solaseed Smile Club",
  country: "JP",
  currency: "JPY",
  unit: "miles",
  method: "zone",
  zoneLabel: "Route",
  zoneHint: "Solaseed Air awards a fixed number of miles per one-way flight on each route, by fare.",
  zoneAfterFare: true,
  defaultFareType: "r100",
  fareTypeLabel: "Fare",
  // The routes' miles follow this order.
  fareTypes: [
    { id: "r150", name: "Standard or Solaseed biz-wari (150%)" },
    { id: "r100", name: "Sora Value, caregiver, Sora-jima-wari or shareholder discount (100%)" },
    { id: "r75", name: "Early Sora Value, or bookable Young or Senior fare (75%)" },
    { id: "r50", name: "Solaseed Special, package tour or group fare (50%)" }
  ],
  defaultZone: "hnd-oka",
  zones: [
    { id: "hnd-kmi", name: "Tokyo (Haneda) - Miyazaki", points: [841, 561, 420, 280] },
    { id: "hnd-kmj", name: "Tokyo (Haneda) - Kumamoto", points: [852, 568, 426, 284] },
    { id: "hnd-ngs", name: "Tokyo (Haneda) - Nagasaki", points: [915, 610, 457, 305] },
    { id: "hnd-koj", name: "Tokyo (Haneda) - Kagoshima", points: [901, 601, 450, 300] },
    { id: "hnd-oit", name: "Tokyo (Haneda) - Oita", points: [748, 499, 374, 249] },
    { id: "hnd-oka", name: "Tokyo (Haneda) - Okinawa (Naha)", points: [1476, 984, 738, 492] },
    { id: "oka-kmi", name: "Okinawa (Naha) - Miyazaki", points: [682, 455, 341, 227] },
    { id: "oka-koj", name: "Okinawa (Naha) - Kagoshima", points: [643, 429, 321, 214] },
    { id: "oka-ukb", name: "Okinawa (Naha) - Kobe", points: [1108, 739, 554, 369] },
    { id: "oka-ngo", name: "Okinawa (Naha) - Nagoya (Chubu)", points: [1213, 809, 606, 404] },
    { id: "oka-isg", name: "Okinawa (Naha) - Ishigaki", points: [370, 247, 185, 123] },
    { id: "oka-fuk", name: "Okinawa (Naha) - Fukuoka", points: [805, 537, 402, 268] },
    { id: "ngo-kmi", name: "Nagoya (Chubu) - Miyazaki", points: [558, 372, 279, 186] },
    { id: "ngo-koj", name: "Nagoya (Chubu) - Kagoshima", points: [616, 411, 308, 205] }
  ],
  statuses: [
    { id: "member", name: "Member", bonus: 0 }
  ],
  cards: null,
  note: "Solaseed Smile Club awards a fixed number of miles per one-way flight on each route, at 150%, 100%, 75% or 50% of the route's base miles by fare: Standard and Solaseed biz-wari earn 150%; Sora Value, caregiver, Sora-jima-wari and shareholder discount fares 100%; Early Sora Value and the bookable Young and Senior fares 75%; and Solaseed Special and package tour and group fares 50%. Miles are valid for 36 months. Flights sold under an ANA codeshare number earn ANA miles instead."
};

module.exports = {
  id: "solaseed",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "6J",
  color: "#64A70B",
  source: "https://www.solaseedair.jp/smileclub/guide/flight_mile.html",
  examples: [
    // From Solaseed's route table.
    { name: "Solaseed Haneda-Naha Standard (150%)", input: { status: "member", fare: "r150", zone: "hnd-oka" }, expect: 1476 },
    { name: "Solaseed Haneda-Naha Solaseed Special (50%)", input: { status: "member", fare: "r50", zone: "hnd-oka" }, expect: 492 },
    { name: "Solaseed Naha-Ishigaki Early Sora Value (75%)", input: { status: "member", fare: "r75", zone: "oka-isg" }, expect: 185 }
  ],
  rules
};
