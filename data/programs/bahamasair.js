/* Bahamasair (UP) flights earn in Bahamasair's own Frequent Flyer program
   or in Alaska Atmos Rewards, so Bahamasair is one menu entry and the form
   asks which program the flight is credited to (as for Icelandair):
   - Bahamasair Frequent Flyer: 1 mile per mile flown on every fare, from
     Bahamasair's program page ("Members will now earn actual miles flown,
     rather than points per segment"). Tiers set no per-flight bonus.
   - Atmos Rewards: Alaska's universal partner rates from 1 January 2027
     (see data/atmos-partner.js). */
const atmosPartner = require("../atmos-partner.js");

const flyer = {
  programName: "Bahamasair Frequent Flyer",
  country: "BS",
  unit: "miles",
  method: "distance",
  // Tiers are set by miles flown; none adds miles per flight.
  statuses: [
    { id: "basic", name: "Basic", multiplier: 1 },
    { id: "bronze", name: "Bronze", multiplier: 1 },
    { id: "silver", name: "Silver", multiplier: 1 },
    { id: "gold", name: "Gold", multiplier: 1 },
    { id: "platinum", name: "Platinum", multiplier: 1 }
  ],
  cards: null,
  note: "Bahamasair Frequent Flyer earns 1 mile per mile flown on every fare. Members need 250 miles to join. Tiers depend on miles flown: Bronze from 5,000, Silver from 10,001, Gold from 15,001 and Platinum from 20,001. Tiers add no miles per flight, but Silver, Gold and Platinum members earn 2,500, 5,000 or 7,500 bonus miles for five flights in one month."
};

const atmos = atmosPartner("Bahamasair");

const rules = Object.assign({}, flyer, {
  name: "Bahamasair",
  airlines: [
    { id: "flyer", name: "Bahamasair", menuLabel: "Bahamasair", country: "BS", program: flyer },
    { id: "atmos", name: "Bahamasair", menuHidden: true, country: "BS", program: atmos }
  ],
  creditChoice: {
    label: "Which program do you credit this flight to?",
    hint: "Bahamasair flights earn in Bahamasair Frequent Flyer or in Alaska Atmos Rewards. Each flight earns in one program only."
  },
  programName: "Bahamasair Frequent Flyer or Atmos Rewards"
});

module.exports = {
  id: "bahamasair",
  reviewed: "2026-12",
  airlines: {
    flyer: { code: "UP", color: "#2A6BAE", source: "https://www.bahamasair.com/frequent-flyer-program" },
    atmos: { code: "UP", color: "#2A6BAE", source: "https://www.alaskaair.com/atmosrewards/content/partners/airlines/bahamasair" }
  },
  examples: [
    // NAS-MIA is about 185 miles.
    { name: "Bahamasair Frequent Flyer, any fare", airline: "flyer", input: { status: "gold", fields: { distance: 185 } }, expect: 185 },
    { name: "Bahamasair on Atmos, miles flown, Platinum", airline: "atmos", input: { earn: "distance", status: "platinum", fields: { distance: 185 } }, expect: 370 }
  ],
  rules
};
