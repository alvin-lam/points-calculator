/* Royal Brunei Airlines (BI): Royal Skies award miles on Royal Brunei
   flights, from Royal Brunei's official pages (flyroyalbrunei.com,
   November 2026):
   - "In The Air" accrual table (screenshot supplied by the site owner):
     miles are the distance flown times the fare's share: RB Business
     (J, Z, C) 175%, RB Business Saver (D) 150%, RB Flexi (Y, B, H, K, L,
     N, T) 120%, RB Value (W, M, X, U) 90%, RB Saver (R, S, Q) 60% and RB
     Super Saver (O, A, V, G) 30%.
   - The official mileage calculator ("How many miles can I earn?", which
     the site owner chose for checking) gives the same shares, rounded to
     the nearest mile: Bandar Seri Begawan - Singapore 238, 476, 715, 953,
     1,191 and 1,390 miles; - London 2,105, 4,210, 6,314, 8,419, 10,524
     and 12,278 (about 7,016 miles). Its distances are within about 1% of
     the airport-to-airport distance here, except Melbourne, which it
     counts as about 3,047 miles instead of 3,516.
   - Membership Tier page: Silver earns 50% and Elite Gold 100% bonus award
     miles on all eligible flights. */
const rules = {
  name: "Royal Brunei Airlines | Royal Skies",
  programName: "Royal Skies",
  country: "BN",
  currency: "BND",
  unit: "miles",
  method: "distance",
  defaultFareType: "flexi",
  fareTypeLabel: "Fare Type",
  fareTypes: [
    { id: "business", name: "RB Business (J, Z, C)", rate: 1.75 },
    { id: "business-saver", name: "RB Business Saver (D)", rate: 1.5 },
    { id: "flexi", name: "RB Flexi (Y, B, H, K, L, N, T)", rate: 1.2 },
    { id: "value", name: "RB Value (W, M, X, U)", rate: 0.9 },
    { id: "saver", name: "RB Saver (R, S, Q)", rate: 0.6 },
    { id: "super-saver", name: "RB Super Saver (O, A, V, G)", rate: 0.3 }
  ],
  statuses: [
    { id: "blue", name: "Blue", multiplier: 1 },
    { id: "silver", name: "Silver", multiplier: 1.5 },
    { id: "gold", name: "Elite Gold", multiplier: 2 }
  ],
  cards: null,
  note: "Royal Skies earns the distance flown times the fare's share: 175% on RB Business (J, Z, C), 150% on RB Business Saver (D), 120% on RB Flexi (Y, B, H, K, L, N, T), 90% on RB Value (W, M, X, U), 60% on RB Saver (R, S, Q) and 30% on RB Super Saver (O, A, V, G). Silver members earn 50% and Elite Gold members 100% bonus award miles. Royal Brunei's own route distances can differ slightly from the airport-to-airport distance shown here."
};

module.exports = {
  id: "royalbrunei",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "BI",
  color: "#FFE600",
  source: "https://www.flyroyalbrunei.com/brunei/en/royal-skies/mileage-calculator/how-many-miles-can-i-earn/",
  examples: [
    // Royal Brunei's calculator, Bandar Seri Begawan - Singapore (794 miles).
    { name: "Royal Brunei BWN-SIN RB Flexi (calculator)", input: { status: "blue", fare: "flexi", fields: { distance: 794 } }, expect: 953 },
    { name: "Royal Brunei BWN-SIN RB Business (calculator)", input: { status: "blue", fare: "business", fields: { distance: 794 } }, expect: 1390 },
    { name: "Royal Brunei BWN-SIN RB Super Saver (calculator)", input: { status: "blue", fare: "super-saver", fields: { distance: 794 } }, expect: 238 },
    // Bandar Seri Begawan - London, as the calculator counts it (7,016 miles).
    { name: "Royal Brunei BWN-LHR RB Value (calculator)", input: { status: "blue", fare: "value", fields: { distance: 7016 } }, expect: 6314 },
    // Elite Gold doubles the award miles: 953 x 2.
    { name: "Royal Brunei BWN-SIN RB Flexi, Elite Gold", input: { status: "gold", fare: "flexi", fields: { distance: 794 } }, expect: 1906 }
  ],
  rules
};
