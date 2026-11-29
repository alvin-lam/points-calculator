/* StarFlyer (7G): STAR LINK miles on StarFlyer flights, from StarFlyer's
   "マイルを貯める" (earning miles) page (starflyer.jp/mileage/getmile/)
   and its VEGA/ALTAIR and mileage system pages, November 2026:
   - A fixed number of miles per one-way flight by route and fare rate.
     Domestic: 100% (normal fare, caregiver discount, Star Business Flex),
     75% (STAR, round-trip discount, STAR Biz, shareholder and corporate
     shareholder discounts) and 50% (Sora-tabi, Star Youth, Star Senior,
     STAR LIMITED and package tour fares). Kitakyushu - Taipei: 100% (STAR
     UNIVERSE), 70% (STAR PLANET) and 50% (STAR COMET and other paid fares).
     The page lists each route at each rate.
   - Status bonus on the flight miles: ALTAIR 20% and VEGA 50% (VEGA on a
     267-mile flight: 134 bonus, 401 in all).
   Award tickets, FLY JAPAN VALUE FARE and charters do not earn. Flights
   sold under an ANA flight number earn ANA miles instead. */
const DOM = ["hnd-kkj", "hnd-fuk", "hnd-kix", "ngo-fuk", "hnd-ube", "fuk-sdj"];
const INTL = ["kkj-tpe"];
const rules = {
  name: "StarFlyer | STAR LINK",
  programName: "STAR LINK",
  country: "JP",
  currency: "JPY",
  unit: "miles",
  method: "zone",
  zoneLabel: "Route",
  zoneHint: "StarFlyer awards a fixed number of miles per one-way flight on each route, by fare.",
  defaultFareType: "d100",
  zoneDefaultFare: { "kkj-tpe": "i100" },
  fareTypeLabel: "Fare",
  // The routes' miles follow this order. Domestic fares show on domestic
  // routes and Taipei fares on the Taipei route.
  fareTypes: [
    { id: "d100", zones: DOM, name: "Normal fare, caregiver discount or Star Business Flex (100%)" },
    { id: "d75", zones: DOM, name: "STAR, round-trip discount, STAR Biz or shareholder discount (75%)" },
    { id: "d50", zones: DOM, name: "Sora-tabi, Star Youth, Star Senior, STAR LIMITED or package tour (50%)" },
    { id: "i100", zones: INTL, name: "STAR UNIVERSE (100%)" },
    { id: "i70", zones: INTL, name: "STAR PLANET (70%)" },
    { id: "i50", zones: INTL, name: "STAR COMET or other paid fare (50%)" }
  ],
  defaultZone: "hnd-fuk",
  zones: [
    { id: "hnd-kkj", name: "Tokyo (Haneda) - Kitakyushu", points: [534, 401, 267, null, null, null] },
    { id: "hnd-fuk", name: "Tokyo (Haneda) - Fukuoka", points: [567, 425, 284, null, null, null] },
    { id: "hnd-kix", name: "Tokyo (Haneda) - Osaka (Kansai)", points: [280, 210, 140, null, null, null] },
    { id: "ngo-fuk", name: "Nagoya (Chubu) - Fukuoka", points: [374, 281, 187, null, null, null] },
    { id: "hnd-ube", name: "Tokyo (Haneda) - Yamaguchi Ube", points: [510, 383, 255, null, null, null] },
    { id: "fuk-sdj", name: "Fukuoka - Sendai", points: [665, 499, 333, null, null, null] },
    { id: "kkj-tpe", name: "Kitakyushu - Taipei (Taoyuan)", points: [null, null, null, 835, 585, 418] }
  ],
  statuses: [
    { id: "member", name: "Member", bonus: 0 },
    { id: "altair", name: "ALTAIR", bonus: 0.2 },
    { id: "vega", name: "VEGA", bonus: 0.5 }
  ],
  cards: null,
  note: "STAR LINK awards a fixed number of miles per one-way flight on each route, by fare. Domestic fares earn 100% (normal fare, caregiver discount, Star Business Flex), 75% (STAR, round-trip discount, STAR Biz, shareholder discounts) or 50% (Sora-tabi, Star Youth, Star Senior, STAR LIMITED, package tours). Kitakyushu - Taipei earns 100% on STAR UNIVERSE, 70% on STAR PLANET and 50% on STAR COMET and other paid fares. ALTAIR members earn 20% and VEGA members 50% bonus miles. Award tickets, FLY JAPAN VALUE FARE and charters do not earn, and flights sold under an ANA flight number earn ANA miles instead."
};

module.exports = {
  id: "starflyer",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "7G",
  color: "#111111",
  source: "https://www.starflyer.jp/mileage/getmile/",
  examples: [
    // From StarFlyer's route table.
    { name: "StarFlyer Haneda-Fukuoka normal fare", input: { status: "member", zone: "hnd-fuk", fare: "d100" }, expect: 567 },
    { name: "StarFlyer Haneda-Kansai STAR (75%)", input: { status: "member", zone: "hnd-kix", fare: "d75" }, expect: 210 },
    // StarFlyer's own example: VEGA on a 267-mile flight, 134 bonus, 401 in all.
    { name: "StarFlyer Haneda-Kitakyushu Sora-tabi, VEGA (official example)", input: { status: "vega", zone: "hnd-kkj", fare: "d50" }, expect: 401 },
    { name: "StarFlyer Kitakyushu-Taipei STAR PLANET, ALTAIR", input: { status: "altair", zone: "kkj-tpe", fare: "i70" }, expect: 702 }
  ],
  rules
};
