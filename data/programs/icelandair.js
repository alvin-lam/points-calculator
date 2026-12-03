/* Icelandair (FI) flights earn in Icelandair's own Saga Club or in one of
   two partner programs, so Icelandair is one menu entry and the form asks
   which program the flight is credited to (as for Condor):
   - Saga Club: fixed Saga Points per flight by fare and route, from
     Icelandair's fare types page.
   - JetBlue TrueBlue: a share of the distance flown by Icelandair fare, from
     JetBlue's Icelandair partner page (December 2026): Saga Premium Flex
     150%, Saga Premium 125%, Economy Flex 100%, Economy Standard 50% and
     Economy Light 25%. JetBlue says Mosaic perks "typically don't extend
     to flights operated by our partner airlines", and Icelandair flights
     earn no tiles, so Mosaic adds nothing.
   - Alaska Atmos Rewards: the rules from 1 January 2027 (Alaska's 2027
     partner earning page), as for Condor. Members choose 1 point per mile,
     500 per segment, or the price paid. On price paid, a flight bought from
     Alaska or Hawaiian earns 5 points per dollar; one bought elsewhere
     earns a share of the distance by cabin: International Business 250%
     (100% base and 150% bonus), Economy 50% and Discount Economy 25%.
     Alaska's terms apply status bonuses to base points only. Alaska's
     Icelandair page also has a booking-class table for 2026, which ends on
     31 December 2026 and is not used.
   - Southwest Rapid Rewards: from Southwest's Icelandair page. Icelandair
     flights earn no points ("No points will be awarded for travel on
     Icelandair operated flights"). Only the Southwest flight on a booking
     made with Icelandair earns: 500 points up to 1,000 miles, 1,000 up to
     1,800 miles and 1,500 above. The form asks whether the booking includes
     a Southwest flight. The page does not mention an A-List bonus, so none
     is counted. */

const saga = {
  programName: "Saga Club",
  country: "IS",
  unit: "Saga Points",
  method: "zone",
  defaultFareType: "standard",
  // Fixed Saga Points per one-way flight, from Icelandair's fare types
  // page. Each zone's points follow the fareTypes order.
  fareTypes: [
    { id: "light", name: "Economy Light" },
    { id: "standard", name: "Economy Standard" },
    { id: "flex", name: "Economy Flex" },
    { id: "premium", name: "Saga Premium" },
    { id: "premium-flex", name: "Saga Premium Flex" }
  ],
  zones: [
    { id: "europe", name: "Iceland and Europe (one flight)", points: [850, 1700, 2550, 3400, 5100] },
    { id: "north-america", name: "Iceland and North America (one flight)", points: [1200, 2400, 3600, 4800, 7200] },
    { id: "via-iceland", name: "North America and Europe via Iceland (both flights)", points: [2050, 4100, 6150, 8200, 12300] }
  ],
  // Silver and Gold earn extra Tier Credits, not extra Saga Points.
  statuses: [
    { id: "blue", name: "Saga Blue", bonus: 0 },
    { id: "silver", name: "Saga Silver", bonus: 0 },
    { id: "gold", name: "Saga Gold", bonus: 0 }
  ],
  // Icelandic co-branded cards (Íslandsbanki): Saga Points per ISK 1,000
  // charged with Icelandair. From Íslandsbanki's card pages, e.g.
  // https://www.islandsbanki.is/en/product/cards/premium
  // https://www.islandsbanki.is/en/product/cards/platinum-card-icelandair
  // https://www.islandsbanki.is/en/product/cards/gold-icelandair-eng
  // https://www.islandsbanki.is/en/product/cards/classic-icelandair-eng
  cards: [
    { id: "isb-premium", name: "Premium Icelandair", rate: 20 / 1000, rateText: "20 per ISK 1,000", currency: "ISK", bank: "Íslandsbanki (Iceland)" },
    { id: "isb-platinum", name: "Platinum Icelandair", rate: 20 / 1000, rateText: "20 per ISK 1,000", currency: "ISK", bank: "Íslandsbanki (Iceland)" },
    { id: "isb-gold", name: "Gold Icelandair", rate: 10 / 1000, rateText: "10 per ISK 1,000", currency: "ISK", bank: "Íslandsbanki (Iceland)" },
    { id: "isb-classic", name: "Classic Icelandair", rate: 10 / 1000, rateText: "10 per ISK 1,000", currency: "ISK", bank: "Íslandsbanki (Iceland)" }
  ],
  note: "Icelandair awards a fixed number of Saga Points per flight, set by fare and route. A trip between North America and Europe through Iceland earns both flights. Saga Silver and Gold add 10% or 20% Tier Credits toward status, not Saga Points. Icelandair has not updated this table in several years, so check a recent booking if the numbers look off. Íslandsbanki's Premium Icelandair and Platinum Icelandair cards earn 20 Saga Points per ISK 1,000 charged with Icelandair, and Gold Icelandair and Classic Icelandair earn 10."
};

