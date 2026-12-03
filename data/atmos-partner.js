/* Alaska Atmos Rewards earning on a small partner airline, from Alaska's
   2027 partner earning page (alaskaair.com/atmosrewards/content/earn-points/
   flights/2027) and each airline's Atmos partner page. Alaska says its
   global partners now have "universal earn rates", so no airline has its
   own chart:
   - From 1 January 2027 members choose how they earn, and the choice
     applies to partner flights: 1 point per mile flown, 500 points per
     segment, or the price paid.
   - On price paid, a flight bought from Alaska or Hawaiian earns 5 points
     per dollar, excluding taxes. One bought elsewhere earns a share of the
     distance by cabin; these airlines fly Economy only, at 50% (Economy)
     or 25% (Discount Economy).
   - Status bonuses are figured on base points only (Alaska's terms).
   Used by data/programs/atmospartners.js and bahamasair.js. Not a program
   file itself. */
module.exports = function atmosPartner(airline, opts) {
  opts = opts || {};
  const bookedElsewhere = !opts.aliasOnly;
  const earnMethods = [
    { id: "distance", name: "Miles flown: 1 point per mile", noFareType: true },
    { id: "price", name: "Price paid, booked on alaskaair.com or Hawaiian: 5 points per dollar", rate: 5, noFareType: true }
  ];
  if (bookedElsewhere) {
    earnMethods.push({ id: "partner", method: "distance", name: "Price paid, booked with " + airline + " or elsewhere: share of the distance by cabin" });
  }
  earnMethods.push({ id: "segments", name: "Segments flown: 500 points per segment", perSegment: 500 });
  const priceText = bookedElsewhere
    ? "On price paid, a flight bought from Alaska or Hawaiian earns 5 points per dollar of the fare and carrier-imposed surcharges, excluding taxes; one bought elsewhere earns 50% of the distance in Economy or 25% in Discount Economy."
    : "On price paid, it earns 5 points per dollar of the fare and carrier-imposed surcharges, excluding taxes.";
  return {
    programName: "Atmos Rewards",
    // The airline is not in an alliance, but Atmos Rewards is Alaska's
    // program (oneworld): Atmos status shows its oneworld tier, and the
    // Alliance line says the status counts on oneworld airlines only.
    sharedAlliance: "oneworld",
    unit: "points",
    method: "distance",
    zones: null,
    currency: "USD",
    earnLabel: "How do you earn Atmos points?",
    earnHint: "From 1 January 2027, Atmos members choose one way to earn, and it also applies to " + airline + " flights.",
    earnMethods,
    defaultFareType: "economy",
    fareTypeLabel: "Cabin",
    fareTypeHint: "Alaska does not say which " + airline + " fares count as Discount Economy.",
    fareTypes: [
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
    note: "From 1 January 2027, Atmos Rewards members choose how they earn, and the choice applies to " + airline + " flights: 1 point per mile flown, 500 points per segment, or the price paid. " +
      (opts.bookingNote ? opts.bookingNote + " " : "") + priceText +
      " Silver, Gold, Platinum and Titanium add 25%, 50%, 100% and 150% of the base points. Alaska uses the same universal rates for all its global partners."
  };
};
