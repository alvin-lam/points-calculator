/* Garuda Indonesia (GA): GarudaMiles on Garuda Indonesia flights, from two
   garuda-indonesia.com pages supplied by the site owner as PDFs in
   November 2026:
   - "Garuda Indonesia" (GarudaMiles, Earn Miles, Fly): the Mileage Accrual
     Table effective 8 September 2025. Tier and Award Miles are now earned
     the same way: F, A, P 400%; J 300%; C, D 250%; I 200%; Y 100%;
     W, B, M, K, N 80%; Q, T, V, H, S, G 30%; L 10%; E, U, Z 2%.
   - "Enjoy Exclusive Privileges on Every Journey with GarudaMiles": Gold
     and Platinum members earn 25% bonus Award Miles, only on flights
     operated by Garuda Indonesia.
   The site owner confirmed that GarudaMiles is distance-based, so the
   class share applies to the distance flown. Neither page states a
   minimum or a rounding rule, so none is applied, and the 25% bonus is applied to the miles earned. BNI co-brand card
   rates are not published on these pages. */
const rules = {
  name: "Garuda Indonesia | GarudaMiles",
  programName: "GarudaMiles",
  country: "ID",
  currency: "IDR",
  unit: "miles",
  method: "distance",
  defaultFareType: "y",
  fareTypeLabel: "Booking Class",
  fareTypes: [
    { id: "fap", name: "First (F, A, P)", rate: 4 },
    { id: "j", name: "Business (J)", rate: 3 },
    { id: "cd", name: "Business (C, D)", rate: 2.5 },
    { id: "i", name: "Business (I)", rate: 2 },
    { id: "y", name: "Economy (Y)", rate: 1 },
    { id: "wbmkn", name: "Economy (W, B, M, K, N)", rate: 0.8 },
    { id: "qtvhsg", name: "Economy (Q, T, V, H, S, G)", rate: 0.3 },
    { id: "l", name: "Economy (L)", rate: 0.1 },
    { id: "euz", name: "Economy (E, U, Z)", rate: 0.02 }
  ],
  statuses: [
    { id: "blue", name: "Blue", multiplier: 1 },
    { id: "silver", name: "Silver", multiplier: 1 },
    { id: "gold", name: "Gold", multiplier: 1.25 },
    { id: "platinum", name: "Platinum", multiplier: 1.25 }
  ],
  cards: null,
  note: "GarudaMiles earns the distance flown times the booking class share: 400% in First (F, A, P), 300% in J, 250% in C and D, 200% in I, 100% in Y, 80% in W, B, M, K and N, 30% in Q, T, V, H, S and G, 10% in L and 2% in E, U and Z. Award Miles and Tier Miles are earned the same way. Gold and Platinum members earn 25% bonus Award Miles on flights operated by Garuda Indonesia. Garuda does not state a minimum or a rounding rule, so none is applied."
};

module.exports = {
  id: "garuda",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "GA",
  color: "#00748F",
  source: "https://www.garuda-indonesia.com/oc/en/garudamiles/perolehan-miles/terbang/garuda-indonesia",
  examples: [
    // Jakarta to Bali, 610 miles: Y 100% = 610.
    { name: "Garuda CGK-DPS Economy (Y), Blue", input: { status: "blue", fare: "y", fields: { distance: 610 } }, expect: 610 },
    // Gold: 610 x 1.25 = 762.5, shown as 763.
    { name: "Garuda CGK-DPS Economy (Y), Gold", input: { status: "gold", fare: "y", fields: { distance: 610 } }, expect: 763 },
    // Jakarta to Tokyo, 3,600 miles: C 250% = 9,000; Platinum 11,250.
    { name: "Garuda CGK-NRT Business (C), Silver", input: { status: "silver", fare: "cd", fields: { distance: 3600 } }, expect: 9000 },
    { name: "Garuda CGK-NRT Business (C), Platinum", input: { status: "platinum", fare: "cd", fields: { distance: 3600 } }, expect: 11250 },
    // E, U, Z 2%: 3,600 x 2% = 72.
    { name: "Garuda CGK-NRT Economy (E), Blue", input: { status: "blue", fare: "euz", fields: { distance: 3600 } }, expect: 72 }
  ],
  rules
};
