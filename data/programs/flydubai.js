/* flydubai (FZ): Emirates Skywards miles on flydubai flights. Emirates
   Skywards is one programme for Emirates and flydubai. From flydubai's
   "Earning Miles" and "Skywards Miles FAQs" pages and the Emirates
   Skywards Programme Rules (PDFs supplied by the site owner, December
   2026):
   - Miles depend on the route's geographic zone, the fare (Lite, Value,
     Flex or Business) and the member's tier.
   - Silver, Gold and Platinum earn 30%, 75% and 100% bonus Skywards Miles
     on flydubai flights.
   - The base miles are "as determined by Emirates from time-to-time"; no
     zone table is published, only Emirates' per-route Skywards Miles
     calculator. So, as for Emirates, the flight itself is not estimated,
     and the form links to that calculator. No flydubai co-branded card is
     listed. */
const rules = {
  name: "flydubai | Emirates Skywards",
  programName: "Emirates Skywards",
  country: "AE",
  unit: "Skywards Miles",
  method: "cardOnly",
  statuses: [
    { id: "member", name: "Emirates Skywards Member", multiplier: 1 }
  ],
  cards: null,
  // Emirates' calculator covers flydubai flights too.
  flightCalculator: {
    url: "https://www.emirates.com/us/english/skywards/miles-calculator/",
    label: "Emirates' Skywards Miles Calculator",
    text: "flydubai's Skywards Miles depend on the route's zone and the fare, and no table is published. To estimate the miles for your flight, enter your route and fare on Emirates' Skywards Miles Calculator."
  },
  note: "flydubai flights earn Emirates Skywards Miles by the route's zone and the fare (Lite, Value, Flex or Business). No earning table is published, so the miles for the flight are not estimated here; use Emirates' Skywards Miles Calculator. Silver, Gold and Platinum members earn 30%, 75% and 100% bonus Skywards Miles on flydubai flights."
};

module.exports = {
  id: "flydubai",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-12",
  code: "FZ",
  color: "#006496",
  source: "https://www.flydubai.com/en/skywards/skywards",
  rules
};
