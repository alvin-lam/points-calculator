/* Middle East Airlines (ME): Cedar Miles on MEA-coded flights, from MEA's
   "Earn Miles With MEA" page (mea.com.lb, Cedar Miles), as supplied by the
   site owner in November 2026:
   - Miles are the sector distance flown times the booking class share:
     Business Full Flex (J, C, D) and Business Value (I, Z) 200%; Economy
     Full Flex (Y, B, M) 125%; Economy Value (U, K), Saver (H, L, Q, T, N)
     and Super Deals (R, V) 100%. Excluded classes (A, S, G, E) and award
     classes (O, P, W, X) earn nothing. The table lists only B and M for
     Economy Full Flex; the page's text says "full fare Economy (Y, B or
     M)" earns 25% more, so Y is included.
   - A minimum of 500 miles on MEA-coded flights: a sector under 500 miles
     counts as 500, times the class share (Beirut to Cairo, 351 miles,
     earns 500).
   - Tier bonus: Silver 25%, Gold 50% and Platinum 75% extra, figured on
     the actual flown miles (so not on the 500-mile minimum).
   No co-brand card is listed on the page. */
const rules = {
  name: "Middle East Airlines | Cedar Miles",
  programName: "Cedar Miles",
  country: "LB",
  currency: "USD",
  unit: "miles",
  method: "distance",
  // Sectors under 500 miles count as 500 before the class share.
  minDistance: 500,
  // The tier bonus is figured on the actual flown miles, not the minimum.
  bonusOnFlown: true,
  defaultFareType: "value",
  fareTypeLabel: "Booking Class",
  fareTypes: [
    { id: "j-flex", name: "Business Full Flex (J, C, D)", rate: 2 },
    { id: "j-value", name: "Business Value (I, Z)", rate: 2 },
    { id: "y-flex", name: "Economy Full Flex (Y, B, M)", rate: 1.25 },
    { id: "value", name: "Economy Value (U, K)", rate: 1 },
    { id: "saver", name: "Economy Saver (H, L, Q, T, N)", rate: 1 },
    { id: "deals", name: "Economy Super Deals (R, V)", rate: 1 }
  ],
  // bonus: the share of the flown distance added for each tier.
  statuses: [
    { id: "blue", name: "Blue", bonus: 0 },
    { id: "silver", name: "Silver", bonus: 0.25 },
    { id: "gold", name: "Gold", bonus: 0.5 },
    { id: "platinum", name: "Platinum", bonus: 0.75 }
  ],
  cards: null,
  note: "Cedar Miles earns the sector distance flown times the booking class share: 200% in Business (J, C, D, I, Z), 125% in full-fare Economy (Y, B, M) and 100% in other Economy classes (U, K, H, L, Q, T, N, R, V). Sectors under 500 miles count as 500. Silver members earn 25%, Gold 50% and Platinum 75% extra, figured on the actual flown miles; this tier bonus does not count toward status. Classes A, S, G and E, award tickets and certain discounted and group fares do not earn. Cedar Miles are valid for 5 years."
};

module.exports = {
  id: "mea",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "ME",
  color: "#177357",
  source: "https://www.mea.com.lb/english/cedar-miles-pages/earn-miles/earn-miles-with-mea",
  examples: [
    // MEA's own example: Beirut to Cairo, 351 miles, earns 500.
    { name: "MEA BEY-CAI Economy Value, Blue (official example)", input: { status: "blue", fare: "value", fields: { distance: 351 } }, expect: 500 },
    // Business: 500 x 200% = 1,000.
    { name: "MEA BEY-CAI Business, Blue", input: { status: "blue", fare: "j-flex", fields: { distance: 351 } }, expect: 1000 },
    // Gold: 1,000 + 50% of the 351 flown miles (175.5) = 1,176.
    { name: "MEA BEY-CAI Business, Gold (bonus on flown miles)", input: { status: "gold", fare: "j-flex", fields: { distance: 351 } }, expect: 1176 },
    // Beirut to London, 2,160 miles: Full Flex 125% = 2,700.
    { name: "MEA BEY-LHR Economy Full Flex, Blue", input: { status: "blue", fare: "y-flex", fields: { distance: 2160 } }, expect: 2700 },
    // Platinum Saver: 2,160 + 75% (1,620) = 3,780.
    { name: "MEA BEY-LHR Economy Saver, Platinum", input: { status: "platinum", fare: "saver", fields: { distance: 2160 } }, expect: 3780 }
  ],
  rules
};