const trueBlue = {
  programName: "TrueBlue",
  unit: "points",
  method: "distance",
  zones: null,
  defaultFareType: "flex",
  fareTypeLabel: "Icelandair fare",
  fareTypes: [
    { id: "premium-flex", name: "Saga Premium Flex", rate: 1.5 },
    { id: "premium", name: "Saga Premium", rate: 1.25 },
    { id: "flex", name: "Economy Flex", rate: 1 },
    { id: "standard", name: "Economy Standard", rate: 0.5 },
    { id: "light", name: "Economy Light", rate: 0.25 }
  ],
  // JetBlue: Mosaic perks do not extend to partner flights.
  statuses: [
    { id: "member", name: "TrueBlue Member", multiplier: 1 },
    { id: "mosaic", name: "Mosaic (any level)", multiplier: 1 }
  ],
  cards: null,
  note: "TrueBlue earns a share of the distance flown on Icelandair-operated flights by Icelandair fare: 150% in Saga Premium Flex, 125% in Saga Premium, 100% in Economy Flex, 50% in Economy Standard and 25% in Economy Light. Mosaic perks do not extend to partner flights, so Mosaic members earn the same, and Icelandair flights do not earn tiles toward Mosaic. The JetBlue cards' bonus applies to JetBlue purchases only."
};

const atmos = {
  programName: "Atmos Rewards",
  // Icelandair is not in an alliance, but Atmos Rewards is Alaska's program
  // (oneworld): Atmos status shows its oneworld tier, and the Alliance line
  // says the status counts on oneworld airlines, not on Icelandair's flights.
  sharedAlliance: "oneworld",
  unit: "points",
  method: "distance",
  zones: null,
  currency: "USD",
  earnLabel: "How do you earn Atmos points?",
  earnHint: "From 1 January 2027, Atmos members choose one way to earn, and it also applies to Icelandair flights.",
  earnMethods: [
    { id: "distance", name: "Miles flown: 1 point per mile", noFareType: true },
    { id: "price", name: "Price paid, booked on alaskaair.com or Hawaiian: 5 points per dollar", rate: 5, noFareType: true },
    { id: "partner", method: "distance", name: "Price paid, booked with Icelandair or elsewhere: share of the distance by cabin" },
    { id: "segments", name: "Segments flown: 500 points per segment", perSegment: 500 }
  ],
  defaultFareType: "economy",
  fareTypeLabel: "Cabin",
  fareTypeHint: "Alaska does not say which Icelandair economy fares count as Discount Economy.",
  fareTypes: [
    // Saga Premium is International Business: 100% base and 150% bonus
    // points; the status bonus is on the base only, the distance flown.
    { id: "business", name: "Saga Premium (International Business)", rate: 2.5, bonusOnDistance: true },
    { id: "economy", name: "Economy", rate: 0.5 },
    { id: "discount", name: "Discount Economy", rate: 0.25 }
  ],
  statuses: [
    { id: "member", name: "Atmos Member", multiplier: 1 },
    { id: "silver", name: "Atmos Silver", multiplier: 1.25 },
    { id: "gold", name: "Atmos Gold", multiplier: 1.5 },
    { id: "platinum", name: "Atmos Platinum", multiplier: 2 },
    { id: "titanium", name: "Atmos Titanium", multiplier: 2.5 }
  ],
  cards: null,
  note: "From 1 January 2027, Atmos Rewards members choose how they earn, and the choice applies to Icelandair flights: 1 point per mile flown, 500 points per segment, or the price paid. On price paid, an Icelandair flight bought from Alaska or Hawaiian earns 5 points per dollar of the fare and carrier-imposed surcharges, excluding taxes; one bought elsewhere earns a share of the distance by cabin: 250% in Saga Premium (International Business), 50% in Economy and 25% in Discount Economy. Silver, Gold, Platinum and Titanium add 25%, 50%, 100% and 150% of the base points; in Saga Premium the base is the distance flown, not the 250% total. Alaska does not say which Icelandair economy fares count as Discount Economy."
};

