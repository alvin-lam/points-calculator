/* Riyadh Air (RX): Sfeer points on Riyadh Air flights, from Riyadh Air's
   "Sfeer: Earn" page (riyadhair.com/en/sfeer/earn; screenshot supplied by
   the site owner, December 2026):
   - "1 SAR spent equals 1 Sfeer Point and 1 Level Point."
   - Sfeer membership levels (Silver, Gold, Platinum) are "coming later
     this year", with their benefits and qualification not yet published,
     so there is no status bonus yet.
   The page does not say which parts of the ticket count. "SAR spent" is
   read as the total paid for the flight, taxes included, and fares are
   entered in riyals. */
const rules = {
  name: "Riyadh Air | Sfeer",
  programName: "Sfeer",
  country: "SA",
  currency: "SAR",
  unit: "Sfeer Points",
  method: "spend",
  // "1 SAR spent": read as the total paid, taxes included.
  taxesEarn: true,
  carrierLabel: "Carrier Charges",
  carrierHint: "Charges Riyadh Air adds to the fare. They count toward the riyals spent.",
  statuses: [
    { id: "member", name: "Member", rate: 1 }
  ],
  cards: null,
  note: "Sfeer earns 1 Sfeer Point (and 1 Level Point) per riyal spent with Riyadh Air. Riyadh Air does not say which parts of the ticket count, so this counts the total paid, taxes included; enter the amounts in riyals. Silver, Gold and Platinum levels are coming later, and their benefits are not yet published, so there is no status bonus yet."
};

module.exports = {
  id: "riyadhair",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-12",
  code: "RX",
  color: "#4B2A6B",
  source: "https://www.riyadhair.com/en/sfeer/earn",
  examples: [
    // 1 point per riyal: 2,000 fare + 300 charges + 200 taxes = 2,500.
    { name: "Riyadh Air, SAR 2,500 total", input: { status: "member", fields: { airfare: 2000, carrierFees: 300, taxes: 200 } }, expect: 2500 }
  ],
  rules
};
