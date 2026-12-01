/* Riyadh Air (RX): Sfeer points on Riyadh Air flights, from Riyadh Air's
   "Sfeer: Earn" page (riyadhair.com/en/sfeer/earn; screenshot supplied by
   the site owner, December 2026, and a PDF of the page):
   - "1 SAR spent equals 1 Sfeer Point and 1 Level Point ... (taxes not
     included)."
   - Sfeer membership levels (Silver, Gold, Platinum) are "coming later
     this year", with their benefits and qualification not yet published,
     so there is no status bonus yet.
   Taxes do not earn; the fare and Riyadh Air's carrier charges do. Fares
   are entered in riyals. */
const rules = {
  name: "Riyadh Air | Sfeer",
  programName: "Sfeer",
  country: "SA",
  currency: "SAR",
  unit: "Sfeer Points",
  method: "spend",
  carrierLabel: "Carrier Charges",
  carrierHint: "Charges Riyadh Air adds to the fare. They count toward the riyals spent.",
  // Sfeer levels are listed, but no level bonus is published yet, so each
  // earns the same 1 point per riyal as a Member (as the site owner asked).
  statuses: [
    { id: "member", name: "Member", rate: 1 },
    { id: "silver", name: "Silver", rate: 1 },
    { id: "gold", name: "Gold", rate: 1 },
    { id: "platinum", name: "Platinum", rate: 1 }
  ],
  cards: null,
  note: "Sfeer earns 1 Sfeer Point (and 1 Level Point) per riyal spent with Riyadh Air. Taxes do not earn; the fare and Riyadh Air's carrier charges do. Enter the amounts in riyals. Silver, Gold and Platinum Sfeer levels are listed, but their benefits are not yet published, so they earn the same as Members for now."
};

module.exports = {
  id: "riyadhair",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-12",
  code: "RX",
  color: "#240852",
  source: "https://www.riyadhair.com/en/sfeer/earn",
  examples: [
    // 1 point per riyal, taxes not included: 2,000 fare + 300 charges = 2,300.
    { name: "Riyadh Air, SAR 2,300 before taxes", input: { status: "member", fields: { airfare: 2000, carrierFees: 300, taxes: 200 } }, expect: 2300 }
  ],
  rules
};
