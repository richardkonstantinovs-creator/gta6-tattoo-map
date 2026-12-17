// Данные о тату-салонах GTA 6 (Leonida), собраны из фан-гайдов, декабрь 2026.
// Зоны: HN голова/шея, T торс, B спина, LA/RA левая/правая рука,
//       FL передние ноги, LL/RL левая/правая нога, BLL/BRL задняя сторона ног.

const ZONES = {
  HN: "Голова и шея", T: "Торс", B: "Спина", LA: "Левая рука", RA: "Правая рука",
  FL: "Ноги спереди", LL: "Левая нога", RL: "Правая нога",
  BLL: "Левая нога сзади", BRL: "Правая нога сзади",
};

const SHOPS = [
  {
    id: "mermaid", name: "The Inked Mermaid", area: "Key Lento", county: "Mariana County",
    style: "American Traditional", price: "$50 – $9 410",
    where: "Северная часть Key Lento, в длинном здании у шоссе (на другом конце — Chuck's Tackle & Shot). Рядом с домом Джейсона из 1-й главы.",
    shot: "https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-tattoo-storefront.jpg", shotSrc: "GTA Playbook",
    extra: "Также 11–13 пирсингов ($50–$375).",
  },
  {
    id: "layin", name: "Layin' Ink", area: "Hamlet", county: "Vice-Dale",
    style: "Black & Gray", price: "$450 – $7 560",
    where: "Центр Hamlet, восточнее Boone Speedway.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-layin-ink-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "dominion", name: "Dominion Ink", area: "Downtown, Vice City", county: "Vice-Dale",
    style: "Anime", price: "$55 – $14 700",
    where: "Юго-запад Downtown у I-397: в одном плазе с Slinger Downtown Clothing и Electonick, к северу от спортзала Zenith.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-dominion-ink-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также грилзы: частичный $1 260, полный $4 000–$22 000.",
  },
  {
    id: "hyper", name: "Hyper Ink", area: "Little Cuba, Vice City", county: "Vice-Dale",
    style: "Illustrative", price: "$70 – $13 990",
    where: "Самый север Little Cuba, у границы с Rockridge, рядом с магазином Payday Loans из обучения.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-hyper-ink-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "crossheart", name: "Cross My Heart Tattoos", area: "Crosstown, Vice City", county: "Vice-Dale",
    style: "New School", price: "$180 – $8 720",
    where: "Запад Crosstown, к северу от Panos Plaza и магазина Down Town Pawn.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-cross-my-heart-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "inkomplete", name: "Inkomplete Tattoo Co.", area: "Rockridge, Vice City", county: "Vice-Dale",
    style: "Old School", price: "$95 – $9 700",
    where: "Север Rockridge, на границе с La Perle, рядом с Fabiola's Unisex Salon (восточнее Fleeca Field).",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-inkomplete-tattoo-co-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "twaponya", name: "Twa Ponya Tattoo", area: "La Perle, Vice City", county: "Vice-Dale",
    style: "Neo-Traditional", price: "$45 – $8 600",
    where: "Центр La Perle, к юго-западу от Aline's Thrift Store. (GTASixMap относит к Bohemia.)",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-twa-ponya-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также 22 пирсинга (от $45).",
  },
  {
    id: "electric", name: "Electric Fang Tattoo", area: "Stockyard, Vice City", county: "Vice-Dale",
    style: "New School (дизайны FAILE)", price: "$45 – $5 130", ultimate: true,
    where: "Центр Stockyard (Hub Gallery, Coral Ave), рядом с секонд-хендом Dr. Froogal. Только в Ultimate Edition.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-electric-fang-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "blackspot", name: "Black Spot Tattoo", area: "Ocean Beach, Vice Beach", county: "Vice-Dale",
    style: "Geometric & Blackwork", price: "$55 – $14 500",
    where: "Север Ocean Beach, чуть южнее Atlantic Court Garage.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-black-spot-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также грилзы.",
  },
  {
    id: "bloodsugar", name: "Blood Sugar Tattoo", area: "Ambrosia", county: "Kelly County",
    style: "Lettering", price: "$108 – $4 985",
    where: "Север Ambrosia, рядом с парикмахерской и банком.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-blood-sugar-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
  {
    id: "freedom", name: "Freedom Tattoo", area: "Port Gellhorn", county: "Kelly County",
    style: "Stick & Poke", price: "$170 – $3 290",
    where: "Центр Port Gellhorn, чуть южнее трейлера Данка.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-freedom-tattoo-map.jpg", shotSrc: "GTA Xtreme",
  },
];

const SOURCES = [
  ["GTA Playbook — тату и пирсинг", "https://gtaplaybook.com/gta6/guides/tattoos-and-piercings/"],
  ["KeenGamer — все 11 салонов", "https://www.keengamer.com/articles/guides/gta-6-all-11-tattoo-shop-locations-and-matching-tattoos/"],
  ["GTA Xtreme — карта салонов", "https://www.gta-xtreme.com/gta-6/locations/tattoo-shops"],
  ["GameRant — локации салонов", "https://gamerant.com/gta-6-all-tattoo-shop-locations/"],
  ["Timesaver — цены", "https://timesaver.gg/blog/gta-6-tattoos"],
  ["HowToVideoGame — тату Джейсона", "https://howtovideogame.com/gta-6-jason-tattoos/"],
  ["HowToVideoGame — тату Люсии", "https://howtovideogame.com/gta-6-lucia-tattoos/"],
  ["vice.city — каталог тату", "https://vice.city/tattoos/"],
  ["MeowDB / NiaDB", "https://meowdb.com/gta6/tattoos"],
  ["GTADB — игровая карта и здания (CC BY 4.0)", "https://map.gtadb.org"],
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
    // для скриншота меню — рамка плитки с эскизом (из crops.js)
    crop: src === "h" ? CROPS[file.split("/").pop().replace(".webp", "")] : null,
    credit: IMG_CREDIT[src],
  }));
});
