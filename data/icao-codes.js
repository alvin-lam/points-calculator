/* Each airline's three-letter ICAO designator, so the airline menu search
   finds it by "UAL" or "DLH" as well as by its IATA code. Keys match
   AIRLINE_CODES: a program id, or "program:airline" for group programs.
   An airline with several operating companies lists each, separated by
   "/" (LATAM: LAN for LA, TAM for JJ, and so on). Checked in November
   2026 against each airline's Wikipedia infobox and Wikidata (P230).
   Hawaiian flies under Alaska's ASA since its HAL code was retired in
   October 2025 ("HAL" stays a search alias in hawaiian.js); Norwegian
   retired NAX in 2021 for NOZ. */
module.exports = {
  // North America
  alaska: "ASA", allegiant: "AAY", "american:aa": "AAL", breeze: "MXY",
  delta: "DAL", frontier: "FFT", hawaiian: "ASA", jetblue: "JBU",
  southwest: "SWA", united: "UAL",
  aircanada: "ACA", porter: "POE", transat: "TSC", westjet: "WJA",
  aeromexico: "AMX", viva: "VIV", volaris: "VOI",
  // Latin America
  aerolineas: "ARG", azul: "AZU", copa: "CMP", "gol:smiles": "GLO", "gol:aadvantage": "GLO", "gol:flyingblue": "GLO",
  "american:ja": "JAT", lifemiles: "AVA/GLG/LRC/TAI/GUG", skyairline: "SKU",
  latam: "LAN/TAM/LPE/ARE/LNE/LAP",
  // Europe
  "aegean:a3": "AEE", "aegean:oa": "OAL", airbaltic: "BTI", aireuropa: "AEA", finnair: "FIN",
  "icelandair:saga": "ICE", "icelandair:trueblue": "ICE", "icelandair:atmos": "ICE", "icelandair:rapidrewards": "ICE", kmmalta: "KMM", loganair: "LOG", sas: "SAS",
  tap: "TAP", virgin: "VIR", pegasus: "PGT", sunexpress: "SXS",
  turkish: "THY",
  "condor:trueblue": "CFG", "condor:atmos": "CFG",
  "flyingblue:af": "AFR", "flyingblue:kl": "KLM", "flyingblue:transavia": "TRA/TVF",
  "flyingblue:tarom": "ROT", "flyingblue:sb": "ACI",
  "iag:ba": "BAW", "iag:ib": "IBE", "iag:i2": "IBS", "iag:ei": "EIN", "iag:vy": "VLG", "iag:level": "LVL",
  "milesandmore:lh": "DLH", "milesandmore:ew": "EWG", "milesandmore:de": "OCN",
  "milesandmore:os": "AUA", "milesandmore:lx": "SWR", "milesandmore:sn": "BEL",
  "milesandmore:wk": "EDW", "milesandmore:en": "DLA", "milesandmore:az": "ITY",
  "milesandmore:lg": "LGL", "milesandmore:lo": "LOT", "milesandmore:ou": "CTN",
  "norwegian:dy": "NOZ", "norwegian:wf": "WIF",
  // Middle East and Africa
  gulfair: "GFA", riyadhair: "RXI", elal: "ELY", emirates: "UAE", flydubai: "FDB", etihad: "ETD", qatar: "QTR", omanair: "OMA",
  rj: "RJA", mea: "MEA", saudia: "SVA", egyptair: "MSR", ethiopian: "ETH",
  kenya: "KQA", ram: "RAM", saa: "SAA",
  // Asia and the Pacific
  solaseed: "SNJ", starflyer: "SFJ", airdo: "ADO", ana: "ANA", jal: "JAL", jetstarjapan: "JJP", korean: "KAL", airbusan: "ABL",
  jinair: "JNA", jejuair: "JJA", airpremia: "APZ",
  "phoenix:ca": "CCA", "phoenix:zh": "CSZ", "phoenix:nx": "AMU",
  juneyao: "DKH", "chinaeastern:mu": "CES", "chinaeastern:fm": "CSH", chinasouthern: "CSN", hainan: "CHH", xiamen: "CXA",
  cathay: "CPA", hkexpress: "HKE", hongkongairlines: "CRK",
  "chinaairlines:ci": "CAL", "chinaairlines:ae": "MDA", "eva:br": "EVA", "eva:b7": "UIA",
  starlux: "SJX", tigerairtw: "TTW",
  royalbrunei: "RBA", krisflyer: "SIA", scoot: "TGW", enrich: "MAS", thai: "THA", bangkokair: "BKP",
  vietnam: "HVN", vietjet: "VJC", pal: "PAL",
  "cebupacific:ceb": "CEB", "cebupacific:cebgo": "SRQ", garuda: "GIA",
  "airindia:ai": "AIC", "airindia:ix": "AXB", indigo: "IGO", spicejet: "SEJ", srilankan: "ALK",
  qantas: "QFA", jetstar: "JST", virginaustralia: "VOZ", airnz: "ANZ",
  airtahitinui: "THT", "american:fj": "FJI",
  // Atmos Rewards partners and Bahamasair
  "atmospartners:aleutian": "SRY", "atmospartners:capeair": "KAP", "atmospartners:kenmore": "KEN", "atmospartners:southern": "FDY", "atmospartners:contour": "VTE", "atmospartners:mokulele": "MHO", "atmospartners:airtahiti": "VTA", "atmospartners:airrarotonga": "RAR", "bahamasair:flyer": "BHS", "bahamasair:atmos": "BHS"
};
