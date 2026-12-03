/* GOL (G3) flights earn in GOL's own Smiles program or in one of two
   partner programs, so GOL is one menu entry and the form asks which
   program the flight is credited to (as for Icelandair and Condor):
   - Smiles: miles on the fare, by category: per real within South America
     (Brazil included) and per US dollar elsewhere, for tickets bought from
     16 June 2026. Up to 60,000 miles per accrual.
   - American AAdvantage: a share of the distance by GOL booking class,
     from American's GOL page (December 2026): C and L 100% base plus a 50%
     cabin bonus, F and D 100% plus 10%, Y, T, J, W and P 100%, E, A and U
     75%, N and B 50%. Other classes earn nothing. The page mentions a
     status mileage bonus but gives no figures, so none is counted (the
     user's decision). A GOL flight with an American flight number earns
     on American's own chart, which this entry does not cover.
   - Flying Blue: a share of the distance by GOL booking class, from
     Flying Blue's GOL page (December 2026), for flights marketed and
     operated by GOL: C and D 125%, F and L 100%, Y, T, J, W and P 75%,
     A, E and U 50%, N and B 20%. A flight under 500 miles counts as 500.
     GOL flights earn no XP and no Elite bonus miles.
   The two partner charts differ on D and L; each follows its own page. */

const smiles = {
  programName: "Smiles",
  country: "BR",
  currency: "BRL",
  unit: "miles",
  method: "spend",
  // Smiles rules 7.8(e): taxes, airport fees and fees "of any other nature"
  // do not earn; miles come from the fare only.
  noCarrier: true,
  cap: 60000,
  fareTypeLabel: "Route",
  defaultFareType: "sa",
  fareTypes: [
    { id: "sa", name: "Within South America, including Brazil (fare in R$)", currency: "BRL" },
    { id: "intl", name: "To or from outside South America (fare in US$)", currency: "USD" }
  ],
  statuses: [
    { id: "smiles", name: "Smiles", rates: { sa: 1, intl: 5 } },
    { id: "prata", name: "Prata", rates: { sa: 2, intl: 8 } },
    { id: "ouro", name: "Ouro", rates: { sa: 3, intl: 10 } },
    { id: "diamante", name: "Diamante", rates: { sa: 5, intl: 11 } },
    { id: "magno", name: "Magno", rates: { sa: 6, intl: 12 } }
  ],
  // Brazilian co-branded card: Smiles miles per US dollar equivalent of
  // card spend (billed in reais), from https://www.smiles.com.br/cartao-de-credito
  // Clube Smiles or Diamante members earn 5.5. Smiles publishes no extra
  // for GOL purchases.
  cardHint: "Card miles are earned on the US dollar equivalent of the amount charged, taxes included. Enter the charge in US dollars. Clube Smiles and Diamante members earn 5.5 miles per US dollar instead of 3.",
  cards: [
    { id: "smiles-infinite", name: "GOL Smiles Visa Infinite", rate: 3, currency: "USD", bank: "Banco do Brasil, Bradesco or Santander (Brazil)" }
  ],
  note: "Smiles earns on the GOL fare by category, for tickets bought from 16 June 2026: 1, 2, 3, 5, or 6 miles per real within South America, including Brazil, and 5, 8, 10, 11, or 12 miles per US dollar on other routes, for Smiles, Prata, Ouro, Diamante, and Magno. Earning is capped at 60,000 miles. Favorite Route bonuses are not included, and codeshare flights booked through another airline do not earn. The GOL Smiles Visa Infinite card earns 3 miles per US dollar equivalent charged, or 5.5 for Clube Smiles or Diamante members."
};

const aadvantage = {
  programName: "AAdvantage",
  // GOL is not in an alliance, but AAdvantage is American's program
  // (oneworld): the status shows its oneworld tier.
  sharedAlliance: "oneworld",
  currency: "USD",
  unit: "miles",
  method: "distance",
  zones: null,
  noCarrier: false,
  cap: null,
  fareTypeLabel: "GOL booking class",
  fareTypeHint: "Other booking classes earn no miles.",
  defaultFareType: "y",
  fareTypes: [
    { id: "cl", name: "Premium Economy C, L (150%)", rate: 1.5 },
    { id: "fd", name: "Premium Economy F, D (110%)", rate: 1.1 },
    { id: "y", name: "Economy Y, T, J, W, P (100%)", rate: 1 },
    { id: "e", name: "Economy E, A, U (75%)", rate: 0.75 },
    { id: "n", name: "Economy N, B (50%)", rate: 0.5 }
  ],
  // American's GOL page mentions a status bonus without the percentages.
  statusHint: "American's GOL page mentions a status bonus but gives no figures, so every level earns the same here.",
  statuses: [
    { id: "member", name: "AAdvantage Member", multiplier: 1 },
    { id: "gold", name: "AAdvantage Gold", multiplier: 1 },
    { id: "platinum", name: "AAdvantage Platinum", multiplier: 1 },
    { id: "platpro", name: "AAdvantage Platinum Pro", multiplier: 1 },
    { id: "exp", name: "AAdvantage Executive Platinum", multiplier: 1 }
  ],
  cards: null,
  cardHint: null,
  note: "AAdvantage earns on GOL flights by distance and booking class: C and L 150% (100% base plus a 50% cabin bonus), F and D 110% (100% plus a 10% cabin bonus), Y, T, J, W and P 100%, E, A and U 75%, and N and B 50%. Other booking classes earn nothing. All eligible fares also earn Loyalty Points. American's GOL page mentions a status bonus without the percentages, so none is counted. A GOL flight sold with an American flight number earns at American's own rates."
};

