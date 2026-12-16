// Данные о тату-салонах GTA 6 (Leonida), собраны из фан-гайдов, декабрь 2026.
// Формат татуировки: "Зона|Название|Персонаж (J/L)|Цена|S если Signature"
// Зоны: HN голова/шея, T торс, B спина, LA/RA левая/правая рука,
//       FL передние ноги, LL/RL левая/правая нога, BLL/BRL задняя сторона ног.

const ZONES = {
  HN: "Голова и шея", T: "Торс", B: "Спина", LA: "Левая рука", RA: "Правая рука",
  FL: "Ноги спереди", LL: "Левая нога", RL: "Правая нога",
  BLL: "Левая нога сзади", BRL: "Правая нога сзади",
};

// Скриншоты каждой татуировки есть только для The Inked Mermaid (сайт GTA Playbook).
// Имя файла: <зона>-<название>, например "head-neck-anchor".
const PLAYBOOK_IMG = "https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-tattoo-";
const PLAYBOOK_SHOTS = new Set(`back-battle-royale back-eagle-snake back-eastern-dragon back-left-leg-flaming-torch
back-left-leg-hammerhead-shark back-left-leg-tiger-eating-snake back-reaper-raven back-right-leg-cowboy
back-right-leg-gorilla back-winged-skull front-legs-duality-patchwork head-neck-anchor head-neck-cobra
head-neck-diamond head-neck-hannya-mask head-neck-lips head-neck-nails head-neck-panther-head head-neck-rose
head-neck-spider head-neck-swallow head-neck-wreath left-arm-barbed-wire left-arm-cherry-skulls
left-arm-dollar-sign left-arm-flaming-8-ball left-arm-flaming-panther left-arm-rose-dagger left-arm-sailor-knot
left-arm-seahorse left-arm-skull-crossbones left-arm-unnatural-death-patchwork left-arm-vice
left-leg-deathlock-patchwork left-leg-hooked-fish left-leg-irezumi-waves left-leg-nautical-star
left-leg-patriot-beer left-leg-ship-anchor right-arm-bulldog right-arm-cherry-blossoms-clouds right-arm-cowgirl
right-arm-dagger right-arm-fire right-arm-folklore-frog-patchwork right-arm-four-suits right-arm-gentleman-skull
right-arm-gilded-dagger right-arm-mans-ruin right-arm-panther right-arm-paradise right-arm-reaper-head
right-arm-reapers-finger right-arm-scorpion right-arm-snake right-arm-spider-web right-arm-tribal
right-leg-parrot right-leg-siren right-leg-wolf torso-alligator torso-bat-woman torso-eagle torso-flail
torso-tiger torso-winged-tiger`.split(/\s+/));

const ZONE_SLUG = {
  HN: "head-neck", T: "torso", B: "back", LA: "left-arm", RA: "right-arm", FL: "front-legs",
  LL: "left-leg", RL: "right-leg", BLL: "back-left-leg", BRL: "back-right-leg",
};

