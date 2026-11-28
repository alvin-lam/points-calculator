/* airBaltic (BT): airBaltic Club points per euro, from airBaltic's "How to
   collect?" page. Points are earned on the ticket's total charges, taxes
   and fuel charges included, and on extra services bought from airBaltic:
   1 point per euro at Club level, 3 at Executive and VIP, plus a fixed
   bonus on Classic (+50), Flex (+100), Business Experience (+150) and
   Business (+200). Only airBaltic tickets on airBaltic-operated flights
   earn. */

const rules = {
  name: "airBaltic | airBaltic Club",
  programName: "airBaltic Club",
  country: "LV",
  currency: "EUR",
  unit: "points",
  method: "spend",
  // The ticket's taxes and fuel charges earn too.
  taxesEarn: true,
  noCarrier: true,
  addons: true,
  addonsLabel: "Extra services",
  addonsHint: "Seats, bags, meals, upgrades, fast track or priority check-in bought directly from airBaltic (website, app or airBaltic offices). They earn points like the fare; extras bought elsewhere do not.",
  defaultFareType: "basic",
  fareTypes: [
    { id: "mini", name: "Economy Mini", rate: 1 },
    { id: "basic", name: "Economy Basic", rate: 1 },
    { id: "classic", name: "Economy Classic (airbaltic.com only)", rate: 1, addPoints: 50 },
    { id: "flex", name: "Economy Flex", rate: 1, addPoints: 100 },
    { id: "experience", name: "Business Experience", rate: 1, addPoints: 150 },
    { id: "business", name: "Business", rate: 1, addPoints: 200 }
  ],
  statuses: [
    { id: "club", name: "Club", multiplier: 1 },
    { id: "executive", name: "Executive", multiplier: 3 },
    { id: "vip", name: "VIP", multiplier: 3 }
  ],
  // C airBaltic payment card (Citadele, Latvia, Lithuania and Estonia):
  // 3 points per euro in total on airBaltic flights (owner's decision,
  // matching airBaltic's "3 airBaltic Club points for every €1 spent on
  // airBaltic flights"); 1 per euro on other purchases.
  cards: [
    { id: "c-airbaltic", name: "C airBaltic payment card", rate: 3, bank: "Citadele (Latvia, Lithuania, Estonia)" }
  ],
  note: "airBaltic Club earns 1 point per euro at Club level and 3 at Executive and VIP, on the ticket's total charges, including taxes and fuel charges, and on extra services bought from airBaltic. Classic, Flex, Business Experience and Business fares add 50, 100, 150 and 200 bonus points. Only airBaltic tickets for flights operated by airBaltic earn; codeshare flights on Air France and KLM earn 1 point per euro. The C airBaltic payment card earns 3 points per euro on airBaltic flights, and 1 per euro on other purchases."
};

module.exports = {
  id: "airbaltic",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "BT",
  color: "#CDDA32",
  source: "https://www.airbaltic.com/en/how-to-collect-points",
  rules
};