const rapidRewards = {
  programName: "Rapid Rewards",
  unit: "points",
  method: "distance",
  zones: null,
  fareTypes: null,
  defaultFareType: null,
  earnLabel: "Does this Icelandair booking include a Southwest flight?",
  earnHint: "Southwest awards Rapid Rewards points only for the Southwest flight on a booking made with Icelandair, at icelandair.com or through a travel agent. Icelandair flights earn no points.",
  earnMethods: [
    { id: "southwest", method: "distance", name: "Yes: the Southwest flight earns points by its distance" },
    { id: "none", method: "cardOnly", name: "No: Icelandair flights only (no points)" }
  ],
  distanceLabel: "Southwest flight: miles flown",
  distanceRow: "Southwest flight distance",
  distanceHint: "Enter the airports of the Southwest flight on this booking, not the Icelandair flight, or type its miles yourself.",
  distanceBands: [
    { upTo: 1000, points: 500, name: "a Southwest flight of 1,000 miles or less" },
    { upTo: 1800, points: 1000, name: "a Southwest flight of 1,001 to 1,800 miles" },
    { points: 1500, name: "a Southwest flight of 1,801 miles or more" }
  ],
  flightLabel: "Icelandair flights do not earn Rapid Rewards points",
  // Southwest's Icelandair page does not mention an A-List bonus.
  statuses: [
    { id: "member", name: "Rapid Rewards Member", multiplier: 1 },
    { id: "alist", name: "A-List", multiplier: 1 },
    { id: "alistPref", name: "A-List Preferred", multiplier: 1 }
  ],
  cards: null,
  note: "Southwest awards no Rapid Rewards points for Icelandair flights. On a booking made with Icelandair (at icelandair.com or through a travel agent) that includes a Southwest flight, the Southwest flight earns a fixed amount by its distance: 500 points up to 1,000 miles, 1,000 points from 1,001 to 1,800 miles and 1,500 points from 1,801 miles. Add your Rapid Rewards number to the booking before travel. Southwest's Icelandair page does not mention an A-List bonus, so none is counted."
};

const rules = Object.assign({}, saga, {
  name: "Icelandair",
  airlines: [
    { id: "saga", name: "Icelandair", menuLabel: "Icelandair", country: "IS", program: saga },
    { id: "trueblue", name: "Icelandair", menuHidden: true, country: "IS", program: trueBlue },
    { id: "atmos", name: "Icelandair", menuHidden: true, country: "IS", program: atmos },
    { id: "rapidrewards", name: "Icelandair", menuHidden: true, country: "IS", program: rapidRewards }
  ],
  // One menu entry; the form asks which program the flight is credited to.
  creditChoice: {
    label: "Which program do you credit this flight to?",
    hint: "Icelandair flights earn in Icelandair's own Saga Club, or in JetBlue TrueBlue or Alaska Atmos Rewards. Southwest Rapid Rewards counts only a Southwest flight on the same booking. Each flight earns in one program only."
  },
  // The group name lets a search for any of the three programs find it.
  programName: "Saga Club, TrueBlue, Atmos Rewards or Rapid Rewards"
});

module.exports = {
  id: "icelandair",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-12",
  airlines: {
    saga: { code: "FI", color: "#003A7D", source: "https://www.icelandair.com/frequent-flyer/earn-points/" },
    trueblue: { code: "FI", color: "#003A7D", source: "https://www.jetblue.com/trueblue/our-partners/icelandair" },
    atmos: { code: "FI", color: "#003A7D", source: "https://www.alaskaair.com/atmosrewards/content/earn-points/flights/2027" },
    rapidrewards: { code: "FI", color: "#003A7D", source: "https://www.southwest.com/icelandair/" }
  },
  examples: [
    { name: "Icelandair on Saga Club, Economy Standard to North America", airline: "saga", input: { status: "blue", fare: "standard", zone: "north-america" }, expect: 2400 },
    // KEF-JFK is about 2,587 miles.
    { name: "Icelandair on TrueBlue, Economy Flex", airline: "trueblue", input: { fare: "flex", fields: { distance: 2587 } }, expect: 2587 },
    { name: "Icelandair on TrueBlue, Economy Light", airline: "trueblue", input: { fare: "light", fields: { distance: 2587 } }, expect: 647 },
    { name: "Icelandair on Atmos, miles flown, Gold", airline: "atmos", input: { earn: "distance", status: "gold", fields: { distance: 1000 } }, expect: 1500 },
    // 250% plus Gold's 50% of the 100% base, not 250% x 1.5.
    { name: "Icelandair on Atmos, partner price chart, Saga Premium, Gold", airline: "atmos", input: { earn: "partner", fare: "business", status: "gold", fields: { distance: 1000 } }, expect: 3000 },
    // BWI-BOS is about 370 miles; BWI-LAX about 2,329 miles.
    { name: "Icelandair booking with a Southwest flight, Rapid Rewards, short", airline: "rapidrewards", input: { earn: "southwest", status: "member", fields: { distance: 370 } }, expect: 500 },
    { name: "Icelandair booking with a Southwest flight, Rapid Rewards, long", airline: "rapidrewards", input: { earn: "southwest", status: "alist", fields: { distance: 2329 } }, expect: 1500 },
    { name: "Icelandair flight only, Rapid Rewards", airline: "rapidrewards", input: { earn: "none", status: "member" }, expect: 0 }
  ],
  rules
};