const SHOPS = [
  {
    id: "mermaid", name: "The Inked Mermaid", area: "Key Lento", county: "Mariana County",
    style: "American Traditional", price: "$50 – $9 410",
    where: "Северная часть Key Lento, в длинном здании у шоссе (на другом конце — Chuck's Tackle & Shot). Рядом с домом Джейсона из 1-й главы.",
    shot: "https://gtaplaybook.com/wp-content/uploads/2026/11/own-2026-11-19-tattoo-storefront.jpg", shotSrc: "GTA Playbook",
    extra: "Также 11–13 пирсингов ($50–$375).",
    tattoos: `HN|Panther Head|J|560|S
HN|Anchor|J|53
HN|Nails|J|70
HN|Rose|J|195
HN|Lips|J|70
HN|Spider|J|180
HN|Cobra|J|200
HN|Hannya Mask|J|425
HN|Wreath|J|390
HN|Swallow|J|110
HN|Diamond|J|69
T|Winged Tiger|J|2340|S
T|Bat Woman|J|1870|S
T|Eagle|J|400
T|Tiger|J|540
T|Flail|J|370
T|Alligator|J|480
B|Battle Royale|J|8120|S
B|Eastern Dragon|J|1975
B|Reaper & Raven|J|2250
B|Eagle & Snake|J|1980
B|Winged Skull|J|160
LA|Unnatural Death Patchwork|J|2400|S
LA|Flaming Panther|J|1560|S
LA|Cherry Skulls|J|390|S
LA|Rose & Dagger|J|330
LA|Seahorse|J|245
LA|Sailor Knot|J|85
LA|Barbed Wire|J|110
LA|Flaming 8-Ball|J|170
LA|Vice|J|100
LA|Skull & Crossbones|J|135
LA|Dollar Sign|J|95
RA|Reaper's Finger|J|1680|S
RA|Folklore Frog Patchwork|J|3095|S
RA|Gilded Dagger|J|425|S
RA|Cowgirl|J|505|S
RA|Man's Ruin|J|390
RA|Tribal|J|810
RA|Cherry Blossoms & Clouds|J|680
RA|Gentleman Skull|J|140
RA|Spider Web|J|100
RA|Paradise|J|130
RA|Panther|J|210
RA|Snake|J|210
RA|Scorpion|J|180
RA|Reaper Head|J|460
RA|Fire|J|340
RA|Four Suits|J|150
RA|Bulldog|J|185
RA|Dagger|J|136
FL|Duality Patchwork|J|5790|S
LL|Deathlock Patchwork|J|4540|S
LL|Irezumi Waves|J|2000
LL|Ship & Anchor|J|370
LL|Nautical Star|J|145
LL|Hooked Fish|J|800
LL|Patriot Beer|J|155
RL|Wolf|J|590
RL|Siren|J|670
RL|Parrot|J|540
BLL|Tiger Eating Snake|J|1800|S
BLL|Hammerhead Shark|J|460
BLL|Flaming Torch|J|370
BRL|Cowboy|J|1355|S
BRL|Gorilla|J|510
HN|Masked Portrait|L|505|S
T|Butterfly Portrait|L|1630|S
T|Two Cranes|L|2310|S
B|Garden of Eden|L|5970|S
B|Rose Garden|L|5420|S
LA|Dual Hearts|L|415|S
RA|Dragon's Sacrifice|L|1850|S
RA|Flying Tiger|L|2100|S
FL|Female Warriors|L|3160
FL|Dual Morality|L|9150
FL|Virtue & Vice|L|9410
LL|Winged Leopard|L|3330|S
LL|Leafy Flower|L|745|S
RL|Boxer & Rose|L|1010|S
BLL|Demon Biker|L|1290
BRL|Humanatee|L|2135`,
  },
  {
    id: "layin", name: "Layin' Ink", area: "Hamlet", county: "Vice-Dale",
    style: "Black & Gray", price: "$450 – $7 560",
    where: "Центр Hamlet, восточнее Boone Speedway.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-layin-ink-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Soy Como Soy|L|1580|S
B|Death's Embrace|L|7290|S
B|Pride & Protection|L|6950|S
B|Queen of Thorns|L|5080|S
LA|Hidden Sorrow|L|1830|S
RA|Shackled Rose|L|570|S
RA|Chained Beauty|L|1930
FL|Vida Loca|L|3800
LL|Skulls & Roses|L|3330|S
RL|Hand of Fate|L|4600|S
RL|Reaper with Peacock|L|3510|S
BLL|Dancing with Death|L|6310
BRL|Trapped by Grief|L|1240
HN|Skulls & Web|J|820|S
T|Till Death Do Us Part|J|2100|S
T|Momentos de Suerte|J|3060|S
T|Female Reaper|J|2580|S
B|Deathly Duo|J|7560|S
B|Duval|J|2430|S
LA|Vice City Graphic|J|450|S
LA|Smoking Revolver & Dice|J|1800|S
RA|Life Sentence|J|1540|S
RA|Medusa's Gaze|J|2850|S
RA|Wishing Web|J|4070|S
RA|Film Noir Beauty|J|1490|S
LL|Death's Gamble|J|3100|S
RL|City Lady|J|3790|S`,
  },
  {
    id: "dominion", name: "Dominion Ink", area: "Downtown, Vice City", county: "Vice-Dale",
    style: "Anime", price: "$55 – $14 700",
    where: "Юго-запад Downtown у I-397: в одном плазе с Slinger Downtown Clothing и Electonick, к северу от спортзала Zenith.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-dominion-ink-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также грилзы: частичный $1 260, полный $4 000–$22 000.",
    tattoos: `T|Butterfly Floral|L|5880|S
B|Cosmic Floral|L|3620|S
RA|Pop Trio|L|8270|S
LA|Crystal Pendant|L|2140
RA|Samurai Sword|L|2990
RA|Lollipop|L|1365
LL|Horned Dragon|L|7570
LL|Goldfish and Koi|L|4850
LL|Heart Switchblade|L|1760
RL|Blossoming Snake|L|10280
LA|Luchadora|L|1580
B|Bubblegum Power|J|13500|S
B|Sky Battle|J|14700|S
RA|Princess Robot Bubblegum|J|3950|S
RA|Anime Girl|J|7500|S
RA|Webbed Skull|J|2620|S
RA|Flaming Tiger|J|4380|S
RA|Winged Eyeball|J|1460|S
LL|Bubblegum Sidekicks|J|8400|S
RL|Hungry Eye|J|3390|S
BLL|Geisha|J|5170|S
BRL|Bunny Girl|J|4310|S`,
  },
  {
    id: "hyper", name: "Hyper Ink", area: "Little Cuba, Vice City", county: "Vice-Dale",
    style: "Illustrative", price: "$70 – $13 990",
    where: "Самый север Little Cuba, у границы с Rockridge, рядом с магазином Payday Loans из обучения.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-hyper-ink-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Three-Eyed Dog Witch|L|12285|S
B|Skeletal Cowboy|L|13990|S
RA|Love Cuts Patchwork|L|6320|S
RA|Eye of the Beholder|L|3615|S
LL|Musical Mori|L|5995|S
LA|Candled Skull|J|1470|S
RA|Flaming Patchwork|J|6480|S
RL|Cloudy Eye|J|2335|S
BRL|Grim Monkey|J|890|S`,
  },
  {
    id: "crossheart", name: "Cross My Heart Tattoos", area: "Crosstown, Vice City", county: "Vice-Dale",
    style: "New School", price: "$180 – $8 720",
    where: "Запад Crosstown, к северу от Panos Plaza и магазина Down Town Pawn.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-cross-my-heart-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Chrome Devil Heart|L|455
B|Vice City Narcos Couple|L|7395
B|Cyber Glyph Butterfly|L|6850
B|Female Assassin|L|8720
LA|Death to Innocence Patchwork|L|4100
RA|Spiked Heart|L|1440
BRL|Cyber Glyph Gunner|L|7180
HN|Winged Heart|J|495
HN|Double Dollars|J|180
B|Global Reaper|J|7610
B|Liberty or Death|J|6970
LA|Gothic Joyride|J|2150
RA|Go to Hell Patchwork|J|4380
RA|Good Girls & Bad Girls|J|2540
LL|Irezumi Waves|J|5600`,
  },
  {
    id: "inkomplete", name: "Inkomplete Tattoo Co.", area: "Rockridge, Vice City", county: "Vice-Dale",
    style: "Old School", price: "$95 – $9 700",
    where: "Север Rockridge, на границе с La Perle, рядом с Fabiola's Unisex Salon (восточнее Fleeca Field).",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-inkomplete-tattoo-co-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Birds of a Feather Patchwork|J|3750
T|Life & Death Patchwork|J|4225
B|Fatalitas|J|9700
LA|Unlucky in Love Patchwork|J|3200
RA|Gambler Patchwork|J|2225
RL|Voyager Patchwork|J|3100
BRL|Gorilla|J|510
T|Mythic Patchwork|L|4450
B|Seafarer Patchwork|L|6150
LA|Dangerous Love Patchwork|L|1620
RA|Family Web|L|780
LL|Dancing with Death Patchwork|L|2360
RL|Adventurer Patchwork|L|4600
BLL|Touching Hands|L|465`,
  },
  {
    id: "twaponya", name: "Twa Ponya Tattoo", area: "La Perle, Vice City", county: "Vice-Dale",
    style: "Neo-Traditional", price: "$45 – $8 600",
    where: "Центр La Perle, к юго-западу от Aline's Thrift Store. (GTASixMap относит к Bohemia.)",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-twa-ponya-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также 22 пирсинга (от $45).",
    tattoos: `T|Celestial|L|250
T|Stars|L|190
RA|Bunching Floral|L|3950|S
B|Fairy Pinup|L|1900|S
B|Trailing Ram Skull|L|8250|S
LA|Smoking Floral|L|6800|S
LA|Koi|L|635|S
RA|Metamorphosis|L|5350|S
LL|Pirate's Voyage|L|6390|S
RL|Hibiscus|L|1510|S
RL|Flower Dragon|L|4620|S
RL|Family|L|370|S
RL|Blooming Rifle|L|3440|S
BLL|Tiger Butterfly|L|1875
BRL|Blossoming Portrait|L|2710
LA|Death's Head|J|2340|S
LA|Embellished Dollar Sign|J|1215|S
LA|Cardinal Snake|J|2540|S
RA|Blowing Smoke|J|2470|S
RA|Cherub Soldier|J|2100|S
RA|Nautical Journey|J|2980|S
RA|Vampiric Skull|J|1660|S
RA|Feline Warriors|J|4750|S
RA|Island Vices|J|3900|S
RA|Death's Maiden|J|4650|S
LL|Dollar Rose|J|1720|S
RL|Ship's Warning|J|7300|S
BLL|Gorilla King|J|2810|S
BLL|Skewered Skulls|J|3050|S
BRL|Flowering Skulls|J|3750|S
B|Medusa|J|8600|S`,
  },
  {
    id: "electric", name: "Electric Fang Tattoo", area: "Stockyard, Vice City", county: "Vice-Dale",
    style: "New School (дизайны FAILE)", price: "$45 – $5 130", ultimate: true,
    where: "Центр Stockyard (Hub Gallery, Coral Ave), рядом с секонд-хендом Dr. Froogal. Только в Ultimate Edition.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-electric-fang-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Honor Among Thieves|J|365
T|Open Heart|J|1220
B|Bitch Goddess|J|3700
B|Husky Girl|J|4190
B|Winged Skeletons|J|4580
B|Happy Daze|J|45
B|Endless Anarchy|J|295
B|Vice Skull|J|70
B|Fire Clover|J|85
B|Within Us|J|155
B|Together Forever|J|190
B|Small Spider|J|105
B|Let It Ride|J|830
B|Hey, Man|J|1650
B|Vice Wreath|J|310
LA|Light 'Em Up|J|525
BLL|Love Me Nots|J|340
T|Sitting Mermaid|L|245
T|Unlock My Heart|L|305
B|Winged Skeletons|L|4580
B|A Call to Adventure|L|5130
B|Celestial Flowers|L|785
B|Left Fire Swallow|L|210
B|Right Fire Swallow|L|210
B|Don't Be Picky 'Pretty'|L|635
B|Don't Be Picky 'Thorns'|L|635
LA|Trust Me|L|445
LA|Hello, Old Friend|L|690
RA|Tomorrow|L|395
RA|Vanity|L|510
RA|Vice Butterfly|L|270
RA|Together Forever|L|80
LL|Love Me Nots|L|1410
BRL|Swan Song|L|815`,
  },
  {
    id: "blackspot", name: "Black Spot Tattoo", area: "Ocean Beach, Vice Beach", county: "Vice-Dale",
    style: "Geometric & Blackwork", price: "$55 – $14 500",
    where: "Север Ocean Beach, чуть южнее Atlantic Court Garage.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-black-spot-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    extra: "Также грилзы.",
    tattoos: `HN|Lotus Pillar|L|375|S
HN|Winter Butterfly|L|800|S
T|Night Mandala|L|3150|S
B|Mirrored Divine|L|10100|S
LA|Flowering Blackout|L|6700|S
LA|Sunburst Pattern|L|6200|S
RA|Flower Line|L|210|S
RL|Floral Mandala|L|14500|S
RL|Geometric Mandala|L|2460|S
LL|Palm Tree|L|145
?|Sakura Branch|L|1600
?|Embellished Design|L|260
?|Chrysanthemum|L|410
?|Bow|L|62
?|Butterfly Dagger|L|110
?|Flaming Dice|L|68
?|Dragonfly|L|75
?|Dagger Through Hearts|L|55
?|Drama Masks|L|90
?|Sad Jester|L|105
?|Cherub|L|86
?|Cherries|L|110
?|Ornamental|L|120
?|Sin Miedo|L|90
HN|Abstract Line|J|150|S
B|Skull Mandala|J|9340|S
B|Ceremonial Mandala|J|13700|S
LA|Circling Mandala|J|3480|S
RA|Tiered Mandala|J|2830|S
RA|Cogwheel Mandala|J|7690|S
RL|Combat Knife|J|1280|S
BRL|Gorilla|J|1320`,
  },
  {
    id: "bloodsugar", name: "Blood Sugar Tattoo", area: "Ambrosia", county: "Kelly County",
    style: "Lettering", price: "$108 – $4 985",
    where: "Север Ambrosia, рядом с парикмахерской и банком.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-blood-sugar-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `T|Ni Permiso, Ni Perdón|L|370|S
T|Por Mi Familia Me Sacrificaré|L|915|S
B|Born to This|L|4160|S
FL|Every Sinner, Every Saint|L|2970
RL|Aim and Fire|L|1745|S
RL|Beauty|L|490|S
LA|Love Is Thicker Than Blood|L|520
LL|I'll Bleed After You|L|4220
HN|Wasted|J|130|S
HN|L Script|J|285|S
T|Beast|J|570|S
T|True Until Death|J|1430|S
T|Tomorrow's Troubles|J|740|S
B|Death Before Dishonor|J|4125|S
B|Love Will Be There|J|1610
RA|This Too Shall Pass|J|1280|S
RA|In Case of Doubt, Attack|J|2125|S
RA|Mors Ab Alto|J|1390|S
LA|No Risk, No Reward|J|775
LL|Ad Astra Per Aspera|J|2765|S
LL|Blood, Sweat, and Fears|J|1370
BLL|Hammerhead Shark|J|1265
BRL|Strength and Courage|J|1190|S`,
  },
  {
    id: "freedom", name: "Freedom Tattoo", area: "Port Gellhorn", county: "Kelly County",
    style: "Stick & Poke", price: "$170 – $3 290",
    where: "Центр Port Gellhorn, чуть южнее трейлера Данка.",
    shot: "https://www.gta-xtreme.com/gta-6/location-images/locations-v1/gta-6-tattoo-shops-freedom-tattoo-map.jpg", shotSrc: "GTA Xtreme",
    tattoos: `HN|Budding Rose|L|195|S
T|Amphiptere|L|220|S
T|Collared Dog|L|270|S
T|Relentless|L|360|S
T|Skull with Boned Wings|L|510|S
B|Demise of Venus|L|2610|S
B|Fire-Breathing Dragon|L|2860|S
LA|Dicing with Death Patchwork|L|1090|S
RA|Live Fast Patchwork|L|1470|S
RA|Barbed Rose|L|235|S
LL|Wild Child Patchwork|L|910|S
RL|Trailing Reaper|L|1040|S
RL|Wounded Snake|L|1300|S
RL|Lovely Butterfly|L|895|S
RL|Poison Patchwork|L|1920|S
HN|Barbed Wire Skull|J|170|S
HN|Tribal Scythe|J|280|S
T|Twin Scorpions|J|530|S
T|Life Is My Enemy Patchwork|J|2650|S
T|Tribal Metal|J|570|S
B|Reaper's Best Friend|J|2900|S
B|Danse Macabre|J|3290|S
LA|Switchblade|J|285|S
LA|Rustic Patchwork|J|640|S
LA|Deathly Weapons|J|230|S
RA|Occult Patchwork|J|1780|S
LL|New Beginnings Patchwork|J|1940|S
LL|Scorpion & Skull|J|1690|S
LL|Corruption Patchwork|J|970|S
RL|Skull Spider|J|890|S`,
  },
];

// Разбираем строки татуировок в объекты и подставляем скриншоты, где они есть.
for (const shop of SHOPS) {
  shop.tattoos = shop.tattoos.trim().split("\n").map((line) => {
    const [zone, name, who, price, sig] = line.split("|");
    const t = { zone, name, who, price: Number(price), sig: sig === "S" };
    if (shop.id === "mermaid" && ZONE_SLUG[zone]) {
      const slug = ZONE_SLUG[zone] + "-" + name.toLowerCase().replace(/['&]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (PLAYBOOK_SHOTS.has(slug)) t.img = PLAYBOOK_IMG + slug + ".jpg";
    }
    return t;
  });
}

const SOURCES = [
  ["GTA Playbook — тату и пирсинг", "https://gtaplaybook.com/gta6/guides/tattoos-and-piercings/"],
  ["KeenGamer — все 11 салонов", "https://www.keengamer.com/articles/guides/gta-6-all-11-tattoo-shop-locations-and-matching-tattoos/"],
  ["GTA Xtreme — карта салонов", "https://www.gta-xtreme.com/gta-6/locations/tattoo-shops"],
  ["GameRant — локации салонов", "https://gamerant.com/gta-6-all-tattoo-shop-locations/"],
  ["Timesaver — цены", "https://timesaver.gg/blog/gta-6-tattoos"],
  ["MeowDB / NiaDB — полный каталог со скриншотами", "https://meowdb.com/gta6/tattoos"],
];

// Точки на официальной карте Rockstar (Leonida_Map_Poster, 2805×3840 px).
// Координаты в пикселях постера, поставлены вручную по районам из гайдов.
const MAP_W = 2805, MAP_H = 3840;
const POS = {
  mermaid:    [1671, 3095], // северная часть Key Lento
  layin:      [1567, 2616], // центр Hamlet
  dominion:   [1945, 2070], // юго-запад Downtown, у I-397
  hyper:      [1840, 2020], // север Little Cuba
  crossheart: [1925, 1925], // запад Crosstown
  inkomplete: [1870, 1880], // север Rockridge, у Fleeca Field
  twaponya:   [1915, 1800], // центр La Perle
  electric:   [2020, 1745], // центр Stockyard
  blackspot:  [2415, 1980], // север Ocean Beach
  bloodsugar: [1550, 1337], // север Ambrosia
  freedom:    [ 835, 1411], // центр Port Gellhorn
};
SHOPS.forEach((s) => { [s.x, s.y] = POS[s.id]; });
