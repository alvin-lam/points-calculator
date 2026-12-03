/* Small Alaska Atmos Rewards partners. Each airline is its own menu entry
   and earns only in Atmos Rewards, with Alaska's universal partner rates
   from 1 January 2027 (see data/atmos-partner.js). Each airline's Atmos
   page on alaskaair.com lists it as a partner:
   - Aleutian Airways, Cape Air, Kenmore Air, Southern Airways Express and
     Air Tahiti earn on their own flights.
   - Contour and Mokulele earn on select flights sold by Alaska or
     Hawaiian.
   - Air Rarotonga earns only when the flight is booked through Alaska or
     Hawaiian, so it has no "booked elsewhere" choice.
   Mokulele Airlines has no IATA code. */
const atmosPartner = require("../atmos-partner.js");

const sold = "Alaska says only select flights sold by Alaska or Hawaiian earn points.";
const entry = (id, name, country, opts) => ({ id, name, country, program: atmosPartner(name, opts) });

const airlines = [
  entry("aleutian", "Aleutian Airways", "US"),
  entry("capeair", "Cape Air", "US"),
  entry("kenmore", "Kenmore Air", "US"),
  entry("southern", "Southern Airways Express", "US"),
  entry("contour", "Contour Airlines", "US", { bookingNote: sold }),
  entry("mokulele", "Mokulele Airlines", "US", { bookingNote: sold }),
  entry("airtahiti", "Air Tahiti", "PF"),
  entry("airrarotonga", "Air Rarotonga", "CK", { aliasOnly: true, bookingNote: "Air Rarotonga flights earn only when booked through Alaska or Hawaiian." })
];

const rules = Object.assign({}, airlines[0].program, {
  name: "Atmos Rewards partners",
  airlines
});

const alaska = (slug) => "https://www.alaskaair.com/atmosrewards/content/partners/airlines/" + slug;

module.exports = {
  id: "atmospartners",
  reviewed: "2026-12",
  airlines: {
    aleutian: { code: "VC", color: "#1B2A6B", source: alaska("aleutian-airways") },
    capeair: { code: "9K", color: "#2B4FA8", source: alaska("cape-air") },
    kenmore: { code: "M5", color: "#1D3F6E", source: alaska("kenmore-air") },
    southern: { code: "9X", color: "#2A4B8D", source: alaska("southern-airways-express") },
    contour: { code: "LF", color: "#0B3B8C", source: alaska("contour") },
    mokulele: { color: "#E31E24", source: alaska("mokulele") },
    airtahiti: { code: "VT", color: "#E30613", source: alaska("air-tahiti") },
    airrarotonga: { code: "GZ", color: "#1A86C8", source: alaska("air-rarotonga") }
  },
  examples: [
    { name: "Cape Air on Atmos, miles flown, Gold", airline: "capeair", input: { earn: "distance", status: "gold", fields: { distance: 100 } }, expect: 150 },
    { name: "Air Tahiti on Atmos, booked elsewhere, Economy", airline: "airtahiti", input: { earn: "partner", fare: "economy", status: "member", fields: { distance: 1000 } }, expect: 500 },
    { name: "Kenmore Air on Atmos, segments, Silver", airline: "kenmore", input: { earn: "segments", status: "silver", fields: { distance: 50 } }, expect: 625 }
  ],
  rules
};
