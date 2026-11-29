/* Gulf Air (GF): Falconflyer miles on Gulf Air flights, from Gulf Air's
   "Earn miles and points" page (screenshot supplied by the site owner)
   and its official Falconflyer mileage calculator
   (falconflyer.gulfair.com/#/mileagecalculator, which the site owner chose
   for checking), November 2026:
   - Miles are the distance flown times the fare's share: Economy Light
     50%, Smart 75%, Flex 125%; Falcon Gold (Business) Smart 200%, Flex
     250%. The calculator also lists Economy Basic 25% and Business Light
     150%.
   - Status adds a share of the distance to every fare: Silver 25%, Gold
     50% and Black 75%. Bahrain - London (3,154 miles in the calculator):
     Economy Light earns 1,577 for Blue, 2,365.5 for Silver, 3,154 for Gold
     and 3,942.5 for Black.
   - The calculator keeps fractions of a mile (788.5, 75.25) and applies no
     minimum. Its distances are within about 0.5% of the airport-to-airport
     distance here (London 3,154 against 3,165.5).
   Nominated family members earn 70% of the Blue award, which is not
   modeled. */
const rules = {
  name: "Gulf Air | Falconflyer",
  programName: "Falconflyer",
  country: "BH",
  currency: "BHD",
  unit: "miles",
  method: "distance",
  // The calculator keeps fractions of a mile.
  decimals: true,
  defaultFareType: "y-smart",
  fareTypeLabel: "Fare",
  fareTypes: [
    { id: "j-flex", name: "Falcon Gold Flex", rate: 2.5 },
    { id: "j-smart", name: "Falcon Gold Smart", rate: 2 },
    { id: "j-light", name: "Falcon Gold Light", rate: 1.5 },
    { id: "y-flex", name: "Economy Flex", rate: 1.25 },
    { id: "y-smart", name: "Economy Smart", rate: 0.75 },
    { id: "y-light", name: "Economy Light", rate: 0.5 },
    { id: "y-basic", name: "Economy Basic", rate: 0.25 }
  ],
  // bonus: the share of the distance each tier adds to every fare.
  statuses: [
    { id: "blue", name: "Blue", bonus: 0 },
    { id: "silver", name: "Silver", bonus: 0.25 },
    { id: "gold", name: "Gold", bonus: 0.5 },
    { id: "black", name: "Black", bonus: 0.75 }
  ],
  cards: null,
  note: "Falconflyer earns the distance flown times the fare's share: Economy Basic 25%, Light 50%, Smart 75% and Flex 125%; Falcon Gold Light 150%, Smart 200% and Flex 250%. Silver, Gold and Black members add 25%, 50% and 75% of the distance to every fare. Gulf Air counts fractions of a mile. Its own route distances can differ slightly from the airport-to-airport distance shown here. Nominated family members earn 70% of the Blue award on their own flights."
};

module.exports = {
  id: "gulfair",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "GF",
  color: "#B3995D",
  source: "https://falconflyer.gulfair.com/#/mileagecalculator",
  examples: [
    // Falconflyer calculator, Bahrain - London (3,154 miles).
    { name: "Gulf Air BAH-LHR Economy Light, Blue (calculator)", input: { status: "blue", fare: "y-light", fields: { distance: 3154 } }, expect: 1577 },
    { name: "Gulf Air BAH-LHR Economy Basic, Blue (calculator)", input: { status: "blue", fare: "y-basic", fields: { distance: 3154 } }, expect: 788.5 },
    { name: "Gulf Air BAH-LHR Falcon Gold Flex, Blue (calculator)", input: { status: "blue", fare: "j-flex", fields: { distance: 3154 } }, expect: 7885 },
    { name: "Gulf Air BAH-LHR Economy Light, Silver (calculator)", input: { status: "silver", fare: "y-light", fields: { distance: 3154 } }, expect: 2365.5 },
    { name: "Gulf Air BAH-LHR Falcon Gold Flex, Black (calculator)", input: { status: "black", fare: "j-flex", fields: { distance: 3154 } }, expect: 10250.5 },
    // Bahrain - Dubai (301 miles): Economy Basic, Gold = 25% + 50% of 301.
    { name: "Gulf Air BAH-DXB Economy Basic, Gold (calculator)", input: { status: "gold", fare: "y-basic", fields: { distance: 301 } }, expect: 225.75 }
  ],
  rules
};
