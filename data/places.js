// Areas, places and commute data for the map.
// Researched 5 Dec 2026. Walking times measured with OpenStreetMap routing (4.5 km/h).
// Grab times are estimates from the rush-hour research (no source gives door-to-door figures).

window.AREAS = [
  {
    id: "best", name: "South Tân Định → Turtle Lake", verdict: "best", label: "Best fit",
    sub: "District 1 / 3 border",
    poly: [[10.7905,106.6890],[10.7905,106.6945],[10.7870,106.6975],[10.7835,106.6985],[10.7815,106.6965],[10.7825,106.6915],[10.7860,106.6880]],
    shuttle: "Walk ~10 min (measured)", grab: "Grab to campus 25–35 min off-peak, 45–60 at peak",
    rent: "Studio ~$250–400 without pool; pool buildings rare",
    pros: ["Free RMIT shuttle within walking distance", "Café alleys, young locals, not touristy", "Tân Định market ~6 min, The New Gym ~12 min", "Most of the archive / designer shops within ~10 min"],
    cons: ["Very few buildings with a pool", "Ben Thanh is a 25–30 min walk (5-min Grab)"]
  },
  {
    id: "tandinh", name: "North Tân Định", verdict: "good", label: "Also good",
    sub: "District 1 (Civilis House area)",
    poly: [[10.7935,106.6880],[10.7935,106.6960],[10.7905,106.6965],[10.7905,106.6890]],
    shuttle: "Walk 17–21 min (measured), or 3–5 min Grab bike", grab: "Grab to campus ~30–40 min off-peak, 50–60 at peak",
    rent: "Studio ~$260–530 (e.g. Civilis House $530)",
    pros: ["Time Out’s 12th coolest neighbourhood in the world (2026)", "Spot Hideout, Arc Research, Untilfaded, Tan Dinh Compound ~5–10 min", "Tân Định market on the doorstep"],
    cons: ["Shuttle is a long walk for a 7am bus", "No pools"]
  },
  {
    id: "dakao", name: "Đa Kao", verdict: "good", label: "Also good",
    sub: "District 1, east of Hai Bà Trưng",
    poly: [[10.7905,106.6965],[10.7905,106.7020],[10.7865,106.7045],[10.7835,106.7015],[10.7845,106.6985],[10.7870,106.6975]],
    shuttle: "Walk ~7 min (measured)", grab: "Grab to campus 25–35 min off-peak, 45–60 at peak",
    rent: "Studio ~$260–450",
    pros: ["Closest to the shuttle", "Rue Miche, Nay Mai, specialty coffee", "Quiet leafy streets"],
    cons: ["Tân Định shops 14–16 min on foot", "No pools"]
  },
  {
    id: "downtown", name: "Downtown / Ben Thanh", verdict: "consider", label: "Possible",
    sub: "District 1 core",
    poly: [[10.7800,106.6985],[10.7800,106.7060],[10.7725,106.7085],[10.7695,106.7005],[10.7740,106.6955]],
    shuttle: "Walk 10–20 min", grab: "Grab to campus 20 min off-peak, 35–50 at peak",
    rent: "Studio ~$270–530; pool towers scarce and pricey",
    pros: ["Ben Thanh market, Rue Miche L’Édition, Compound Garment nearby", "Very walkable"],
    cons: ["Touristy and more expensive", "Your Tân Định shops 25–37 min away", "Nightlife alleys near Lê Thánh Tôn"]
  },
  {
    id: "ntb", name: "Nguyễn Thái Bình", verdict: "consider", label: "Dark horse",
    sub: "District 1, south-west",
    poly: [[10.7705,106.6965],[10.7705,106.7012],[10.7660,106.7015],[10.7660,106.6970]],
    shuttle: "Grab ~10 min to Turtle Lake", grab: "Close to the D4 bridges: ~5 min shorter than central D1",
    rent: "Similar to Tân Định, slightly cheaper",
    pros: ["Time Out’s 11th coolest neighbourhood (2025)", "Real local market streets, Ben Thanh 5–10 min"],
    cons: ["Older housing, no pools", "Close to the Bùi Viện noise"]
  },
  {
    id: "d4", name: "District 4 riverside (Bến Vân Đồn)", verdict: "consider", label: "Pool option",
    sub: "One bridge from D1",
    poly: [[10.7665,106.6960],[10.7665,106.7085],[10.7590,106.7105],[10.7575,106.6990]],
    shuttle: "No shuttle access (Grab to Turtle Lake defeats the purpose)", grab: "Shortest central Grab: ~15 min off-peak, 25–35 at peak",
    rent: "Studio with pool + gym ~$460–620 (Masteri Millennium, Saigon Royal)",
    pros: ["The only central area with pool towers in budget", "Vinh Khanh seafood street at night"],
    cons: ["Food streets, not design/creative", "Gyms nearby closed in 2026", "Saigon Royal / Tresor developer (Novaland) in debt trouble"]
  },
  {
    id: "bt", name: "Bình Thạnh (near D1)", verdict: "no", label: "Not for you",
    sub: "Vinhomes / Landmark area",
    poly: [[10.8050,106.7000],[10.8050,106.7200],[10.7945,106.7220],[10.7925,106.7020]],
    shuttle: "No", grab: "Grab ~30 min off-peak, 45–60 at peak",
    rent: "Local studios ~$290; tower pools more",
    pros: ["Big towers with pools and gyms", "Student-heavy, local"],
    cons: ["Gated towers with little street life", "Long commute", "Nguyễn Hữu Cảnh floods"]
  },
  {
    id: "td", name: "Thảo Điền (old D2)", verdict: "no", label: "Not for you",
    sub: "Expat village",
    poly: [[10.8130,106.7250],[10.8130,106.7450],[10.7990,106.7450],[10.7990,106.7280]],
    shuttle: "No", grab: "Grab 35–40 min off-peak, up to 60 at peak (wrong side of town)",
    rent: "Studio ~$360–600; many pools",
    pros: ["International vibe, OHQUAO, Fancì Club, Coromhot", "Best strength gyms in the city"],
    cons: ["Expat bubble, less ‘Saigon’", "Worst commute, no shuttle", "Your shops ~6 km away"]
  },
  {
    id: "pmh", name: "Phú Mỹ Hưng (old D7)", verdict: "no", label: "Not for you",
    sub: "Next to campus",
    poly: [[10.7360,106.6950],[10.7360,106.7250],[10.7190,106.7250],[10.7190,106.6950]],
    shuttle: "Own shuttle route (8:00 / 5:15)", grab: "5–15 min to campus",
    rent: "Most pool towers in budget",
    pros: ["Easiest commute", "Clean, safe, walkable boulevards"],
    cons: ["Quiet and family-oriented, little street life", "Malls and chains, no creative scene", "Huỳnh Tấn Phát floods"]
  },
  {
    id: "bv", name: "Bùi Viện", verdict: "avoid", label: "Avoid",
    sub: "Backpacker nightlife street",
    poly: [[10.7690,106.6905],[10.7690,106.6962],[10.7657,106.6962],[10.7657,106.6905]],
    shuttle: "–", grab: "–", rent: "–",
    pros: ["Fun for a night out"],
    cons: ["Loud until very late", "Drug and prostitution crackdown in Aug 2025"]
  }
];

