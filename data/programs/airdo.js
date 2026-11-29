/* AIR DO (HD): My AIRDO miles on flights with an ADO flight number, from
   AIR DO's press release on the mileage program (airdo.jp, corporate
   release 10567) and its MILEAGE STARDOM page, November 2026. From 29
   September 2026 My AIRDO earns miles instead of points:
   - A fixed number of miles per one-way flight by route, at four rates of
     the route's base miles: 100% (Flex, Dōmin fare, DO Business), 75%
     (shareholder discount, DO Value), 50% (DO Senior 65, DO Youth 25,
     job-hunting discount, dynamic package) and 30% (DO Sale). The release
     lists each route at each rate (Tokyo - Sapporo: 510, 383, 255, 153).
   - Status bonus on the route's base miles (the 100% figure), whatever
     the fare: Status 2 80% and Status 3 120%. Members aged 12 to 25 earn
     30% and AIRDO card holders 30% or 50%; these are not modeled.
   Flights sold under an ANA codeshare number earn ANA miles instead. */
const rules = {
  name: "AIR DO | My AIRDO",
  programName: "My AIRDO",
  country: "JP",
  currency: "JPY",
  unit: "miles",
  method: "zone",
  zoneLabel: "Route",
  zoneHint: "AIR DO awards a fixed number of miles per one-way flight on each route, by fare.",
  zoneAfterFare: true,
  defaultFareType: "r100",
  fareTypeLabel: "Fare",
  // The routes' miles follow this order.
  fareTypes: [
    { id: "r100", name: "Flex, Dōmin fare or DO Business (100%)" },
    { id: "r75", name: "Shareholder discount or DO Value (75%)" },
    { id: "r50", name: "DO Senior 65, DO Youth 25, job-hunting discount or dynamic package (50%)" },
    { id: "r30", name: "DO Sale (30%)" }
  ],
  // The status bonus is a share of the route's base miles (the 100% fare).
  bonusBaseIndex: 0,
  defaultZone: "hnd-cts",
  zones: [
    { id: "hnd-cts", name: "Tokyo - Sapporo", points: [510, 383, 255, 153] },
    { id: "hnd-akj", name: "Tokyo - Asahikawa", points: [576, 432, 288, 173] },
    { id: "hnd-hkd", name: "Tokyo - Hakodate", points: [424, 318, 212, 127] },
    { id: "hnd-mmb", name: "Tokyo - Memanbetsu", points: [609, 457, 305, 183] },
    { id: "hnd-obo", name: "Tokyo - Obihiro", points: [526, 395, 263, 158] },
    { id: "hnd-kus", name: "Tokyo - Kushiro", points: [555, 416, 278, 167] },
    { id: "cts-sdj", name: "Sapporo - Sendai", points: [335, 251, 168, 101] },
    { id: "cts-ukb", name: "Sapporo - Kobe", points: [666, 500, 333, 200] },
    { id: "cts-fuk", name: "Sapporo - Fukuoka", points: [882, 662, 441, 265] },
    { id: "cts-ngo", name: "Sapporo - Nagoya", points: [614, 461, 307, 184] },
    { id: "hkd-ngo", name: "Hakodate - Nagoya", points: [525, 394, 263, 158] }
  ],
  statuses: [
    { id: "status1", name: "Status 1", bonus: 0 },
    { id: "status2", name: "Status 2", bonus: 0.8 },
    { id: "status3", name: "Status 3", bonus: 1.2 }
  ],
  cards: null,
  note: "My AIRDO awards a fixed number of miles per one-way flight on each route, at 100%, 75%, 50% or 30% of the route's base miles by fare: Flex, Dōmin fares and DO Business earn 100%; shareholder discount and DO Value 75%; DO Senior 65, DO Youth 25, job-hunting discount and dynamic packages 50%; and DO Sale 30%. Status 2 members earn a bonus of 80% and Status 3 members 120% of the route's base miles, whatever the fare. Members aged 12 to 25 and AIRDO card holders earn other bonuses, which are not included. Flights sold under an ANA codeshare number earn ANA miles instead."
};

module.exports = {
  id: "airdo",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "HD",
  color: "#00A0E9",
  source: "https://www.airdo.jp/corporate/release/2026/release-10567.html",
  examples: [
    // From AIR DO's route table.
    { name: "AIR DO Tokyo-Sapporo Flex, Status 1", input: { status: "status1", fare: "r100", zone: "hnd-cts" }, expect: 510 },
    { name: "AIR DO Tokyo-Sapporo DO Sale, Status 1", input: { status: "status1", fare: "r30", zone: "hnd-cts" }, expect: 153 },
    // Status 2 on DO Value: 383 + 80% of the base 510 (408) = 791.
    { name: "AIR DO Tokyo-Sapporo DO Value, Status 2", input: { status: "status2", fare: "r75", zone: "hnd-cts" }, expect: 791 },
    // Status 3 on DO Sale: 265 + 120% of 882 (1,058.4) = 1,323.
    { name: "AIR DO Sapporo-Fukuoka DO Sale, Status 3", input: { status: "status3", fare: "r30", zone: "cts-fuk" }, expect: 1323 }
  ],
  rules
};
