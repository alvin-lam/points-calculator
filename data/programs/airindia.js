/* Air India Maharaja Club: points per 100 rupees of base fare plus fuel
   surcharge (YQ), by tier, with 2 more per 100 rupees when booked on Air
   India's own website or app. Taxes and fees do not earn.
   Air India Express (IX) flights earn Maharaja Points on the same rates
   (Air India press release, May 2026: 6, 8, 9 or 10 per 100 rupees by
   tier, 2 more when booked on the Air India or Air India Express website
   or app; the bonus does not apply to codeshare flights). The release
   counts base fare and fuel surcharge; Air India's FAQ says base fare only.
   Only cash bookings earn. Air India Express is not a Star Alliance
   member. */
const rules = {
  name: "Air India | Maharaja Club",
  programName: "Maharaja Club",
  airlines: [
    { id: "ai", name: "Air India", country: "IN" },
    { id: "ix", name: "Air India Express", country: "IN",
      note: "Air India Express flights earn on the same Maharaja Club rates. The direct-booking bonus applies on the Air India or Air India Express website or app, not on codeshare flights, and only cash bookings earn. Air India's press release counts base fare and fuel surcharge; its FAQ says base fare only." }
  ],
  country: "IN",
  currency: "INR",
  unit: "Maharaja Points",
  method: "spend",
  carrierLabel: "Fuel Surcharge (YQ)",
  carrierHint: "Air India's fuel surcharge, shown as YQ on the ticket. It earns points like the fare.",
  defaultFareType: "direct",
  fareTypes: [
    { id: "direct", name: "Booked on airindia.com or the Air India app" },
    { id: "other", name: "Booked through another channel" }
  ],
  // Points per rupee: 6, 8, 9 or 10 per 100 rupees, plus 2 when booked direct.
  statuses: [
    { id: "red", name: "Red", rates: { direct: 0.08, other: 0.06 } },
    { id: "silver", name: "Silver", rates: { direct: 0.1, other: 0.08 } },
    { id: "gold", name: "Gold", rates: { direct: 0.11, other: 0.09 } },
    { id: "platinum", name: "Platinum", rates: { direct: 0.12, other: 0.1 } }
  ],
  note: "Maharaja Club earns per 100 rupees of base fare and fuel surcharge: 6 points for Red, 8 for Silver, 9 for Gold and 10 for Platinum. Booking on Air India's own website or app adds 2 points per 100 rupees. Taxes and fees do not earn. Enter fares in rupees."
};

module.exports = {
  id: "airindia",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  // Two-letter code, brand color, and source page for each airline.
  airlines: {
    ai: { code: "AI", color: "#DA0E29", source: "https://www.airindia.com/in/en/maharaja-club/earn-points.html" },
    ix: { code: "IX", color: "#E4002B", source: "https://www.airindia.com/in/en/newsroom/press-release/air-india-maharaja-club-members-can-now-earn-and-redeem-maharaja-points-on-air-india-express-flights.html" }
  },
  // Worked from the published rates.
  examples: [
    { name: "Air India Red, booked direct", airline: "ai", input: { status: "red", fare: "direct", fields: { airfare: 9000, carrierFees: 1000 } }, expect: 800 },
    { name: "Air India Platinum, other channel", airline: "ai", input: { status: "platinum", fare: "other", fields: { airfare: 10000 } }, expect: 1000 }
  ],
  rules
};
