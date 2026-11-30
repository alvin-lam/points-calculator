/* Juneyao Air (HO): Juneyao Air Club points on flights operated by
   Juneyao Air, from the Juneyao Air Members' Guide (English, April 2025;
   mediaws.juneyaoair.com/upload/clause/JuneyaoAirMembersGuide-EN.pdf),
   standards in force from 15 August 2024:
   - Routes within mainland China earn a share of the actual air fare, as
     points (1 point is worth 1 yuan): J, C, D, A, R and Y 10%, B 8%, M and
     U 6%, H, Q and V 3%, W, S and T 2%. Z, K and L are not on the table.
   - International and regional routes earn a fixed number of points per
     flight by route and booking class, from the guide's table. European
     and Oceania routes also vary by fare family (Light, Classic, Flex).
     Classes marked "-" (and S, T, Z, K, L on most routes) earn nothing.
     The Zhengzhou - Helsinki row lists J to S only; the Shanghai -
     Helsinki and Melbourne or Sydney rows list J to K.
   - Premier members earn extra bonus points: Silver 10%, Gold 15% and
     Platinum 20%.
   Free and infant tickets, and award tickets, do not earn. */
const rules = {
  name: "Juneyao Air | Juneyao Air Club",
  programName: "Juneyao Air Club",
  country: "CN",
  currency: "CNY",
  unit: "points",
  method: "spend",
  earnLabel: "Where are you flying?",
  earnHint: "Juneyao Air earns a share of the fare within mainland China, and a fixed number of points per route elsewhere.",
  earnMethods: [
    { id: "spend", name: "Within mainland China: a share of the fare" },
    { id: "zone", name: "International or regional route: fixed points by route" }
  ],
  // The fare share shows as a percentage ("10% of the fare").
  rateAsPercent: true,
  // "Actual air fare": the fuel surcharge does not earn.
  baseFareOnly: true,
  carrierLabel: "Fuel Surcharge",
  carrierHint: "Juneyao Air's fuel surcharge. Points are earned on the actual air fare only.",
  zoneLabel: "Route",
  zoneHint: "International and regional routes earn a fixed number of points per flight, by booking class.",
  defaultZone: "shanghai-bangkok",
  defaultFareType: "y",
  fareTypeLabel: "Booking Class",
  // rate: the share of the fare within mainland China. The routes' points
  // follow this order.
  fareTypes: [
    { id: "j", name: "Business (J)", rate: 0.1 },
    { id: "c", name: "Business (C)", rate: 0.1 },
    { id: "d", name: "Business (D)", rate: 0.1 },
    { id: "a", name: "Business (A)", rate: 0.1 },
    { id: "r", name: "Business (R)", rate: 0.1 },
    { id: "y", name: "Economy (Y)", rate: 0.1 },
    { id: "b", name: "Economy (B)", rate: 0.08 },
    { id: "m", name: "Economy (M)", rate: 0.06 },
    { id: "u", name: "Economy (U)", rate: 0.06 },
    { id: "h", name: "Economy (H)", rate: 0.03 },
    { id: "q", name: "Economy (Q)", rate: 0.03 },
    { id: "v", name: "Economy (V)", rate: 0.03 },
    { id: "w", name: "Economy (W)", rate: 0.02 },
    { id: "s", name: "Economy (S)", rate: 0.02 },
    { id: "t", name: "Economy (T)", rate: 0.02 },
    { id: "z", name: "Economy (Z)", rate: 0 },
    { id: "k", name: "Economy (K)", rate: 0 },
    { id: "l", name: "Economy (L)", rate: 0 }
  ],
  // Routes are grouped by departure city, then listed by name, both A to Z.
  // A row the guide gives for several origins ("Shanghai/Nanjing=Bangkok")
  // is listed under each origin.
  zones: [
    { group: "Beijing", id: "beijing-jeju", name: "Beijing - Jeju", points: [150, 100, 77, 60, 48, 116, 72, 55, 49, 44, 36, 31, 26, null, null, null, null, null] },
    { group: "Beijing", id: "beijing-nagoya", name: "Beijing - Nagoya", points: [318, 233, 171, 98, 72, 240, 190, 144, 125, 105, 84, 64, 47, null, null, null, null, null] },
    { group: "Beijing", id: "beijing-osaka", name: "Beijing - Osaka", points: [253, 183, 135, 86, 62, 194, 135, 83, 68, 54, 42, 33, 29, null, null, null, null, null] },
    { group: "Changsha", id: "changsha-osaka", name: "Changsha - Osaka", points: [185, 325, 145, 100, 100, 200, 120, 110, 100, 90, 85, 70, 60, null, null, null, null, null] },
    { group: "Chengdu", id: "chengdu-krabi", name: "Chengdu - Krabi", points: [180, 180, 140, 100, 100, 140, 100, 100, 100, 100, 100, 50, 50, null, null, null, null, null] },
    { group: "Guiyang", id: "guiyang-bangkok", name: "Guiyang - Bangkok", points: [420, 350, 300, 150, 150, 260, 250, 220, 200, 160, 150, 140, 90, null, null, null, null, null] },
    { group: "Haikou", id: "haikou-osaka", name: "Haikou - Osaka", points: [320, 140, 110, 90, 60, 230, 130, 110, 90, 80, 70, 60, 50, 40, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-bangkok", name: "Nanjing - Bangkok", points: [420, 420, 260, 140, 140, 260, 260, 260, 260, 260, 140, 70, 70, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-cebu", name: "Nanjing - Cebu", points: [260, 190, 190, 150, 150, 190, 150, 150, 150, 130, 70, 70, 70, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-hong-kong", name: "Nanjing - Hong Kong", points: [160, 160, 110, 40, 40, 80, 80, 60, 60, 40, 40, 20, 20, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-jeju", name: "Nanjing - Jeju", points: [100, 100, 80, 20, 20, 80, 50, 50, 50, 50, 20, 20, 20, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-kalibo", name: "Nanjing - Kalibo", points: [260, 190, 190, 150, 150, 190, 150, 150, 150, 130, 70, 70, 70, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-mandalay", name: "Nanjing - Mandalay", points: [300, 250, 210, 140, 140, 165, 150, 135, 115, 110, 90, 80, 75, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-nagoya", name: "Nanjing - Nagoya", points: [145, 120, 90, 80, 65, 160, 115, 105, 95, 85, 75, 70, 65, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-okinawa", name: "Nanjing - Okinawa", points: [145, 120, 95, 75, 70, 125, 110, 105, 100, 90, 80, 65, 60, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-osaka", name: "Nanjing - Osaka", points: [435, 250, 201, 117, 80, 258, 225, 198, 154, 138, 121, 104, 88, 63, 35, 21, 9, 3] },
    { group: "Nanjing", id: "nanjing-phuket", name: "Nanjing - Phuket", points: [185, 185, 145, 100, 100, 145, 100, 100, 100, 100, 100, 50, 50, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-sapporo", name: "Nanjing - Sapporo", points: [500, 415, 250, 165, 150, 310, 280, 230, 210, 180, 155, 140, 125, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-seoul", name: "Nanjing - Seoul", points: [112, 97, 85, 72, 60, 95, 78, 71, 64, 56, 49, 41, 36, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-singapore", name: "Nanjing - Singapore", points: [516, 328, 241, 164, 181, 201, 172, 144, 134, 116, 109, 103, 98, 93, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-tokyo", name: "Nanjing - Tokyo", points: [864, 547, 347, 200, 114, 345, 236, 199, 169, 146, 128, 113, 100, null, null, null, null, null] },
    { group: "Nanjing", id: "nanjing-vladivostok", name: "Nanjing - Vladivostok", points: [70, 85, 60, 45, 45, 70, 65, 55, 50, 40, 35, 30, 25, null, null, null, null, null] },
    { group: "Qingdao", id: "qingdao-osaka", name: "Qingdao - Osaka", points: [220, 260, 100, 90, 90, 130, 120, 100, 90, 85, 80, 70, 60, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-asahikawa", name: "Shanghai - Asahikawa", points: [405, 313, 201, 136, 80, 310, 229, 185, 162, 135, 112, 85, 73, 64, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-athens-classic", name: "Shanghai - Athens (Classic)", points: [780, 530, 410, 310, 250, 310, 190, 130, 90, 80, 75, 70, 60, 60, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-athens-flex", name: "Shanghai - Athens (Flex)", points: [850, 650, 510, 390, 330, 350, 230, 180, 130, 110, 100, 90, 85, 80, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-bali", name: "Shanghai - Bali", points: [520, 250, 160, 100, 80, 200, 160, 130, 110, 80, 70, 50, 40, 30, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-bangkok", name: "Shanghai - Bangkok", points: [420, 420, 260, 140, 140, 260, 260, 260, 260, 260, 140, 70, 70, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-brussels-classic", name: "Shanghai - Brussels (Classic)", points: [690, 470, 360, 270, 220, 270, 190, 140, 110, 90, 70, 60, 50, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-brussels-flex", name: "Shanghai - Brussels (Flex)", points: [790, 550, 430, 330, 280, 300, 220, 180, 130, 110, 100, 90, 80, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-cebu", name: "Shanghai - Cebu", points: [260, 190, 190, 150, 150, 190, 150, 150, 150, 130, 70, 70, 70, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-cheongju", name: "Shanghai - Cheongju", points: [90, 90, 55, 20, 20, 55, 45, 45, 45, 45, 20, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-chiang-mai", name: "Shanghai - Chiang Mai", points: [350, 350, 300, 150, 150, 200, 150, 150, 150, 150, 150, 90, 90, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-fukuoka", name: "Shanghai - Fukuoka", points: [230, 230, 140, 55, 55, 140, 110, 110, 110, 110, 55, 55, 55, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-hanoi-or-ho-chi-minh-city", name: "Shanghai - Hanoi or Ho Chi Minh City", points: [350, 90, 80, 70, 50, 150, 110, 90, 80, 60, 50, 40, 30, 20, 10, 5, 5, 5] },
    { group: "Shanghai", id: "shanghai-helsinki-classic", name: "Shanghai - Helsinki (Classic)", points: [710, 560, 440, 330, 310, 410, 350, 200, 150, 130, 120, 110, 100, 90, 85, 80, 70, null] },
    { group: "Shanghai", id: "shanghai-helsinki-flex", name: "Shanghai - Helsinki (Flex)", points: [888, 700, 550, 413, 388, 615, 525, 300, 225, 195, 180, 165, 150, 135, 128, 120, 105, null] },
    { group: "Shanghai", id: "shanghai-helsinki-light", name: "Shanghai - Helsinki (Light)", points: [533, 420, 330, 248, 233, 205, 175, 100, 75, 65, 60, 55, 50, 45, 43, 40, 35, null] },
    { group: "Shanghai", id: "shanghai-hong-kong", name: "Shanghai - Hong Kong", points: [160, 160, 110, 40, 40, 80, 80, 60, 60, 40, 40, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-irkutsk", name: "Shanghai - Irkutsk", points: [360, 290, 290, 240, 240, 290, 240, 240, 240, 120, 120, 120, 120, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-jeju", name: "Shanghai - Jeju", points: [100, 100, 80, 20, 20, 80, 50, 50, 50, 50, 20, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-kalibo", name: "Shanghai - Kalibo", points: [260, 190, 190, 150, 150, 190, 150, 150, 150, 130, 70, 70, 70, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-kaohsiung", name: "Shanghai - Kaohsiung", points: [130, 130, 80, 30, 30, 80, 60, 60, 60, 60, 30, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-krabi", name: "Shanghai - Krabi", points: [180, 180, 140, 100, 100, 140, 100, 100, 100, 100, 100, 50, 50, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-macau", name: "Shanghai - Macau", points: [190, 190, 130, 40, 40, 80, 80, 60, 60, 40, 40, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-manchester-classic", name: "Shanghai - Manchester (Classic)", points: [650, 460, 360, 280, 230, 250, 180, 130, 100, 80, 70, 60, 50, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-manchester-flex", name: "Shanghai - Manchester (Flex)", points: [770, 560, 440, 350, 290, 290, 210, 170, 130, 110, 90, 80, 70, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-mandalay", name: "Shanghai - Mandalay", points: [300, 250, 210, 140, 140, 165, 150, 135, 115, 110, 90, 80, 75, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-melbourne-or-sydney-classic", name: "Shanghai - Melbourne or Sydney (Classic)", points: [1236, 862, 580, 440, 356, 406, 248, 201, 164, 142, 121, 102, 85, 55, 39, 27, 17, null] },
    { group: "Shanghai", id: "shanghai-melbourne-or-sydney-flex", name: "Shanghai - Melbourne or Sydney (Flex)", points: [1639, 1166, 803, 614, 477, 529, 349, 296, 234, 209, 176, 145, 126, 90, 58, 43, 30, null] },
    { group: "Shanghai", id: "shanghai-nagoya", name: "Shanghai - Nagoya", points: [145, 120, 90, 80, 65, 160, 115, 105, 95, 85, 75, 70, 65, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-obihiro", name: "Shanghai - Obihiro", points: [410, 310, 200, 140, 80, 310, 230, 190, 160, 140, 110, 80, 70, 60, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-okinawa", name: "Shanghai - Okinawa", points: [145, 120, 95, 75, 70, 125, 110, 105, 100, 90, 80, 65, 60, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-osaka", name: "Shanghai - Osaka", points: [435, 250, 201, 117, 80, 258, 225, 198, 154, 138, 121, 104, 88, 63, 35, 21, 9, 3] },
    { group: "Shanghai", id: "shanghai-penang", name: "Shanghai - Penang", points: [320, 100, 90, 70, 60, 210, 150, 90, 80, 60, 50, 40, 30, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-phuket", name: "Shanghai - Phuket", points: [185, 185, 145, 100, 100, 145, 100, 100, 100, 100, 100, 50, 50, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-sapporo", name: "Shanghai - Sapporo", points: [500, 415, 250, 165, 150, 310, 280, 230, 210, 180, 155, 140, 125, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-sihanouk", name: "Shanghai - Sihanouk", points: [140, 140, 105, 90, 90, 80, 75, 70, 65, 60, 55, 50, 40, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-singapore", name: "Shanghai - Singapore", points: [516, 328, 241, 164, 181, 201, 172, 144, 134, 116, 109, 103, 98, 93, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-taipei", name: "Shanghai - Taipei", points: [130, 130, 80, 30, 30, 80, 60, 60, 60, 60, 30, 20, 20, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-tokyo", name: "Shanghai - Tokyo", points: [320, 145, 105, 100, 95, 180, 160, 145, 130, 105, 95, 85, 75, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-tottori", name: "Shanghai - Tottori", points: [155, 105, 95, 80, 60, 125, 115, 105, 90, 85, 70, 65, 60, null, null, null, null, null] },
    { group: "Shanghai", id: "shanghai-vladivostok", name: "Shanghai - Vladivostok", points: [70, 85, 60, 45, 45, 70, 65, 55, 50, 40, 35, 30, 25, null, null, null, null, null] },
    { group: "Taiyuan", id: "taiyuan-cheongju", name: "Taiyuan - Cheongju", points: [72, 38, 28, 19, 13, 59, 43, 33, 29, 24, 21, 17, 16, 11, 6, 4, 3, null] },
    { group: "Tianjin", id: "tianjin-bangkok", name: "Tianjin - Bangkok", points: [350, 350, 300, 150, 150, 200, 150, 150, 150, 150, 150, 90, 90, null, null, null, null, null] },
    { group: "Wuxi", id: "wuxi-osaka", name: "Wuxi - Osaka", points: [435, 250, 201, 117, 80, 258, 225, 198, 154, 138, 121, 104, 88, 63, 35, 21, 9, 3] },
    { group: "Yinchuan", id: "yinchuan-osaka", name: "Yinchuan - Osaka", points: [150, 260, 100, 70, 70, 130, 115, 105, 90, 85, 80, 70, 60, null, null, null, null, null] },
    { group: "Zhengzhou", id: "zhengzhou-helsinki", name: "Zhengzhou - Helsinki", points: [740, 630, 490, 440, 440, 370, 320, 280, 240, 230, 220, 210, 200, 100, null, null, null, null] },
    { group: "Zhengzhou", id: "zhengzhou-hong-kong", name: "Zhengzhou - Hong Kong", points: [208, 174, 140, 71, 71, 145, 124, 107, 95, 82, 71, 61, 53, null, null, null, null, null] },
    { group: "Zhengzhou", id: "zhengzhou-milan-classic", name: "Zhengzhou - Milan (Classic)", points: [784, 529, 406, 308, 250, 308, 217, 161, 122, 96, 78, 66, 58, null, null, null, null, null] },
    { group: "Zhengzhou", id: "zhengzhou-milan-flex", name: "Zhengzhou - Milan (Flex)", points: [933, 652, 508, 393, 328, 354, 262, 206, 157, 131, 113, 101, 93, null, null, null, null, null] },
    { group: "Zhengzhou", id: "zhengzhou-singapore", name: "Zhengzhou - Singapore", points: [401, 278, 212, 150, 164, 181, 157, 134, 124, 109, 103, 98, 93, 88, null, null, null, null] }
  ],
  // multiplier: on mainland China fares; bonus: on international points.
  statuses: [
    { id: "member", name: "Member", multiplier: 1, bonus: 0 },
    { id: "silver", name: "Silver", multiplier: 1.1, bonus: 0.1 },
    { id: "gold", name: "Gold", multiplier: 1.15, bonus: 0.15 },
    { id: "platinum", name: "Platinum", multiplier: 1.2, bonus: 0.2 }
  ],
  cards: null,
  // A "-" in the guide marks a class that is sold but earns nothing.
  unavailableText: " does not earn points on this route.",
  note: "Within mainland China, Juneyao Air Club earns a share of the actual air fare as points, where 1 point is worth 1 yuan: 10% in Business (J, C, D, A, R) and Y, 8% in B, 6% in M and U, 3% in H, Q and V, and 2% in W, S and T. International and regional routes earn a fixed number of points per flight by route and booking class, and European and Oceania routes also by fare family. Silver, Gold and Platinum members earn 10%, 15% and 20% extra bonus points. Free, infant and award tickets do not earn."
};

module.exports = {
  id: "juneyao",
  // Month the earning rules were last checked against the source.
  reviewed: "2026-11",
  code: "HO",
  color: "#7A1F3D",
  source: "https://mediaws.juneyaoair.com/upload/clause/JuneyaoAirMembersGuide-EN.pdf",
  examples: [
    // Mainland China: Y 10% of a 1,500 yuan fare = 150; B 8% = 120.
    { name: "Juneyao domestic Economy (Y), Member", input: { status: "member", earn: "spend", fare: "y", fields: { airfare: 1500 } }, expect: 150 },
    { name: "Juneyao domestic Economy (B), Member", input: { status: "member", earn: "spend", fare: "b", fields: { airfare: 1500 } }, expect: 120 },
    // Gold: 150 x 1.15 = 172.5, rounded down to 172.
    { name: "Juneyao domestic Economy (Y), Gold", input: { status: "gold", earn: "spend", fare: "y", fields: { airfare: 1500 } }, expect: 172 },
    // From the guide's table: Shanghai or Nanjing - Bangkok, J 420, V 70.
    { name: "Juneyao Shanghai-Bangkok Business (J), Member", input: { status: "member", earn: "zone", zone: "shanghai-bangkok", fare: "j" }, expect: 420 },
    { name: "Juneyao Shanghai-Athens Classic Economy (Y), Platinum", input: { status: "platinum", earn: "zone", zone: "shanghai-athens-classic", fare: "y" }, expect: 372 }
  ],
  rules
};
