/* The airport nearest each airline's headquarters, among the airports it
   serves. The airport boxes use it as the "From" example ("From (ORD or
   city)"), with PHL as the "To" example. Keys match AIRLINE_CODES: a
   program id, or "program:airline" for group programs. Where the head
   office is not at a main airport, the airline's largest hub is used
   instead: Lufthansa FRA, SWISS ZRH, Virgin Atlantic LHR, JetBlue JFK,
   Icelandair KEF (BWI for Rapid Rewards, where the airport boxes ask
   for the Southwest flight), Korean Air ICN. Southwest uses DAL, its home airport. */
module.exports = {
  // North America
  alaska: "SEA", allegiant: "LAS", "american:aa": "DFW", breeze: "SLC",
  delta: "ATL", frontier: "DEN", hawaiian: "HNL", jetblue: "JFK",
  southwest: "DAL", united: "ORD",
  aircanada: "YUL", porter: "YTZ", transat: "YUL", westjet: "YYC",
  aeromexico: "MEX", viva: "MTY", volaris: "MEX",
  // Central and South America
  copa: "PTY", lifemiles: "BOG", latam: "SCL", "american:ja": "SCL", skyairline: "SCL", "gol:smiles": "CGH", "gol:aadvantage": "CGH", "gol:flyingblue": "CGH", azul: "VCP", aerolineas: "AEP",
  // Europe
  ram: "CMN", omanair: "MCT", rj: "AMM",
  "condor:trueblue": "FRA", "condor:atmos": "FRA",
  "aegean:a3": "ATH", "aegean:oa": "ATH", airbaltic: "RIX", aireuropa: "PMI", finnair: "HEL", "icelandair:saga": "KEF", "icelandair:trueblue": "KEF", "icelandair:atmos": "KEF", "icelandair:rapidrewards": "BWI",
  "norwegian:dy": "OSL", "norwegian:wf": "BOO", sas: "ARN", tap: "LIS", turkish: "IST", pegasus: "SAW", sunexpress: "AYT", egyptair: "CAI", ethiopian: "ADD", kenya: "NBO", saudia: "JED", mea: "BEY", loganair: "GLA", kmmalta: "MLA", virgin: "LHR",
  "flyingblue:af": "CDG", "flyingblue:kl": "AMS", "flyingblue:transavia": "AMS",
  "iag:ba": "LHR", "iag:ei": "DUB", "iag:ib": "MAD", "iag:i2": "MAD", "iag:level": "BCN", "iag:vy": "BCN",
  "milesandmore:lh": "FRA", "milesandmore:ew": "CGN", "milesandmore:de": "FRA",
  "milesandmore:os": "VIE", "milesandmore:lx": "ZRH", "milesandmore:sn": "BRU",
  "milesandmore:wk": "ZRH", "milesandmore:en": "VRN", "milesandmore:az": "FCO",
  "milesandmore:lg": "LUX", "milesandmore:lo": "WAW", "milesandmore:ou": "ZAG",
  // Middle East
  gulfair: "BAH", riyadhair: "RUH", elal: "TLV", saa: "JNB", emirates: "DXB", flydubai: "DXB", etihad: "AUH", qatar: "DOH",
  // Asia
  "airindia:ai": "DEL", "airindia:ix": "DEL", indigo: "DEL", ana: "HND", cathay: "HKG", "chinaairlines:ci": "TPE", "chinaairlines:ae": "RMQ",
  juneyao: "SHA", "chinaeastern:mu": "SHA", "chinaeastern:fm": "SHA", chinasouthern: "CAN", enrich: "KUL", "eva:br": "TPE", "eva:b7": "TSA",
  hainan: "HAK", hkexpress: "HKG", hongkongairlines: "HKG", jal: "HND",
  jetstarjapan: "NRT", solaseed: "KMI", starflyer: "KKJ", airdo: "CTS", korean: "ICN", krisflyer: "SIN", royalbrunei: "BWN", "phoenix:ca": "PEK", "phoenix:zh": "SZX", vietnam: "HAN", vietjet: "HAN", jejuair: "ICN", airpremia: "ICN", airbusan: "PUS", jinair: "ICN", garuda: "CGK", bangkokair: "BKK", "flyingblue:sb": "NOU", "flyingblue:tarom": "OTP", spicejet: "DEL", tigerairtw: "TPE", "phoenix:nx": "MFM", pal: "MNL", "cebupacific:ceb": "MNL", "cebupacific:cebgo": "MNL", srilankan: "CMB", airtahitinui: "PPT",
  scoot: "SIN", starlux: "TPE", thai: "BKK", xiamen: "XMN",
  // Oceania
  airnz: "AKL", "american:fj": "NAN", jetstar: "MEL", qantas: "SYD", virginaustralia: "BNE",
  // Atmos Rewards partners and Bahamasair
  "atmospartners:aleutian": "ANC", "atmospartners:capeair": "HYA", "atmospartners:kenmore": "KEH", "atmospartners:southern": "DFW", "atmospartners:contour": "BNA", "atmospartners:mokulele": "OGG", "atmospartners:airtahiti": "PPT", "atmospartners:airrarotonga": "RAR", "bahamasair:flyer": "NAS", "bahamasair:atmos": "NAS"
};
