# Program data

Each loyalty program lives in its own file in `programs/`. The browser never reads these files directly. `node tools/build.js` combines them into `docs/js/programs.js` and rebuilds the program pages.

## Changing a program

1. Edit `programs/<program>.js`.
2. Update `reviewed` to the month you checked the rules, for example `"2026-12"`.
3. Run `node tools/build.js`.

## Adding a program

Copy a similar program's file, rename it, and set `id` to the new file name. The build stops with a clear message if anything required is missing.

## What a program file holds

- `id`: the program's key. It must match the file name.
- `reviewed`: the month the rules were last checked, as `YYYY-MM`. The result shows it as "Rules last reviewed November 2026."
- `code`, `color`, `source`: the two-letter airline code, the brand color, and the page the rules come from. Group programs (Flying Blue, Miles & More, IAG and others) list these per airline under `airlines`. An airline without its own value uses the program's.
- `examples` (optional): published earning examples, kept as a record of how the rules were checked.
- `rules`: the earning rules the calculator uses. The fields are described below.

Other files:

- `alliances.js`: the alliance of each program or airline, and the alliance tier for each status.
- `countries.js`: the country groups in the airline menu.
- `hq-airports.js`: each airline's home airport. The build checks that each one is in the airport list.
- `icao-codes.js`: each airline's three-letter ICAO code, which the airline search matches. The build checks that every airline has one.
- `atmos-partner.js`: Alaska's universal Atmos Rewards rules for small partner airlines, shared by `programs/atmospartners.js` and `programs/bahamasair.js`. It is not a program file.
- `callsigns.js`: each airline's radio callsign ("SPEEDBIRD"), which the airline search matches. The build checks that every airline has one.

## Rule fields

Earning rules for each loyalty program.

method:
  "spend"    -> points = airfare x rate (rate comes from the status, or from
                fare type x status multiplier when fareTypes is present)
  "distance" -> points = miles flown x status multiplier
  "tiered"   -> custom per-dollar tiers (Allegiant)
  "zone"     -> fixed points per fare and route band (Qantas)
earnMethods (optional): ways a member can choose to earn (Atmos Rewards):
  "distance", "price" (rate per dollar), or "segments" (perSegment).
  The status multiplier applies to each.
  A choice can name its method separately from its id (method), so two
  choices can share one; method "cardOnly" marks a flight that earns
  nothing, with the result showing flightLabel.
distanceBands (optional): fixed points by distance band instead of a share
  of the distance, as [{ upTo, points, name }], the last with no upTo
  (Rapid Rewards on an Icelandair booking: 500, 1,000 or 1,500 points).
statusHint, fareTypeHint (optional): a line under the level menu or the
  fare menu (GOL on Flying Blue: no Elite bonus; other booking classes
  earn nothing).
distanceLabel, distanceHint, distanceRow (optional): replace the distance
  box's label and hint and the result's "Distance flown" row, when the
  distance is not the operating airline's flight (the Southwest flight).

cards (optional): co-branded credit cards and the extra points each earns
per dollar charged to it for the ticket, taxes included. Cards marked
kind: "debit" are listed under Debit cards. A card with its
own currency (e.g. a US card on a Canadian program) asks for the amount
charged in that currency.

airlines (optional): the operating airlines a program covers. Each one is
its own entry in the program menu, shown as "Airline | programName" under
the airline's own country. An airline's eliteRate replaces the rate of statuses marked
elite, and its note is added to the program note. An airline's program
object, when present, replaces program fields such as currency,
statuses, cards, and note (IAG).
An airline's menuGroup (optional) lists it under a sub-heading after its
country's main list, such as "Commuter & Regional" under United States
for the six small Atmos partners.

aliases (optional): other names the airline menu search matches, such
as "SIA" for Singapore Airlines. A grouped airline can have its own.
Names of three or more words already match their initials ("MEA").

baseFareOnly (optional): the program earns on the base fare only, not on
carrier-imposed fees (Southwest, Allegiant). Others earn on both.

Distance options (method "distance"):

- minDistance (optional): a flight shorter than this counts as this
  distance before the class share (Thai, Copa, Ethiopian, Cedar Miles, GOL on Flying Blue).
  A route type can set its own (TAROM: 500 domestic, 750 international).
- status.bonus (optional): a status bonus figured as a share of the
  distance and added to the class miles (ShebaMiles, Cedar Miles), in
  place of a multiplier on the earned miles.
- bonusOnFlown (optional): the status bonus uses the actual distance
  flown, not the minimum distance (Cedar Miles: Beirut to Cairo, 351
  miles, earns 500 x the class share plus the bonus on 351).
- roundParts (optional): the base and the bonus are rounded separately
  (ShebaMiles).
- zone.group (optional): a heading the route menu groups the route under
  (Juneyao Air: the departure city). Routes show in the order listed.
- bonusBaseIndex (optional, method "zone"): the status bonus is figured
  on this fare's miles for the route, whatever the fare chosen (0 is the
  first column). No program uses it at the moment.
- fareType.earn (optional): one share per route type, in the order of
  the zones (Saudia: domestic, then international).
