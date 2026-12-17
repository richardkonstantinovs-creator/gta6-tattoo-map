// Данные о тату-салонах GTA 6 (Leonida), собраны из фан-гайдов, декабрь 2026.
// Зоны: HN голова/шея, T торс, B спина, LA/RA левая/правая рука,
//       FL передние ноги, LL/RL левая/правая нога, BLL/BRL задняя сторона ног.

const ZONES = {
  HN: "Head & neck", T: "Torso", B: "Back", LA: "Left arm", RA: "Right arm",
  FL: "Front legs", LL: "Left leg", RL: "Right leg",
  BLL: "Back left leg", BRL: "Back right leg",
};

const SHOPS = [
  {
    id: "mermaid", name: "The Inked Mermaid", area: "Key Lento", county: "Mariana County",
    style: "American Traditional", price: "$50 – $9 410",
    where: "North Key Lento, in the long building by the highway (Chuck's Tackle & Shot is at the other end). Near Jason's house from Chapter 1.",
    shot: "https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-tattoo-storefront.jpg", shotSrc: "GTA Playbook",
    extra: "Also 11–13 piercings ($50–$375).",
  },
  {
    id: "layin", name: "Layin' Ink", area: "Hamlet", county: "Vice-Dale",
    style: "Black & Gray", price: "$450 – $7 560",
    where: "Central Hamlet, east of Boone Speedway.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-layin-ink-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "dominion", name: "Dominion Ink", area: "Downtown, Vice City", county: "Vice-Dale",
    style: "Anime", price: "$55 – $14 700",
    where: "Southwest Downtown by I-397: same plaza as Slinger Downtown Clothing and Electonick, north of Zenith gym.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-dominion-ink-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Also grills: partial $1,260, full $4,000–$22,000.",
  },
  {
    id: "hyper", name: "Hyper Ink", area: "Little Cuba, Vice City", county: "Vice-Dale",
    style: "Illustrative", price: "$70 – $13 990",
    where: "Far north Little Cuba, on the Rockridge border, next to the Payday Loans store from the tutorial.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-hyper-ink-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "crossheart", name: "Cross My Heart Tattoos", area: "Crosstown, Vice City", county: "Vice-Dale",
    style: "New School", price: "$180 – $8 720",
    where: "West Crosstown, north of Panos Plaza and Down Town Pawn.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-cross-my-heart-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "inkomplete", name: "Inkomplete Tattoo Co.", area: "Rockridge, Vice City", county: "Vice-Dale",
    style: "Old School", price: "$95 – $9 700",
    where: "North Rockridge, on the La Perle border, next to Fabiola's Unisex Salon (east of Fleeca Field).",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-inkomplete-tattoo-co-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "twaponya", name: "Twa Ponya Tattoo", area: "La Perle, Vice City", county: "Vice-Dale",
    style: "Neo-Traditional", price: "$45 – $8 600",
    where: "Central La Perle, southwest of Aline's Thrift Store. (GTASixMap places it in Bohemia.)",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-twa-ponya-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Also 22 piercings (from $45).",
  },
  {
    id: "electric", name: "Electric Fang Tattoo", area: "Stockyard, Vice City", county: "Vice-Dale",
    style: "New School (FAILE designs)", price: "$45 – $5 130", ultimate: true,
    where: "Central Stockyard (Hub Gallery, Coral Ave), next to Dr. Froogal thrift store. Ultimate Edition only.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-electric-fang-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "blackspot", name: "Black Spot Tattoo", area: "Ocean Beach, Vice Beach", county: "Vice-Dale",
    style: "Geometric & Blackwork", price: "$55 – $14 500",
    where: "North Ocean Beach, just south of Atlantic Court Garage.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-black-spot-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Also grills.",
  },
  {
    id: "bloodsugar", name: "Blood Sugar Tattoo", area: "Ambrosia", county: "Kelly County",
    style: "Lettering", price: "$108 – $4 985",
    where: "North Ambrosia, next to the barber and the bank.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-blood-sugar-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "freedom", name: "Freedom Tattoo", area: "Port Gellhorn", county: "Kelly County",
    style: "Stick & Poke", price: "$170 – $3 290",
    where: "Central Port Gellhorn, just south of Dunk's trailer.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-freedom-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
];

const SOURCES = [
  ["GTA Playbook — tattoos & piercings", "https://gtaplaybook.com/gta6/guides/tattoos-and-piercings/"],
  ["KeenGamer — all 11 shops", "https://www.keengamer.com/articles/guides/gta-6-all-11-tattoo-shop-locations-and-matching-tattoos/"],
  ["GTA Xtreme — shop map", "https://www.gta-xtreme.com/gta-6/locations/tattoo-shops"],
  ["GameRant — shop locations", "https://gamerant.com/gta-6-all-tattoo-shop-locations/"],
  ["Timesaver — prices", "https://timesaver.gg/blog/gta-6-tattoos"],
  ["HowToVideoGame — Jason's tattoos", "https://howtovideogame.com/gta-6-jason-tattoos/"],
  ["HowToVideoGame — Lucia's tattoos", "https://howtovideogame.com/gta-6-lucia-tattoos/"],
  ["vice.city — tattoo catalog", "https://vice.city/tattoos/"],
  ["MeowDB / NiaDB", "https://meowdb.com/gta6/tattoos"],
  ["GTADB — game map & buildings (CC BY 4.0)", "https://map.gtadb.org"],
];

// Игровые координаты салонов (метры, как в GTADB: x — на восток, y — на север).
// 8 салонов — точки GTADB с тегом #tattoos; Dominion, Hyper и Cross My Heart — по соседним
// ориентирам из описаний (спортзал Zenith, Payday Loans в Little Cuba, Down Town Pawn).
const POS = {
  mermaid:    [-2101, -5467], // северная часть Key Lento
  layin:      [-2555, -3447], // Hamlet (в GTADB — Hamlet Ink)
  dominion:   [ -797,  -294], // Downtown, к северу от Zenith
  hyper:      [-1293,   470], // север Little Cuba, у Payday Loans
  crossheart: [ -777,   930], // Crosstown, к северу от Down Town Pawn
  inkomplete: [-1182,  1121], // север Rockridge, у Fabiola's
  twaponya:   [-1059,  1402], // La Perle
  electric:   [ -379,  1840], // Stockyard
  blackspot:  [ 1793,   972], // Ocean Beach
  bloodsugar: [-2737,  4358], // Ambrosia
  freedom:    [-6390,  3633], // Port Gellhorn
};
// gameToWorld — из places.js: переводит метры в пиксели нашей карты
SHOPS.forEach((s) => { [s.x, s.y] = gameToWorld(...POS[s.id]); });

// Татуировки из tattoos.js: превращаем строки в объекты и собираем полный URL картинки
const IMG_BASE = {
  // часть файлов HowToVideoGame лежит в другой папке — там в данных уже полный URL
  h: (f) => (f.startsWith("http") ? f : "https://howtovideogame.com/wp-content/uploads/2026/11/" + f),
  p: (f) => "https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-tattoo-" + f + ".jpg",
  v: (f) => "https://vice.city/img/" + f,
};
const IMG_CREDIT = { h: "HowToVideoGame", p: "GTA Playbook", v: "vice.city" };
SHOPS.forEach((s) => {
  s.tattoos = TATTOOS[s.id].map(([zone, name, who, price, sig, src, file]) => ({
    zone, name, who, price, sig: !!sig, src,
    img: src === "n" ? null : IMG_BASE[src](file),
    // для скриншота меню — вырезанная и увеличенная (Real-ESRGAN ×4) плитка с эскизом из папки sketches/
    sketch: src === "h" ? "sketches/" + file.split("/").pop().replace(".webp", "").replace("gta-6-", "").replace("-tattoos-capture", "") + ".webp" : null,
    credit: IMG_CREDIT[src],
  }));
});
