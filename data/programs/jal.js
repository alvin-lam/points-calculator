/* Status levels (JAL Mileage Bank FLY ON program): JAL's "Modifications to
   FLY ON Status Requirements and Services" notice and its Q&A "What's the
   difference between JGC Premier and JMB Premier?", supplied by the site
   owner as PDFs in November 2026:
   https://www.jal.co.jp/jp/en/info/2026/jmb/jgc-premiere-services/
   https://faq-jp.jal.co.jp/en/s/article/jdsp26100915320789638031jmb
   - From flights on 1 January 2027, JGC Premier is renamed JMB Premier and
     no longer requires JAL Global Club membership (80,000 FLY ON Points,
     or 80 flights and 25,000 points, in a calendar year). Members who
     earned JGC Premier in 2026 keep it.
   - From FY2028 status, Diamond Metal, JMB Diamond and JMB Premier get
     30,000, 20,000 and 10,000 bonus miles a year. These are not per flight,
     so they are not in the estimate.
   - The notice does not change the per-flight mile-up bonus. Diamond Metal's
     own bonus is not given, so it is not listed. */
const rules = {
  name: "Japan Airlines | JAL Mileage Bank",
  country: "JP",
  currency: "JPY",
  unit: "miles",
  method: "distance",
  defaultFareType: "y-mid",
  // Share of the flight distance earned, by booking class (international).
  fareTypes: [
    { id: "f", name: "First (F, A)", rate: 1.5 },
    { id: "j", name: "Business (J, C, D, I)", rate: 1.25 },
    { id: "x", name: "Business (X)", rate: 0.7 },
    { id: "pe", name: "Premium Economy (W, R)", rate: 1 },
    { id: "pe-low", name: "Premium Economy (E)", rate: 0.7 },
    { id: "y", name: "Economy (Y, B)", rate: 1 },
    { id: "y-mid", name: "Economy (H, K, M)", rate: 0.7 },
    { id: "y-low", name: "Economy (L, V, S)", rate: 0.5 },
    { id: "y-lowest", name: "Economy (O, G, Q, N)", rate: 0.3 }
  ],
  // Listed by status, lowest to highest. JAL Global Club (oneworld
  // Sapphire) ranks above Crystal (Ruby), though its mile bonus is smaller.
  statuses: [
    { id: "member", name: "Member", multiplier: 1 },
    { id: "crystal", name: "Crystal", multiplier: 1.55 },
    { id: "jgc", name: "JAL Global Club", multiplier: 1.35 },
    { id: "sapphire", name: "Sapphire", multiplier: 2.05 },
    { id: "jgc-premier", name: "JGC Premier / JMB Premier", multiplier: 2.05 },
    { id: "diamond", name: "Diamond", multiplier: 2.3 }
  ],
  // US co-branded card (First National Bank of Omaha): extra miles per US
  // dollar charged for tickets bought directly from JAL.
  cards: [
    { id: "fnbo-basic", name: "JAL USA Card Basic Rewards", rate: 0.5, currency: "USD", bank: "First National Bank of Omaha (US)" },
    { id: "fnbo-premium", name: "JAL USA Card Premium Rewards", rate: 2, currency: "USD", bank: "First National Bank of Omaha (US)" }
  ],
  note: "JAL earns a share of the flight distance set by booking class, and status adds a 35% to 130% mile-up bonus. From flights on 1 January 2027, JGC Premier is renamed JMB Premier and no longer requires JAL Global Club membership; its mile-up bonus is unchanged. Diamond Metal, JMB Diamond and JMB Premier also get 30,000, 20,000 and 10,000 bonus miles a year, which are not included. Fare classes not listed do not earn miles. The US JAL USA Card earns 2 more miles per US dollar on JAL purchases with Premium Rewards, or 1 per 2 dollars with Basic Rewards. Only tickets bought directly from JAL count. Japanese JAL cards are not included."
};

module.exports = {
  id: "jal",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "JL",
  color: "#CC0000",
  source: "https://www.jal.co.jp/jp/en/jmb/earn/travel/flight/jal.html",
  // Worked from the published rates: a ¥150,000 Economy (Y) fare on a
  // 3,000-mile flight, charged as US$1,000 to the Basic Rewards card (the first card listed).
  examples: [
    { name: "JAL Economy (Y) with the JAL USA Card Basic", input: { fare: "y", radios: { usedCard: "Yes" }, fields: { distance: 3000, cardCharge: 1000 } }, expect: 3500 }
  ],
  rules
};