const flyingBlue = {
  programName: "Flying Blue",
  // GOL is not in an alliance, but Flying Blue is the Air France and KLM
  // program (SkyTeam).
  sharedAlliance: "SkyTeam",
  currency: "EUR",
  unit: "miles",
  method: "distance",
  zones: null,
  noCarrier: false,
  cap: null,
  // Flying Blue: "A minimum mileage of 500 miles applies on GOL flights."
  minDistance: 500,
  distanceHint: "This program awards points by distance, not by price. Enter airport codes or cities to fill this in, or type the miles yourself. A flight under 500 miles counts as 500.",
  fareTypeLabel: "GOL booking class",
  fareTypeHint: "Only flights sold and flown by GOL (G3) earn. Other booking classes and award tickets earn no miles.",
  defaultFareType: "y",
  fareTypes: [
    { id: "cd", name: "Premium Economy C, D (125%)", rate: 1.25 },
    { id: "fl", name: "Premium Economy F, L (100%)", rate: 1 },
    { id: "y", name: "Economy Y, T, J, W, P (75%)", rate: 0.75 },
    { id: "a", name: "Economy A, E, U (50%)", rate: 0.5 },
    { id: "n", name: "Economy N, B (20%)", rate: 0.2 }
  ],
  // Flying Blue: no XP and no Elite bonus miles on GOL flights.
  statusHint: "GOL flights earn no XP and no Elite bonus miles, so every level earns the same.",
  statuses: [
    { id: "explorer", name: "Explorer", multiplier: 1 },
    { id: "silver", name: "Silver", multiplier: 1 },
    { id: "gold", name: "Gold", multiplier: 1 },
    { id: "platinum", name: "Platinum", multiplier: 1 },
    { id: "ultimate", name: "Ultimate", multiplier: 1 }
  ],
  cards: null,
  cardHint: null,
  note: "Flying Blue earns on flights sold and flown by GOL (G3) by distance and booking class: C and D 125%, F and L 100%, Y, T, J, W and P 75%, A, E and U 50%, and N and B 20%. Other booking classes and award tickets earn nothing. A flight under 500 miles counts as 500, so 274 miles in N earns 500 x 20% = 100 Miles. GOL flights earn no XP and no Elite bonus miles."
};

const rules = Object.assign({}, smiles, {
  name: "GOL",
  airlines: [
    { id: "smiles", name: "GOL", menuLabel: "GOL", country: "BR", program: smiles },
    { id: "aadvantage", name: "GOL", menuHidden: true, country: "BR", program: aadvantage },
    { id: "flyingblue", name: "GOL", menuHidden: true, country: "BR", program: flyingBlue }
  ],
  // One menu entry; the form asks which program the flight is credited to.
  creditChoice: {
    label: "Which program do you credit this flight to?",
    hint: "GOL flights earn in GOL's own Smiles program, or in American AAdvantage or Flying Blue. Each flight earns in one program only."
  },
  // The group name lets a search for any of the three programs find it.
  programName: "Smiles, AAdvantage or Flying Blue"
});

module.exports = {
  id: "gol",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-12",
  airlines: {
    smiles: { code: "G3", color: "#FF7020", source: "https://www.smiles.com.br/gol-linhas-aereas-inteligentes" },
    aadvantage: { code: "G3", color: "#FF7020", source: "https://www.aa.com/web/i18n/travel-info/partner-airlines/gol-airlines.html" },
    flyingblue: { code: "G3", color: "#FF7020", source: "https://www.flyingblue.com/en/earn/partners/airline-gol" }
  },
  // Published examples. The browser tests check each one.
  examples: [
    // GOL Smiles.
    { name: "GOL Diamante within South America", airline: "smiles", input: { status: "diamante", fare: "sa", fields: { airfare: 800 } }, expect: 4000 },
    { name: "GOL Magno cap", airline: "smiles", input: { status: "magno", fare: "intl", fields: { airfare: 6000 } }, expect: 60000 },
    // GRU-MIA is about 4,085 miles.
    { name: "GOL on AAdvantage, Economy Y", airline: "aadvantage", input: { status: "member", fare: "y", fields: { distance: 4085 } }, expect: 4085 },
    { name: "GOL on AAdvantage, Premium Economy C, no status bonus", airline: "aadvantage", input: { status: "exp", fare: "cl", fields: { distance: 1000 } }, expect: 1500 },
    { name: "GOL on Flying Blue, Economy Y", airline: "flyingblue", input: { status: "explorer", fare: "y", fields: { distance: 1000 } }, expect: 750 },
    // Flying Blue's own example: 274 miles in N earns 500 x 20% = 100.
    { name: "GOL on Flying Blue, 500-mile minimum", airline: "flyingblue", input: { status: "gold", fare: "n", fields: { distance: 274 } }, expect: 100 }
  ],
  rules
};