// type: shop | gym | pool | market | transport | school | other
window.PLACES = [
  { t: "transport", n: "RMIT shuttle stop – Turtle Lake", p: [10.7826109,106.695933], d: "Mon–Fri to campus 7:00, 7:15, 7:30, 8:00 · back 5:15, 5:45, 6:15pm. Free with RMIT ID, 28 seats.", exact: true },
  { t: "school", n: "RMIT Saigon South campus", p: [10.7297551,106.694012], d: "702 Nguyễn Văn Linh. Classes 1 Mar – 22 May 2027.", exact: true },
  { t: "market", n: "Tân Định market", p: [10.7898998,106.6900513], d: "Everyday market hall + fabric market used by tailors.", exact: true },
  { t: "market", n: "Ben Thanh market", p: [10.7725301,106.6980365], d: "The big market hall.", exact: true },
  { t: "gym", n: "The New Gym – Nam Kỳ Khởi Nghĩa", p: [10.7874055,106.6868873], d: "24/7, racks + open functional floor. ~399k VND/month, 7-day free trial.", link: "https://thenewgym.vn/en/gym/nam-ky-khoi-nghia/", exact: true },
  { t: "pool", n: "Yết Kiêu pool", p: [10.7906606,106.7064955], d: "50 m Olympic pool, shaded. 35k weekdays / 40k weekends. Closed Mon.", exact: true },
  { t: "pool", n: "Lao Động pool", p: [10.7745,106.6936], d: "By Tao Đàn park, old Cercle Sportif. 25k VND, daily 6–19h.", exact: false },
  { t: "pool", n: "Kỳ Đồng pool", p: [10.7809,106.6813], d: "25 m, 25k VND. Sat–Thu 6:00–17:50.", exact: false },
  { t: "shop", n: "Spot Hideout", p: [10.79197,106.69172], d: "158C Trần Quang Khải · 12–20h", exact: false },
  { t: "shop", n: "Arc Research (footwear)", p: [10.79185,106.69205], d: "154/6 Trần Quang Khải", exact: false },
  { t: "shop", n: "Untilfaded", p: [10.79172,106.69574], d: "82/2B Võ Thị Sáu · 10–20h", exact: false },
  { t: "shop", n: "House of Nhã", p: [10.78978,106.69597], d: "46 Huỳnh Khương Ninh · 10–20h", exact: false },
  { t: "shop", n: "Mycelium (s3om, Angel.Thriftshop)", p: [10.79274,106.69975], d: "110 Điện Biên Phủ · 9–21h", exact: false },
  { t: "shop", n: "Ancient Archiver", p: [10.79134,106.68762], d: "451/1D Hai Bà Trưng", exact: false },
  { t: "shop", n: "Tan Dinh Compound", p: [10.79029,106.68893], d: "234–236 Hai Bà Trưng · 50+ local labels", exact: false },
  { t: "shop", n: "Rue Miche", p: [10.78561,106.69682], d: "9B Phùng Khắc Khoan · 10–21h", exact: false },
  { t: "shop", n: "Rue Miche L’Édition", p: [10.7764848,106.7016217], d: "Union Square B3, 171 Đồng Khởi · 10–21h", exact: true },
  { t: "shop", n: "Compound Garment", p: [10.7697,106.7010], d: "158/5 Nguyễn Công Trứ · 10–21h", exact: false },
  { t: "shop", n: "Tage.From the past", p: [10.7720,106.7042], d: "107 Tôn Thất Đạm", exact: false },
  { t: "shop", n: "Coromhot (Chrome Hearts)", p: [10.8050,106.7370], d: "37 Xuân Thủy, Thảo Điền", exact: false },
  { t: "other", n: "Bùi Viện walking street", p: [10.7673,106.6935], d: "Nightlife street – avoid for living.", exact: false }
];

window.RUSH = [
  { leave: "D1 6:30", level: 1, min: "25–35" },
  { leave: "D1 7:00 · bus", level: 2, min: "35–50" },
  { leave: "D1 7:30 · bus", level: 3, min: "45–60+" },
  { leave: "D1 8:00 · bus", level: 3, min: "40–55" },
  { leave: "D1 8:30", level: 2, min: "30–45" },
  { leave: "D1 9:00", level: 1, min: "25–35" },
  { leave: "D1 10:00", level: 0, min: "20–30" },
  { leave: "Campus 15:00", level: 0, min: "20–30" },
  { leave: "Campus 16:00", level: 2, min: "30–40" },
  { leave: "Campus 17:00 · bus", level: 3, min: "45–60+" },
  { leave: "Campus 18:00 · bus", level: 3, min: "45–60+" },
  { leave: "Campus 19:00", level: 2, min: "30–40" }
];
