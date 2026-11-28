/* Saudia (SV): Alfursan Reward Miles on Saudia flights, from two saudia.com
   pages supplied by the site owner as PDFs in November 2026:
   - "Earn AlFursan Reward Miles When You Fly with Saudia" (Airline Earning
     Tables): the earning rate by cabin and fare brand, with separate
     tables for domestic and international flights. Guest (Economy): Saver
     0%, Basic 60%, Semi Flex 80%, Flex 110% on both. Business: Basic 175%,
     Semi Flex 225%, Flex 250% domestic; 125%, 150%, 175% international.
     First: 350% domestic, 250% international. Miles are earned on the
     cabin paid for, not the one flown. Children 2 to 11 earn 75%.
   - "Membership Tiers" (Tier Credit and Benefit): Silver (Elite) earns
     25% and Gold (Elite Plus) 50% more Reward Miles. The earning page
     says this is "based on the base Miles".
   The site owner confirmed that Alfursan is distance-based, so the
   earning rate applies to the distance flown. Neither page states a
   minimum or a rounding rule, so none is applied.
   No co-brand card is listed on these pages. */
const rules = {
  name: "Saudia | Alfursan",
  programName: "Alfursan",
  country: "SA",
  currency: "SAR",
  unit: "miles",
  method: "distance",
  zoneLabel: "Route Type",
  zoneHint: "Saudia has separate earning rates for flights within Saudi Arabia and international flights.",
  zoneAfterFare: true,
  defaultZone: "intl",
  zones: [
    { id: "domestic", name: "Within Saudi Arabia" },
    { id: "intl", name: "International" }
  ],
  defaultFareType: "guest-basic",
  fareTypeLabel: "Fare",
  // earn: the share of the distance, domestic then international.
  fareTypes: [
    { id: "first", name: "First", earn: [3.5, 2.5] },
    { id: "business-flex", name: "Business Flex", earn: [2.5, 1.75] },
    { id: "business-semiflex", name: "Business Semi Flex", earn: [2.25, 1.5] },
    { id: "business-basic", name: "Business Basic", earn: [1.75, 1.25] },
    { id: "guest-flex", name: "Guest Flex", earn: [1.1, 1.1] },
    { id: "guest-semiflex", name: "Guest Semi Flex", earn: [0.8, 0.8] },
    { id: "guest-basic", name: "Guest Basic", earn: [0.6, 0.6] },
    { id: "guest-saver", name: "Guest Saver", earn: [0, 0] }
  ],
  statuses: [
    { id: "green", name: "Green", multiplier: 1 },
    { id: "silver", name: "Silver", multiplier: 1.25 },
    { id: "gold", name: "Gold", multiplier: 1.5 }
  ],
  cards: null,
  note: "Alfursan earns Reward Miles as a share of the distance by fare. Guest (Economy) earns 0% on Saver, 60% on Basic, 80% on Semi Flex and 110% on Flex. Business earns 175%, 225% and 250% on Basic, Semi Flex and Flex within Saudi Arabia, and 125%, 150% and 175% on international flights. First earns 350% within Saudi Arabia and 250% internationally. Silver (Elite) members earn 25% and Gold (Elite Plus) members 50% more Reward Miles. Saudia does not state a minimum or a rounding rule, so none is applied. Miles are earned on the cabin paid for, not the one flown, and children aged 2 to 11 earn 75%. Saver fares, award tickets, group tickets and many discounted tickets do not earn."
};

module.exports = {
  id: "saudia",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "SV",
  color: "#006631",
  source: "https://www.saudia.com/en-US/loyalty",
  examples: [
    // Jeddah to Riyadh, 527 miles, Guest Basic: 527 x 60% = 316.2, shown as 316.
    { name: "Saudia JED-RUH Guest Basic, Green", input: { status: "green", fare: "guest-basic", zone: "domestic", fields: { distance: 527 } }, expect: 316 },
    // Domestic Business Flex 250%: 1,317.5, shown as 1,318.
    { name: "Saudia JED-RUH Business Flex, Green", input: { status: "green", fare: "business-flex", zone: "domestic", fields: { distance: 527 } }, expect: 1318 },
    // Riyadh to London, 3,055 miles, Business Flex 175% = 5,346.25; Gold x 1.5 = 8,019.375.
    { name: "Saudia RUH-LHR Business Flex, Gold", input: { status: "gold", fare: "business-flex", zone: "intl", fields: { distance: 3055 } }, expect: 8019 },
    // International Guest Flex 110% with Silver: 3,055 x 1.1 x 1.25 = 4,200.6.
    { name: "Saudia RUH-LHR Guest Flex, Silver", input: { status: "silver", fare: "guest-flex", zone: "intl", fields: { distance: 3055 } }, expect: 4201 },
    { name: "Saudia RUH-LHR Guest Saver, Gold", input: { status: "gold", fare: "guest-saver", zone: "intl", fields: { distance: 3055 } }, expect: 0 }
  ],
  rules
};
