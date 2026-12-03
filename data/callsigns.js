/* Each airline's radio callsign, so the airline menu search finds it by
   "SPEEDBIRD" (British Airways) or "CEDAR JET" (Middle East Airlines).
   Keys match icao-codes.js. An airline with several operating companies
   lists each callsign, separated by "/" (LATAM, Transavia). From each
   airline's Wikipedia infobox, November 2026. Hawaiian flies under
   Alaska's ALASKA since October 2025; Norwegian (DY) is NORDIC. */
module.exports = {
  // North America
  alaska: "ALASKA", allegiant: "ALLEGIANT", "american:aa": "AMERICAN", breeze: "MOXY",
  delta: "DELTA", frontier: "FRONTIER FLIGHT", hawaiian: "ALASKA", jetblue: "JETBLUE",
  southwest: "SOUTHWEST", united: "UNITED",
  aircanada: "AIR CANADA", porter: "PORTER AIR", transat: "AIR TRANSAT", westjet: "WESTJET",
  aeromexico: "AEROMEXICO", viva: "VIVA", volaris: "VOLARIS",
  // Latin America
  aerolineas: "ARGENTINA", azul: "AZUL", copa: "COPA", "gol:smiles": "GOL", "gol:aadvantage": "GOL", "gol:flyingblue": "GOL",
  "american:ja": "ROCKSMART", lifemiles: "AVIANCA", skyairline: "AEROSKY",
  latam: "LAN CHILE/TAM/LAN PERU/LAN COLOMBIA/LAN ECUADOR/PARAGUAYA",
  // Europe
  "aegean:a3": "AEGEAN", "aegean:oa": "OLYMPIC", airbaltic: "AIR BALTIC", aireuropa: "EUROPA", finnair: "FINNAIR",
  "icelandair:saga": "ICEAIR", "icelandair:trueblue": "ICEAIR", "icelandair:atmos": "ICEAIR", "icelandair:rapidrewards": "ICEAIR", kmmalta: "SKY KNIGHT", loganair: "LOGAN", sas: "SCANDINAVIAN",
  tap: "AIR PORTUGAL", virgin: "VIRGIN", pegasus: "SUNTURK", sunexpress: "SUNEXPRESS",
  turkish: "TURKISH",
  "condor:trueblue": "CONDOR", "condor:atmos": "CONDOR",
  "flyingblue:af": "AIRFRANS", "flyingblue:kl": "KLM", "flyingblue:transavia": "TRANSAVIA/FRANCE SOLEIL",
  "flyingblue:tarom": "TAROM", "flyingblue:sb": "AIRCALIN",
  "iag:ba": "SPEEDBIRD", "iag:ib": "IBERIA", "iag:i2": "IBEREXPRES", "iag:ei": "SHAMROCK", "iag:vy": "VUELING", "iag:level": "DALI",
  "milesandmore:lh": "LUFTHANSA", "milesandmore:ew": "EUROWINGS", "milesandmore:de": "OCEAN",
  "milesandmore:os": "AUSTRIAN", "milesandmore:lx": "SWISS", "milesandmore:sn": "BEE-LINE",
  "milesandmore:wk": "EDELWEISS", "milesandmore:en": "DOLOMITI", "milesandmore:az": "ITARROW",
  "milesandmore:lg": "LUXAIR", "milesandmore:lo": "LOT", "milesandmore:ou": "CROATIA",
  "norwegian:dy": "NORDIC", "norwegian:wf": "WIDEROE",
  // Middle East and Africa
  gulfair: "GULF AIR", riyadhair: "RIYADH AIR", elal: "ELAL", emirates: "EMIRATES", flydubai: "SKY DUBAI", etihad: "ETIHAD", qatar: "QATARI", omanair: "OMAN AIR",
  rj: "JORDANIAN", mea: "CEDAR JET", saudia: "SAUDIA", egyptair: "EGYPTAIR", ethiopian: "ETHIOPIAN",
  kenya: "KENYA", ram: "ROYAL AIR MAROC", saa: "SPRINGBOK",
  // Asia and the Pacific
  solaseed: "NEWSKY", starflyer: "STARFLYER", airdo: "AIR DO", ana: "ALL NIPPON", jal: "JAPAN AIR", jetstarjapan: "ORANGE LINER", korean: "KOREAN AIR", airbusan: "AIR BUSAN",
  jinair: "JIN AIR", jejuair: "JEJU AIR", airpremia: "AIR PREMIA",
  "phoenix:ca": "AIR CHINA", "phoenix:zh": "SHENZHEN AIR", "phoenix:nx": "AIR MACAU",
  juneyao: "AIR JUNEYAO", "chinaeastern:mu": "CHINA EASTERN", "chinaeastern:fm": "SHANGHAI AIR", chinasouthern: "CHINA SOUTHERN", hainan: "HAINAN", xiamen: "XIAMEN AIR",
  cathay: "CATHAY", hkexpress: "HONGKONG SHUTTLE", hongkongairlines: "BAUHINIA",
  "chinaairlines:ci": "DYNASTY", "chinaairlines:ae": "MANDARIN", "eva:br": "EVA", "eva:b7": "GLORY",
  starlux: "STARWALKER", tigerairtw: "SMART CAT",
  royalbrunei: "BRUNEI", krisflyer: "SINGAPORE", scoot: "SCOOTER", enrich: "MALAYSIAN", thai: "THAI", bangkokair: "BANGKOK AIR",
  vietnam: "VIET NAM AIRLINES", vietjet: "VIETJET", pal: "PHILIPPINE",
  "cebupacific:ceb": "CEBU", "cebupacific:cebgo": "BLUE JAY", garuda: "INDONESIA",
  "airindia:ai": "AIRINDIA", "airindia:ix": "EXPRESS INDIA", indigo: "IFLY", spicejet: "SPICEJET", srilankan: "SRILANKAN",
  qantas: "QANTAS", jetstar: "JETSTAR", virginaustralia: "VELOCITY", airnz: "NEW ZEALAND",
  airtahitinui: "TAHITI AIRLINES", "american:fj": "FIJI",
  // Atmos Rewards partners and Bahamasair
  "atmospartners:aleutian": "STINGRAY", "atmospartners:capeair": "CAIR", "atmospartners:kenmore": "KENMORE", "atmospartners:southern": "FRIENDLY", "atmospartners:contour": "VOLUNTEER", "atmospartners:mokulele": "MAHALO", "atmospartners:airtahiti": "AIR TAHITI", "atmospartners:airrarotonga": "RAROTONGA", "bahamasair:flyer": "BAHAMAS", "bahamasair:atmos": "BAHAMAS"
};
