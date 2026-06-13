const AREAS = [
  "CBD",
  "Orchard",
  "Bugis",
  "Tanjong Pagar",
  "Katong",
  "Tampines",
  "Jurong",
  "Serangoon",
  "Bishan",
  "Punggol",
  "Holland Village"
];

const FILTERS = [
  { id: "near", label: "Near me" },
  { id: "openNow", label: "Open now" },
  { id: "cheap", label: "Cheap eats" },
  { id: "cafe", label: "Cafe" },
  { id: "restaurant", label: "Restaurant" },
  { id: "hawker", label: "Hawker" },
  { id: "dessert", label: "Dessert" },
  { id: "supper", label: "Supper" },
  { id: "dateNight", label: "Date night" },
  { id: "groupDinner", label: "Group dinner" },
  { id: "solo", label: "Solo meal" },
  { id: "aircon", label: "Aircon" },
  { id: "spicy", label: "Spicy" },
  { id: "healthy", label: "Healthy" },
  { id: "hiddenGem", label: "Hidden gem" },
  { id: "chaos", label: "Chaos mode" }
];

const PALETTE = [
  "#ed3f32",
  "#f7ba37",
  "#3d8b5b",
  "#02a6a6",
  "#b14d8e",
  "#6b432f",
  "#f47f3d",
  "#245f73"
];

const FOOD_SPOTS = [
  {
    id: "tian-tian-maxwell",
    name: "Tian Tian Hainanese Chicken Rice",
    area: "CBD",
    cuisine: "Hainanese",
    type: "hawker",
    price: 1,
    dish: "Steamed chicken rice with extra chilli",
    vibe: "Fast, famous, queue-worthy Maxwell lunch energy.",
    why: "It is the safe office-lunch classic when nobody wants to overthink.",
    tags: ["cheap", "hawker", "solo", "groupDinner", "aircon"],
    lat: 1.2802,
    lng: 103.8448,
    hours: [{ start: 10, end: 20 }],
    openLabel: "10am-8pm"
  },
  {
    id: "lau-pa-sat-satay",
    name: "Lau Pa Sat Satay Street",
    area: "CBD",
    cuisine: "Satay",
    type: "hawker",
    price: 2,
    dish: "Mixed satay platter with ketupat",
    vibe: "Neon, smoke, skewers, and after-work crowd noise.",
    why: "The wheel wanted something dramatic enough for visitors and locals.",
    tags: ["hawker", "supper", "groupDinner", "spicy"],
    lat: 1.2806,
    lng: 103.8503,
    hours: [{ start: 19, end: 1 }],
    openLabel: "7pm-1am"
  },
  {
    id: "amoy-noodle-story",
    name: "A Noodle Story Amoy",
    area: "CBD",
    cuisine: "Singapore-style ramen",
    type: "hawker",
    price: 2,
    dish: "Singapore-style ramen with wonton and cha shu",
    vibe: "Precise hawker craft for a solo queue mission.",
    why: "You asked for noodles and the pool had a polished hawker contender.",
    tags: ["hawker", "solo", "hiddenGem"],
    lat: 1.2794,
    lng: 103.8466,
    hours: [{ start: 11, end: 15 }],
    openLabel: "11am-3pm"
  },
  {
    id: "shake-farm-robinson",
    name: "Shake Farm Robinson",
    area: "CBD",
    cuisine: "Protein bowls",
    type: "restaurant",
    price: 2,
    dish: "Pulled beef protein bowl",
    vibe: "Clean, quick, air-conditioned reset between meetings.",
    why: "Healthy was weighted without making the wheel too sensible.",
    tags: ["restaurant", "healthy", "solo", "aircon"],
    lat: 1.2797,
    lng: 103.8497,
    hours: [{ start: 8, end: 20 }],
    openLabel: "8am-8pm"
  },
  {
    id: "nylon-coffee",
    name: "Nylon Coffee Roasters",
    area: "Tanjong Pagar",
    cuisine: "Coffee",
    type: "cafe",
    price: 2,
    dish: "White coffee and a filter to share",
    vibe: "Serious beans, compact space, no wasted motion.",
    why: "The wheel sensed a caffeine-first decision before real food.",
    tags: ["cafe", "hiddenGem", "solo"],
    lat: 1.2765,
    lng: 103.8433,
    hours: [{ start: 8, end: 17 }],
    openLabel: "8am-5pm"
  },
  {
    id: "pantler",
    name: "Pantler",
    area: "Tanjong Pagar",
    cuisine: "Japanese-French pastry",
    type: "dessert",
    price: 3,
    dish: "Dark chocolate delice and iced coffee",
    vibe: "Polished dessert counter for a quiet catch-up.",
    why: "Dessert got enough votes to turn dinner into cake.",
    tags: ["dessert", "cafe", "dateNight", "aircon"],
    lat: 1.2798,
    lng: 103.8439,
    hours: [{ start: 11, end: 19 }],
    openLabel: "11am-7pm"
  },
  {
    id: "burnt-ends",
    name: "Burnt Ends",
    area: "Tanjong Pagar",
    cuisine: "Modern barbecue",
    type: "restaurant",
    price: 4,
    dish: "Sanger and smoked quail egg",
    vibe: "Date-night fire, counter seats, serious smoke.",
    why: "The wheel rolled high on drama and date-night energy.",
    tags: ["restaurant", "dateNight", "aircon", "groupDinner"],
    lat: 1.2807,
    lng: 103.8418,
    hours: [{ start: 12, end: 14 }, { start: 18, end: 23 }],
    openLabel: "Lunch and dinner"
  },
  {
    id: "apiary",
    name: "Apiary",
    area: "Tanjong Pagar",
    cuisine: "Ice cream",
    type: "dessert",
    price: 2,
    dish: "Blue milk ice cream with waffles",
    vibe: "Late-ish dessert stop after Keong Saik wandering.",
    why: "It matched sweet, walkable, and low-commitment.",
    tags: ["dessert", "dateNight", "aircon", "hiddenGem"],
    lat: 1.2801,
    lng: 103.8412,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "merci-marcel-orchard",
    name: "Merci Marcel Orchard",
    area: "Orchard",
    cuisine: "French cafe",
    type: "cafe",
    price: 3,
    dish: "Ravioles de Royans and a spritz",
    vibe: "Sunny brunch table that still feels dressed up.",
    why: "Cafe-hopping mode needed something relaxed but premium.",
    tags: ["cafe", "restaurant", "dateNight", "aircon", "groupDinner"],
    lat: 1.3022,
    lng: 103.8364,
    hours: [{ start: 9, end: 23 }],
    openLabel: "9am-11pm"
  },
  {
    id: "wild-honey-scotts",
    name: "Wild Honey Scotts Square",
    area: "Orchard",
    cuisine: "All-day breakfast",
    type: "restaurant",
    price: 3,
    dish: "Norwegian eggs benedict",
    vibe: "Air-conditioned brunch for slow weekend plans.",
    why: "The wheel leaned into comfort and central convenience.",
    tags: ["restaurant", "cafe", "aircon", "groupDinner"],
    lat: 1.305,
    lng: 103.8327,
    hours: [{ start: 9, end: 21 }],
    openLabel: "9am-9pm"
  },
  {
    id: "lucky-plaza-ayam",
    name: "Lucky Plaza Ayam Penyet",
    area: "Orchard",
    cuisine: "Indonesian",
    type: "hawker",
    price: 1,
    dish: "Ayam penyet with extra sambal",
    vibe: "No-frills Orchard basement comfort with chilli heat.",
    why: "Cheap eats beat mall indecision this round.",
    tags: ["cheap", "hawker", "spicy", "solo", "hiddenGem", "aircon"],
    lat: 1.3041,
    lng: 103.8343,
    hours: [{ start: 11, end: 21 }],
    openLabel: "11am-9pm"
  },
  {
    id: "plain-vanilla-ion",
    name: "Plain Vanilla ION",
    area: "Orchard",
    cuisine: "Bakery cafe",
    type: "cafe",
    price: 2,
    dish: "Cupcake and iced long black",
    vibe: "Central, polished, easy for a two-person catch-up.",
    why: "The wheel wanted dessert without leaving Orchard Road.",
    tags: ["cafe", "dessert", "aircon", "dateNight"],
    lat: 1.304,
    lng: 103.8318,
    hours: [{ start: 10, end: 22 }],
    openLabel: "10am-10pm"
  },
  {
    id: "zam-zam",
    name: "Singapore Zam Zam",
    area: "Bugis",
    cuisine: "Indian Muslim",
    type: "restaurant",
    price: 2,
    dish: "Mutton murtabak and teh tarik",
    vibe: "Old-school, busy, satisfying, best with friends.",
    why: "Group dinner and spice both pointed toward North Bridge Road.",
    tags: ["restaurant", "cheap", "groupDinner", "spicy", "supper"],
    lat: 1.302,
    lng: 103.8582,
    hours: [{ start: 7, end: 23 }],
    openLabel: "7am-11pm"
  },
  {
    id: "mrs-pho",
    name: "Mrs Pho Bugis",
    area: "Bugis",
    cuisine: "Vietnamese",
    type: "restaurant",
    price: 2,
    dish: "Special beef pho with crispy spring rolls",
    vibe: "Casual, lively, and good for rainy-day soup.",
    why: "The wheel picked something comforting but still social.",
    tags: ["restaurant", "groupDinner", "aircon"],
    lat: 1.2989,
    lng: 103.8558,
    hours: [{ start: 11, end: 22 }],
    openLabel: "11am-10pm"
  },
  {
    id: "ah-chew",
    name: "Ah Chew Desserts",
    area: "Bugis",
    cuisine: "Chinese dessert",
    type: "dessert",
    price: 1,
    dish: "Mango sago with pomelo",
    vibe: "Reliable late dessert after Bugis shopping.",
    why: "Dessert and supper filters made a strong case.",
    tags: ["cheap", "dessert", "supper", "groupDinner"],
    lat: 1.2994,
    lng: 103.8555,
    hours: [{ start: 12, end: 0 }],
    openLabel: "12pm-midnight"
  },
  {
    id: "tolido",
    name: "Tolido's Espresso Nook",
    area: "Bugis",
    cuisine: "Cafe brunch",
    type: "cafe",
    price: 2,
    dish: "Rosti with smoked sausage",
    vibe: "Compact brunch favourite with real neighbourhood charm.",
    why: "Cafe mode landed on something that feels earned, not generic.",
    tags: ["cafe", "hiddenGem", "aircon", "solo"],
    lat: 1.3021,
    lng: 103.8607,
    hours: [{ start: 8, end: 18 }],
    openLabel: "8am-6pm"
  },
  {
    id: "328-katong-laksa",
    name: "328 Katong Laksa",
    area: "Katong",
    cuisine: "Laksa",
    type: "hawker",
    price: 1,
    dish: "Laksa with cockles and otah",
    vibe: "Fast, spicy, coconut-rich East Coast staple.",
    why: "Spicy and Singaporean pulled the wheel straight to Katong.",
    tags: ["cheap", "hawker", "spicy", "solo"],
    lat: 1.305,
    lng: 103.9054,
    hours: [{ start: 9, end: 21 }],
    openLabel: "9am-9pm"
  },
  {
    id: "birds-paradise",
    name: "Birds of Paradise",
    area: "Katong",
    cuisine: "Botanical gelato",
    type: "dessert",
    price: 2,
    dish: "White chrysanthemum gelato cone",
    vibe: "Fragrant gelato, tiled shophouse queue, east-side stroll.",
    why: "Dessert mode picked the option with the most weekend texture.",
    tags: ["dessert", "dateNight", "hiddenGem"],
    lat: 1.3068,
    lng: 103.9058,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "chin-mee-chin",
    name: "Chin Mee Chin",
    area: "Katong",
    cuisine: "Kaya toast",
    type: "cafe",
    price: 1,
    dish: "Kaya bun, soft eggs, and kopi",
    vibe: "Old-school kopitiam breakfast with tiled-floor nostalgia.",
    why: "The wheel wanted kopi, kaya, and a proper morning answer.",
    tags: ["cheap", "cafe", "hawker", "solo", "hiddenGem"],
    lat: 1.3057,
    lng: 103.9052,
    hours: [{ start: 8, end: 16 }],
    openLabel: "8am-4pm"
  },
  {
    id: "joo-chiat-zi-char",
    name: "Joo Chiat Place Zi Char",
    area: "Katong",
    cuisine: "Zi char",
    type: "restaurant",
    price: 2,
    dish: "Har cheong gai and sambal kangkong",
    vibe: "Round-table dishes, wok smoke, and noisy satisfaction.",
    why: "Group dinner needed sharing plates and zero ceremony.",
    tags: ["restaurant", "groupDinner", "spicy", "supper"],
    lat: 1.3141,
    lng: 103.9034,
    hours: [{ start: 17, end: 1 }],
    openLabel: "5pm-1am"
  },
  {
    id: "tampines-round-market",
    name: "Tampines Round Market Carrot Cake",
    area: "Tampines",
    cuisine: "Hawker",
    type: "hawker",
    price: 1,
    dish: "Black carrot cake with extra egg",
    vibe: "Heartland breakfast queue, quick and very local.",
    why: "Cheap eats and east-side proximity won the round.",
    tags: ["cheap", "hawker", "solo", "hiddenGem"],
    lat: 1.3547,
    lng: 103.9437,
    hours: [{ start: 7, end: 14 }],
    openLabel: "7am-2pm"
  },
  {
    id: "three-s-a-crowd",
    name: "Three's A Crowd",
    area: "Tampines",
    cuisine: "Waffles and ice cream",
    type: "dessert",
    price: 2,
    dish: "Earl grey ice cream with waffles",
    vibe: "Neighbourhood dessert stop after dinner.",
    why: "The wheel found a sweet East-side backup plan.",
    tags: ["dessert", "cafe", "aircon", "dateNight"],
    lat: 1.3511,
    lng: 103.9408,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "tampines-hub-don",
    name: "Tampines Hub Donburi Bar",
    area: "Tampines",
    cuisine: "Japanese bowls",
    type: "restaurant",
    price: 2,
    dish: "Aburi salmon don",
    vibe: "Air-conditioned, easy, good before a movie or gym class.",
    why: "Convenience and comfort edged out the noisier choices.",
    tags: ["restaurant", "aircon", "solo", "healthy"],
    lat: 1.3524,
    lng: 103.9403,
    hours: [{ start: 11, end: 22 }],
    openLabel: "11am-10pm"
  },
  {
    id: "boon-lay-power",
    name: "Boon Lay Power Nasi Lemak",
    area: "Jurong",
    cuisine: "Nasi lemak",
    type: "hawker",
    price: 1,
    dish: "Chicken wing nasi lemak with sambal",
    vibe: "West-side supper classic, fragrant rice, serious queue.",
    why: "Supper and cheap eats made Jurong the right kind of bold.",
    tags: ["cheap", "hawker", "supper", "spicy", "groupDinner"],
    lat: 1.3455,
    lng: 103.7127,
    hours: [{ start: 17, end: 3 }],
    openLabel: "5pm-3am"
  },
  {
    id: "yuhua-market-fishball",
    name: "Yuhua Village Fishball Noodles",
    area: "Jurong",
    cuisine: "Teochew noodles",
    type: "hawker",
    price: 1,
    dish: "Mee pok dry with chilli",
    vibe: "Morning market comfort in a proper heartland rhythm.",
    why: "The wheel preferred noodles with neighbourhood credibility.",
    tags: ["cheap", "hawker", "spicy", "solo", "hiddenGem"],
    lat: 1.3439,
    lng: 103.7371,
    hours: [{ start: 7, end: 14 }],
    openLabel: "7am-2pm"
  },
  {
    id: "jem-hotpot",
    name: "Jem Hotpot Table",
    area: "Jurong",
    cuisine: "Hotpot",
    type: "restaurant",
    price: 3,
    dish: "Mala soup with beef and handmade noodles",
    vibe: "Air-conditioned group dinner that can absorb opinions.",
    why: "Group mode energy leaked into the standard wheel.",
    tags: ["restaurant", "groupDinner", "aircon", "spicy"],
    lat: 1.3333,
    lng: 103.7437,
    hours: [{ start: 11, end: 23 }],
    openLabel: "11am-11pm"
  },
  {
    id: "chomp-chomp",
    name: "Chomp Chomp BBQ Stingray",
    area: "Serangoon",
    cuisine: "BBQ seafood",
    type: "hawker",
    price: 2,
    dish: "Sambal stingray and sugar cane juice",
    vibe: "Open-air dinner chaos in the best way.",
    why: "The wheel wanted smoke, sambal, and a table full of sides.",
    tags: ["hawker", "groupDinner", "spicy", "supper"],
    lat: 1.3644,
    lng: 103.8665,
    hours: [{ start: 17, end: 0 }],
    openLabel: "5pm-midnight"
  },
  {
    id: "apollo-coffee",
    name: "Apollo Coffee Bar",
    area: "Serangoon",
    cuisine: "Cafe brunch",
    type: "cafe",
    price: 2,
    dish: "Breakfast burger and iced white",
    vibe: "Bright neighbourhood cafe, polished but not precious.",
    why: "Cafe-hopping without going into town was the assignment.",
    tags: ["cafe", "aircon", "dateNight", "hiddenGem"],
    lat: 1.3635,
    lng: 103.8662,
    hours: [{ start: 9, end: 18 }],
    openLabel: "9am-6pm"
  },
  {
    id: "serangoon-garden-rojak",
    name: "Serangoon Garden Rojak",
    area: "Serangoon",
    cuisine: "Rojak",
    type: "hawker",
    price: 1,
    dish: "Rojak with extra you tiao",
    vibe: "Tangy, messy, snack-first hidden gem energy.",
    why: "Chaos mode would have picked this even if you did not ask.",
    tags: ["cheap", "hawker", "hiddenGem", "solo"],
    lat: 1.3647,
    lng: 103.866,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "good-bites-bishan",
    name: "Good Bites",
    area: "Bishan",
    cuisine: "Western cafe",
    type: "cafe",
    price: 2,
    dish: "Tom yum seafood pasta",
    vibe: "Casual aircon cafe for central-north meetups.",
    why: "The wheel saw Bishan and chose a low-friction group option.",
    tags: ["cafe", "restaurant", "aircon", "groupDinner"],
    lat: 1.3522,
    lng: 103.8498,
    hours: [{ start: 11, end: 22 }],
    openLabel: "11am-10pm"
  },
  {
    id: "bishan-kim-san-leng",
    name: "Bishan Kim San Leng Wanton Mee",
    area: "Bishan",
    cuisine: "Wanton noodles",
    type: "hawker",
    price: 1,
    dish: "Char siew wanton mee dry",
    vibe: "Kopitiam comfort near the interchange.",
    why: "Cheap, quick, familiar, and hard to argue with.",
    tags: ["cheap", "hawker", "solo", "hiddenGem"],
    lat: 1.3507,
    lng: 103.8489,
    hours: [{ start: 8, end: 20 }],
    openLabel: "8am-8pm"
  },
  {
    id: "bishan-dessert-bowl",
    name: "Bishan Mango Snow Bowl",
    area: "Bishan",
    cuisine: "Dessert",
    type: "dessert",
    price: 1,
    dish: "Mango shaved ice with sago",
    vibe: "Simple, sweet, cold, and done in twenty minutes.",
    why: "Dessert mode wanted a neighbourhood closer.",
    tags: ["cheap", "dessert", "solo", "aircon"],
    lat: 1.3508,
    lng: 103.8484,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "one-punggol-hawker",
    name: "One Punggol Hawker Centre Nasi Padang",
    area: "Punggol",
    cuisine: "Malay rice",
    type: "hawker",
    price: 1,
    dish: "Beef rendang nasi padang",
    vibe: "New-town hawker comfort with enough seats for a group.",
    why: "The wheel found a hearty Punggol pick without going too far.",
    tags: ["cheap", "hawker", "spicy", "groupDinner"],
    lat: 1.4084,
    lng: 103.9052,
    hours: [{ start: 10, end: 21 }],
    openLabel: "10am-9pm"
  },
  {
    id: "punggol-container-bistro",
    name: "Punggol East Container Bistro",
    area: "Punggol",
    cuisine: "Casual bistro",
    type: "restaurant",
    price: 2,
    dish: "Truffle fries and grilled chicken",
    vibe: "Riverside night air with casual date energy.",
    why: "Date night and open-air supper both pointed northeast.",
    tags: ["restaurant", "dateNight", "groupDinner", "supper"],
    lat: 1.3994,
    lng: 103.9179,
    hours: [{ start: 16, end: 0 }],
    openLabel: "4pm-midnight"
  },
  {
    id: "punggol-kopi",
    name: "Punggol Kopi & Kaya",
    area: "Punggol",
    cuisine: "Kopitiam breakfast",
    type: "cafe",
    price: 1,
    dish: "Kaya toast set with kopi gao",
    vibe: "Heartland breakfast before the day gets loud.",
    why: "The wheel wanted kaya toast confetti to mean something.",
    tags: ["cheap", "cafe", "hawker", "solo"],
    lat: 1.4051,
    lng: 103.9023,
    hours: [{ start: 7, end: 16 }],
    openLabel: "7am-4pm"
  },
  {
    id: "holland-v-xo",
    name: "Holland Village XO Fish Head Bee Hoon",
    area: "Holland Village",
    cuisine: "Fish soup",
    type: "hawker",
    price: 2,
    dish: "XO fish head bee hoon",
    vibe: "White bee hoon, late dinner, loud table talk.",
    why: "The wheel wanted comfort with a bit of Holland Village character.",
    tags: ["hawker", "groupDinner", "supper", "hiddenGem"],
    lat: 1.3115,
    lng: 103.7952,
    hours: [{ start: 11, end: 23 }],
    openLabel: "11am-11pm"
  },
  {
    id: "sunday-folks",
    name: "Sunday Folks",
    area: "Holland Village",
    cuisine: "Dessert cafe",
    type: "dessert",
    price: 2,
    dish: "Earl grey lavender soft serve waffles",
    vibe: "Pretty dessert table for weekend cafe-hopping.",
    why: "Dessert and date night made this the obvious soft landing.",
    tags: ["dessert", "cafe", "dateNight", "aircon"],
    lat: 1.3117,
    lng: 103.7959,
    hours: [{ start: 12, end: 22 }],
    openLabel: "12pm-10pm"
  },
  {
    id: "project-acai-holland",
    name: "Project Acai Holland Village",
    area: "Holland Village",
    cuisine: "Acai bowls",
    type: "cafe",
    price: 2,
    dish: "Original flower bowl",
    vibe: "Cold, bright, healthy enough to reset the group.",
    why: "Healthy filter needed something that still feels like a treat.",
    tags: ["cafe", "healthy", "aircon", "solo"],
    lat: 1.3116,
    lng: 103.7967,
    hours: [{ start: 11, end: 22 }],
    openLabel: "11am-10pm"
  }
];

const STORAGE_KEYS = {
  shortlist: "sgfw-shortlist",
  favourites: "sgfw-favourites",
  removed: "sgfw-removed"
};

const els = {
  areaSelect: document.querySelector("#areaSelect"),
  candidateCount: document.querySelector("#candidateCount"),
  clearFilters: document.querySelector("#clearFilters"),
  closeDialog: document.querySelector("#closeDialog"),
  confettiCanvas: document.querySelector("#confettiCanvas"),
  copyInvite: document.querySelector("#copyInvite"),
  filterGrid: document.querySelector("#filterGrid"),
  goHereButton: document.querySelector("#goHereButton"),
  groupForm: document.querySelector("#groupForm"),
  groupCanvas: document.querySelector("#groupCanvas"),
  groupList: document.querySelector("#groupList"),
  groupPlace: document.querySelector("#groupPlace"),
  groupSpinButton: document.querySelector("#groupSpinButton"),
  groupVotes: document.querySelector("#groupVotes"),
  locationStatus: document.querySelector("#locationStatus"),
  locationToggle: document.querySelector("#locationToggle"),
  modeSummary: document.querySelector("#modeSummary"),
  poolSummary: document.querySelector("#poolSummary"),
  quickResult: document.querySelector("#quickResult"),
  removeButton: document.querySelector("#removeButton"),
  resultDialog: document.querySelector("#resultDialog"),
  resultDish: document.querySelector("#resultDish"),
  resultKicker: document.querySelector("#resultKicker"),
  resultMeta: document.querySelector("#resultMeta"),
  resultName: document.querySelector("#resultName"),
  resultVibe: document.querySelector("#resultVibe"),
  resultWhy: document.querySelector("#resultWhy"),
  roomCode: document.querySelector("#roomCode"),
  saveButton: document.querySelector("#saveButton"),
  shareButton: document.querySelector("#shareButton"),
  shortlistButton: document.querySelector("#shortlistButton"),
  shortlistCanvas: document.querySelector("#shortlistCanvas"),
  shortlistCount: document.querySelector("#shortlistCount"),
  shortlistList: document.querySelector("#shortlistList"),
  shortlistSpinButton: document.querySelector("#shortlistSpinButton"),
  shortlistStatus: document.querySelector("#shortlistStatus"),
  spinAgainButton: document.querySelector("#spinAgainButton"),
  spinButton: document.querySelector("#spinButton"),
  toast: document.querySelector("#toast"),
  wheelCanvas: document.querySelector("#wheelCanvas"),
  wheelContext: document.querySelector("#wheelContext"),
  wheelStatus: document.querySelector("#wheelStatus")
};

const state = {
  activeFilters: new Set(),
  area: "CBD",
  audioCtx: null,
  candidates: [],
  currentResult: null,
  groupAngle: 0,
  groupPlaces: FOOD_SPOTS.filter((place) =>
    ["lau-pa-sat-satay", "zam-zam", "328-katong-laksa", "chomp-chomp", "sunday-folks"].includes(place.id)
  ).map((place, index) => ({ ...place, addedBy: ["Amir", "Mei", "Nat", "Shaun", "Priya"][index], vetoed: false })),
  groupVotes: new Set(["groupDinner"]),
  isSpinning: false,
  lastTickIndex: null,
  locationMode: false,
  locationOutOfRange: false,
  removedIds: new Set(readStoredList(STORAGE_KEYS.removed)),
  savedIds: new Set(readStoredList(STORAGE_KEYS.favourites)),
  shortlistAngle: 0,
  shortlistedIds: new Set(readStoredList(STORAGE_KEYS.shortlist)),
  userLocation: null,
  wheelAngle: 0
};

function init() {
  AREAS.forEach((area) => {
    const option = document.createElement("option");
    option.value = area;
    option.textContent = area;
    els.areaSelect.append(option);
  });

  FILTERS.forEach((filter) => {
    const button = document.createElement("button");
    button.className = "filter-chip";
    button.type = "button";
    button.dataset.filter = filter.id;
    button.textContent = filter.label;
    els.filterGrid.append(button);
  });

  renderGroupVotes();
  bindEvents();
  renderAll();

  window.addEventListener("resize", () => {
    renderWheel();
    renderShortlist();
    resizeConfetti();
  });
  resizeConfetti();
}

function bindEvents() {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  els.areaSelect.addEventListener("change", () => {
    state.area = els.areaSelect.value;
    state.locationMode = false;
    state.locationOutOfRange = false;
    state.activeFilters.delete("near");
    els.locationToggle.checked = false;
    renderAll();
  });

  els.filterGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;

    if (filter === "near" && !state.userLocation) {
      els.locationToggle.checked = true;
      requestLocation();
      return;
    }

    toggleFilter(filter);
  });

  els.clearFilters.addEventListener("click", () => {
    state.activeFilters.clear();
    renderAll();
    showToast("Filters cleared.");
  });

  els.locationToggle.addEventListener("change", () => {
    if (els.locationToggle.checked) {
      requestLocation();
    } else {
      state.locationMode = false;
      state.locationOutOfRange = false;
      state.activeFilters.delete("near");
      renderAll();
    }
  });

  els.spinButton.addEventListener("click", () => spinMainWheel());
  els.spinAgainButton.addEventListener("click", () => {
    closeDialog();
    spinMainWheel();
  });
  els.shortlistSpinButton.addEventListener("click", () => spinShortlistWheel());
  els.groupSpinButton.addEventListener("click", () => spinGroupWheel());

  els.closeDialog.addEventListener("click", closeDialog);
  els.resultDialog.addEventListener("click", (event) => {
    if (event.target === els.resultDialog) closeDialog();
  });

  els.saveButton.addEventListener("click", saveCurrentResult);
  els.shortlistButton.addEventListener("click", shortlistCurrentResult);
  els.shareButton.addEventListener("click", shareCurrentResult);
  els.removeButton.addEventListener("click", removeCurrentResult);

  els.copyInvite.addEventListener("click", copyInvite);
  els.groupForm.addEventListener("submit", addGroupPlace);
}

function switchView(viewName) {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-active", view.id === `view-${viewName}`);
  });
  renderShortlist();
}

function toggleFilter(filter) {
  if (state.activeFilters.has(filter)) {
    state.activeFilters.delete(filter);
  } else {
    if (filter === "chaos") {
      state.activeFilters.clear();
    }
    state.activeFilters.add(filter);
  }
  renderAll();
}

function requestLocation() {
  if (!navigator.geolocation) {
    state.locationMode = false;
    state.activeFilters.delete("near");
    els.locationToggle.checked = false;
    renderAll();
    showToast("Location is not available in this browser. Manual areas are active.");
    return;
  }

  els.locationStatus.textContent = "Asking for location permission...";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      state.userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };
      const closest = Math.min(...FOOD_SPOTS.map((place) => distanceKm(state.userLocation, place)));
      state.locationOutOfRange = closest > 50;
      state.locationMode = !state.locationOutOfRange;
      if (state.locationMode) {
        state.activeFilters.add("near");
        showToast("Nearby wheel updated.");
      } else {
        state.activeFilters.delete("near");
        els.locationToggle.checked = false;
        showToast("Location is outside Singapore range. Falling back to manual areas.");
      }
      renderAll();
    },
    () => {
      state.locationMode = false;
      state.locationOutOfRange = false;
      state.activeFilters.delete("near");
      els.locationToggle.checked = false;
      renderAll();
      showToast("Location permission denied. Manual area selection is active.");
    },
    {
      enableHighAccuracy: true,
      timeout: 9000,
      maximumAge: 60000
    }
  );
}

function renderAll() {
  state.candidates = resolveCandidates();
  renderFilterButtons();
  renderSummaries();
  renderWheel();
  renderShortlist();
  renderGroupList();
  renderGroupWheel();
}

function resolveCandidates() {
  let base = FOOD_SPOTS.filter((place) => !state.removedIds.has(place.id));
  const filters = Array.from(state.activeFilters);

  if (state.activeFilters.has("chaos")) {
    return shuffle(base).slice(0, Math.min(18, base.length));
  }

  if (state.locationMode && state.userLocation) {
    base = base
      .map(withDistance)
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .filter((place, index) => place.distanceKm <= 12 || index < 12);
  } else {
    base = base.filter((place) => place.area === state.area);
  }

  const filtered = base.filter((place) => matchesFilters(place, filters));
  if (filtered.length >= 2 || filters.length === 0) return filtered;
  return base.slice(0, Math.max(2, base.length));
}

function matchesFilters(place, filters) {
  return filters.every((filter) => {
    if (filter === "near" || filter === "chaos") return true;
    if (filter === "openNow") return isOpenNow(place);
    if (filter === "cheap") return place.price <= 1 || place.tags.includes("cheap");
    if (["cafe", "restaurant", "hawker", "dessert", "supper"].includes(filter)) {
      return place.type === filter || place.tags.includes(filter);
    }
    return place.tags.includes(filter);
  });
}

function withDistance(place) {
  if (!state.userLocation) return place;
  const distance = distanceKm(state.userLocation, place);
  return {
    ...place,
    distanceKm: distance,
    travelMins: estimateTravelMins(distance)
  };
}

function renderFilterButtons() {
  els.filterGrid.querySelectorAll(".filter-chip").forEach((button) => {
    button.classList.toggle("is-active", state.activeFilters.has(button.dataset.filter));
  });
}

function renderSummaries() {
  const count = state.candidates.length;
  const poolLabel = count === 1 ? "1 place" : `${count} places`;
  els.candidateCount.textContent = poolLabel;
  els.poolSummary.textContent = poolLabel;
  els.shortlistCount.textContent = state.shortlistedIds.size;
  els.areaSelect.value = state.area;
  els.areaSelect.disabled = state.locationMode;
  els.spinButton.disabled = state.isSpinning || state.candidates.length < 2;

  if (state.activeFilters.has("chaos")) {
    els.modeSummary.textContent = "Chaos";
    els.wheelContext.textContent = "All Singapore areas";
    els.wheelStatus.textContent = "Chaos mode is loaded with every non-removed Singapore pick.";
  } else if (state.locationMode) {
    els.modeSummary.textContent = "Nearby";
    els.wheelContext.textContent = "Nearby picks";
    els.locationStatus.textContent = "Using your approximate location for nearby Singapore picks.";
    els.wheelStatus.textContent = "Nearby food spots are weighted by distance and your filters.";
  } else {
    els.modeSummary.textContent = "Manual";
    els.wheelContext.textContent = `${state.area} area`;
    els.locationStatus.textContent = state.locationOutOfRange
      ? "Your location appears outside Singapore. Manual areas are active."
      : "Manual area selection is active.";
    els.wheelStatus.textContent = state.candidates.length
      ? `${state.area} is ready. Add filters or spin now.`
      : `No active ${state.area} picks. Clear filters or switch area.`;
  }
}

function renderWheel() {
  drawWheel(els.wheelCanvas, state.candidates, state.wheelAngle, {
    emptyLabel: "Pick area",
    innerLabel: "Singapore"
  });
}

function renderShortlist() {
  const places = getShortlistedPlaces();
  els.shortlistList.innerHTML = "";
  els.shortlistCount.textContent = places.length;
  els.shortlistSpinButton.disabled = places.length < 2 || state.isSpinning;
  els.shortlistStatus.textContent = places.length < 2
    ? "Add at least two places to unlock this wheel."
    : `${places.length} contenders ready for the final spin.`;

  if (!places.length) {
    const empty = document.createElement("p");
    empty.className = "panel-note";
    empty.textContent = "Shortlisted places will appear here.";
    els.shortlistList.append(empty);
  }

  places.forEach((place) => {
    els.shortlistList.append(placeRow(place, [
      {
        label: "x",
        title: "Remove from shortlist",
        onClick: () => {
          state.shortlistedIds.delete(place.id);
          writeStoredList(STORAGE_KEYS.shortlist, state.shortlistedIds);
          renderShortlist();
          showToast("Removed from shortlist.");
        }
      }
    ]));
  });

  drawWheel(els.shortlistCanvas, places, state.shortlistAngle, {
    emptyLabel: "Shortlist",
    innerLabel: "Final"
  });
}

function renderGroupVotes() {
  els.groupVotes.innerHTML = "";
  FILTERS.filter((filter) =>
    ["cheap", "cafe", "hawker", "dessert", "supper", "dateNight", "groupDinner", "spicy"].includes(filter.id)
  ).forEach((filter) => {
    const button = document.createElement("button");
    button.className = "vote-chip";
    button.type = "button";
    button.textContent = filter.label;
    button.classList.toggle("is-active", state.groupVotes.has(filter.id));
    button.addEventListener("click", () => {
      if (state.groupVotes.has(filter.id)) {
        state.groupVotes.delete(filter.id);
      } else {
        state.groupVotes.add(filter.id);
      }
  renderGroupVotes();
  renderGroupList();
  renderGroupWheel();
    });
    els.groupVotes.append(button);
  });
}

function renderGroupList() {
  els.groupList.innerHTML = "";
  const places = groupCandidates();
  if (!places.length) {
    const empty = document.createElement("p");
    empty.className = "panel-note";
    empty.textContent = "Everything is vetoed. Add a place or unveto one.";
    els.groupList.append(empty);
    return;
  }

  state.groupPlaces.forEach((place) => {
    const row = placeRow(place, [
      {
        label: place.vetoed ? "+" : "-",
        title: place.vetoed ? "Undo veto" : "Veto place",
        onClick: () => {
          place.vetoed = !place.vetoed;
          renderGroupList();
          showToast(place.vetoed ? "Place vetoed." : "Veto removed.");
        }
      }
    ]);
    if (place.vetoed) row.style.opacity = "0.46";
    els.groupList.append(row);
  });
}

function renderGroupWheel() {
  const places = groupCandidates();
  els.groupSpinButton.disabled = state.isSpinning || places.length < 2;
  drawWheel(els.groupCanvas, places, state.groupAngle, {
    emptyLabel: "Group",
    innerLabel: "Shared"
  });
}

function placeRow(place, actions) {
  const row = document.createElement("div");
  row.className = "place-row";

  const copy = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = place.name;
  const meta = document.createElement("span");
  meta.textContent = `${place.area} - ${place.cuisine} - ${priceLabel(place.price)}`;
  copy.append(title, meta);

  const actionWrap = document.createElement("div");
  actionWrap.className = "row-actions";
  actions.forEach((action) => {
    const button = document.createElement("button");
    button.className = "icon-button";
    button.type = "button";
    button.title = action.title;
    button.textContent = action.label;
    button.addEventListener("click", action.onClick);
    actionWrap.append(button);
  });

  row.append(copy, actionWrap);
  return row;
}

function spinMainWheel() {
  if (state.isSpinning || state.candidates.length < 2) return;
  spinWheel({
    canvas: els.wheelCanvas,
    places: state.candidates,
    getAngle: () => state.wheelAngle,
    setAngle: (angle) => {
      state.wheelAngle = angle;
      renderWheel();
    },
    button: els.spinButton,
    label: "The wheel says",
    onComplete: (place) => showResult(place, "The wheel says")
  });
}

function spinShortlistWheel() {
  const places = getShortlistedPlaces();
  if (state.isSpinning || places.length < 2) return;
  spinWheel({
    canvas: els.shortlistCanvas,
    places,
    getAngle: () => state.shortlistAngle,
    setAngle: (angle) => {
      state.shortlistAngle = angle;
      renderShortlist();
    },
    button: els.shortlistSpinButton,
    label: "Shortlist final",
    onComplete: (place) => showResult(place, "Shortlist final")
  });
}

function spinGroupWheel() {
  const places = groupCandidates();
  if (state.isSpinning || places.length < 2) {
    showToast("Group wheel needs at least two active places.");
    return;
  }
  spinWheel({
    canvas: els.groupCanvas,
    places,
    getAngle: () => state.groupAngle,
    setAngle: (angle) => {
      state.groupAngle = angle;
      drawWheel(els.groupCanvas, places, state.groupAngle, {
        emptyLabel: "Group",
        innerLabel: "Shared"
      });
    },
    button: els.groupSpinButton,
    label: "Group wheel says",
    onComplete: (place) => {
      showResult(place, "Group wheel says");
    }
  });
}

function spinWheel({ places, getAngle, setAngle, button, label, onComplete }) {
  if (!places.length) return;
  state.isSpinning = true;
  state.lastTickIndex = null;
  button?.classList.add("is-spinning");
  button && (button.disabled = true);
  els.spinButton.disabled = true;
  els.shortlistSpinButton.disabled = true;
  ensureAudio();

  const selectedIndex = pickWeightedIndex(places);
  const startAngle = getAngle();
  const segment = (Math.PI * 2) / places.length;
  const desiredRotation = normalizeAngle(-Math.PI / 2 - (selectedIndex + 0.5) * segment);
  const delta = normalizeAngle(desiredRotation - normalizeAngle(startAngle));
  const targetAngle = startAngle + delta + (Math.PI * 2) * (5 + Math.floor(Math.random() * 3));
  const duration = 4700 + Math.random() * 1400;
  const startedAt = performance.now();

  els.wheelStatus.textContent = "The wheel is spinning through the shortlist of cravings...";
  softVibrate(22);

  const frame = (now) => {
    const elapsed = now - startedAt;
    const progress = Math.min(elapsed / duration, 1);
    const eased = suspenseEase(progress);
    const wobble = progress > 0.84 ? Math.sin(progress * 90) * (1 - progress) * 0.045 : 0;
    const angle = startAngle + (targetAngle - startAngle) * eased + wobble;
    setAngle(angle);

    const pointerIndex = segmentIndexAtPointer(angle, places.length);
    if (pointerIndex !== state.lastTickIndex) {
      state.lastTickIndex = pointerIndex;
      playTick(progress);
    }

    if (progress > 0.72 && progress < 0.9) {
      els.wheelStatus.textContent = "Slowing down... this is where the table gets quiet.";
    } else if (progress >= 0.9) {
      els.wheelStatus.textContent = "Almost there...";
    }

    if (progress < 1) {
      requestAnimationFrame(frame);
      return;
    }

    setAngle(normalizeAngle(targetAngle));
    state.isSpinning = false;
    button?.classList.remove("is-spinning");
    if (button) button.disabled = false;
    renderAll();
    softVibrate([24, 35, 36]);
    launchConfetti();
    onComplete({ ...places[selectedIndex] }, label);
  };

  requestAnimationFrame(frame);
}

function drawWheel(canvas, places, rotation, options = {}) {
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const cssSize = Math.max(240, Math.round(Math.min(rect.width || canvas.width, rect.height || canvas.height)));
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(cssSize * dpr) || canvas.height !== Math.round(cssSize * dpr)) {
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssSize, cssSize);

  const cx = cssSize / 2;
  const cy = cssSize / 2;
  const radius = cssSize * 0.48;
  const innerRadius = cssSize * 0.18;
  const entries = places.length ? places.slice(0, 18) : [];

  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#17120f";
  ctx.fill();

  if (!entries.length) {
    ctx.fillStyle = "#f7ba37";
    ctx.font = `800 ${cssSize * 0.065}px Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(options.emptyLabel || "No places", 0, -6);
    ctx.fillStyle = "rgba(255, 250, 241, 0.78)";
    ctx.font = `700 ${cssSize * 0.034}px Inter, sans-serif`;
    ctx.fillText("Adjust filters", 0, cssSize * 0.055);
    ctx.restore();
    return;
  }

  const segment = (Math.PI * 2) / entries.length;

  entries.forEach((place, index) => {
    const start = rotation + index * segment;
    const end = start + segment;
    const color = PALETTE[index % PALETTE.length];

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 250, 241, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    const mid = start + segment / 2;
    ctx.rotate(mid);
    ctx.translate(radius * 0.62, 0);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "#fffaf1";
    ctx.font = `900 ${Math.max(11, cssSize * 0.026)}px Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    wrapCanvasText(ctx, shortWheelLabel(place.name), 0, 0, radius * 0.36, cssSize * 0.032);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.lineWidth = cssSize * 0.026;
  ctx.strokeStyle = "#fffaf1";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, innerRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#17120f";
  ctx.fill();
  ctx.lineWidth = cssSize * 0.01;
  ctx.strokeStyle = "#f7ba37";
  ctx.stroke();

  ctx.fillStyle = "#fffaf1";
  ctx.font = `900 ${cssSize * 0.05}px Fraunces, Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(options.innerLabel || "Spin", 0, -cssSize * 0.012);
  ctx.fillStyle = "#f7ba37";
  ctx.font = `800 ${cssSize * 0.026}px Inter, sans-serif`;
  ctx.fillText(`${entries.length} picks`, 0, cssSize * 0.055);
  ctx.restore();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);

  const start = y - ((lines.length - 1) * lineHeight) / 2;
  lines.slice(0, 3).forEach((line, index) => {
    ctx.fillText(line, x, start + index * lineHeight);
  });
}

function showResult(place, kicker) {
  const resolved = place.distanceKm ? place : state.locationMode && state.userLocation ? withDistance(place) : place;
  state.currentResult = resolved;
  els.resultKicker.textContent = kicker;
  els.resultName.textContent = resolved.name;
  els.resultDish.textContent = resolved.dish;
  els.resultVibe.textContent = resolved.vibe;
  els.resultWhy.textContent = resolved.why;
  els.goHereButton.href = mapsUrl(resolved);
  els.saveButton.textContent = state.savedIds.has(resolved.id) ? "Saved" : "Save";
  els.shortlistButton.textContent = state.shortlistedIds.has(resolved.id) ? "Shortlisted" : "Shortlist";
  els.resultMeta.innerHTML = "";

  [
    resolved.area,
    resolved.cuisine,
    priceLabel(resolved.price),
    isOpenNow(resolved) ? `Open now (${resolved.openLabel})` : `Hours ${resolved.openLabel}`,
    resolved.distanceKm ? `${resolved.distanceKm.toFixed(1)} km` : null,
    resolved.travelMins ? `${resolved.travelMins} min est.` : null
  ].filter(Boolean).forEach((text) => {
    const pill = document.createElement("span");
    pill.className = "meta-pill";
    pill.textContent = text;
    els.resultMeta.append(pill);
  });

  if (typeof els.resultDialog.showModal === "function") {
    els.resultDialog.showModal();
  } else {
    els.resultDialog.setAttribute("open", "");
  }
}

function closeDialog() {
  if (els.resultDialog.open && typeof els.resultDialog.close === "function") {
    els.resultDialog.close();
  } else {
    els.resultDialog.removeAttribute("open");
  }
}

function saveCurrentResult() {
  const place = state.currentResult;
  if (!place) return;
  state.savedIds.add(place.id);
  writeStoredList(STORAGE_KEYS.favourites, state.savedIds);
  els.saveButton.textContent = "Saved";
  showToast("Saved to favourites.");
}

function shortlistCurrentResult() {
  const place = state.currentResult;
  if (!place) return;
  state.shortlistedIds.add(place.id);
  writeStoredList(STORAGE_KEYS.shortlist, state.shortlistedIds);
  els.shortlistButton.textContent = "Shortlisted";
  renderShortlist();
  showToast("Added to shortlist.");
}

async function shareCurrentResult() {
  const place = state.currentResult;
  if (!place) return;
  const text = `Singapore Food Wheel picked ${place.name} in ${place.area}. Order: ${place.dish}.`;
  try {
    if (navigator.share) {
      await navigator.share({ title: "Singapore Food Wheel pick", text, url: mapsUrl(place) });
    } else {
      await navigator.clipboard.writeText(`${text} ${mapsUrl(place)}`);
      showToast("Pick copied to clipboard.");
    }
  } catch {
    showToast("Share cancelled.");
  }
}

function removeCurrentResult() {
  const place = state.currentResult;
  if (!place || place.id.startsWith("group-custom")) return;
  state.removedIds.add(place.id);
  state.shortlistedIds.delete(place.id);
  writeStoredList(STORAGE_KEYS.removed, state.removedIds);
  writeStoredList(STORAGE_KEYS.shortlist, state.shortlistedIds);
  closeDialog();
  renderAll();
  showToast("Removed from future spins.");
}

function addGroupPlace(event) {
  event.preventDefault();
  const value = els.groupPlace.value.trim();
  if (!value) return;

  state.groupPlaces.unshift({
    id: `group-custom-${Date.now()}`,
    name: titleCase(value),
    area: state.area,
    cuisine: "Friend pick",
    type: "restaurant",
    price: 2,
    dish: "Ask the friend who added it",
    vibe: "Crowd-sourced wildcard for this room.",
    why: "A friend added it to the shared wheel.",
    tags: Array.from(state.groupVotes),
    lat: 1.3521,
    lng: 103.8198,
    hours: [{ start: 9, end: 23 }],
    openLabel: "Room pick",
    addedBy: "You",
    vetoed: false
  });
  els.groupPlace.value = "";
  renderGroupList();
  showToast("Added to the shared wheel.");
}

async function copyInvite() {
  const invite = `${location.origin}${location.pathname}#room=${els.roomCode.textContent}`;
  try {
    await navigator.clipboard.writeText(invite);
    showToast("Group invite copied.");
  } catch {
    showToast("Invite code: " + els.roomCode.textContent);
  }
}

function groupCandidates() {
  const activeVotes = Array.from(state.groupVotes);
  const available = state.groupPlaces.filter((place) => !place.vetoed);
  const voted = available.filter((place) => activeVotes.every((vote) => matchesFilters(place, [vote])));
  return voted.length >= 2 ? voted : available;
}

function getShortlistedPlaces() {
  return FOOD_SPOTS
    .filter((place) => state.shortlistedIds.has(place.id) && !state.removedIds.has(place.id))
    .map((place) => (state.locationMode && state.userLocation ? withDistance(place) : place));
}

function pickWeightedIndex(places) {
  const weights = places.map((place) => {
    let weight = 1;
    if (state.activeFilters.has("chaos")) weight += place.tags.includes("hiddenGem") ? 1.6 : Math.random() * 1.4;
    if (state.locationMode && place.distanceKm) weight += Math.max(0, 2.5 - place.distanceKm / 2);
    if (isOpenNow(place)) weight += 0.35;
    return weight;
  });
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let cursor = Math.random() * total;
  for (let index = 0; index < weights.length; index += 1) {
    cursor -= weights[index];
    if (cursor <= 0) return index;
  }
  return places.length - 1;
}

function segmentIndexAtPointer(rotation, count) {
  const segment = (Math.PI * 2) / count;
  const relative = normalizeAngle(-Math.PI / 2 - rotation);
  return Math.floor(relative / segment);
}

function suspenseEase(t) {
  if (t < 0.62) return 1 - Math.pow(1 - t / 0.62, 3) * 0.58;
  const tail = (t - 0.62) / 0.38;
  return 0.42 + (1 - Math.pow(1 - tail, 4)) * 0.58;
}

function normalizeAngle(angle) {
  const twoPi = Math.PI * 2;
  return ((angle % twoPi) + twoPi) % twoPi;
}

function ensureAudio() {
  if (!state.audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) state.audioCtx = new AudioContext();
  }
  state.audioCtx?.resume?.();
}

function playTick(progress = 0) {
  if (!state.audioCtx) return;
  const ctx = state.audioCtx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const pitch = 720 - progress * 220 + Math.random() * 45;
  osc.type = "triangle";
  osc.frequency.setValueAtTime(pitch, ctx.currentTime);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045 + progress * 0.035);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.09);
  if (progress > 0.78) softVibrate(6);
}

function softVibrate(pattern) {
  if ("vibrate" in navigator) navigator.vibrate(pattern);
}

function launchConfetti() {
  const canvas = els.confettiCanvas;
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 90 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 100,
    y: window.innerHeight * 0.3 + Math.random() * 80,
    vx: (Math.random() - 0.5) * 8,
    vy: -Math.random() * 8 - 3,
    gravity: 0.19 + Math.random() * 0.08,
    spin: Math.random() * Math.PI,
    spinSpeed: (Math.random() - 0.5) * 0.24,
    size: 8 + Math.random() * 12,
    life: 90 + Math.random() * 38,
    type: ["chilli", "kopi", "noodle", "toast"][Math.floor(Math.random() * 4)],
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)]
  }));

  const animate = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.spin += particle.spinSpeed;
      particle.life -= 1;
      drawConfettiShape(ctx, particle);
    });

    if (particles.some((particle) => particle.life > 0 && particle.y < window.innerHeight + 40)) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  };

  animate();
}

function drawConfettiShape(ctx, particle) {
  if (particle.life <= 0) return;
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.spin);
  ctx.globalAlpha = Math.min(1, particle.life / 30);

  if (particle.type === "chilli") {
    ctx.fillStyle = "#ed3f32";
    ctx.beginPath();
    ctx.ellipse(0, 0, particle.size * 0.28, particle.size, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#3d8b5b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -particle.size * 0.9);
    ctx.quadraticCurveTo(4, -particle.size * 1.2, 9, -particle.size);
    ctx.stroke();
  } else if (particle.type === "kopi") {
    ctx.fillStyle = "#6b432f";
    ctx.fillRect(-particle.size * 0.55, -particle.size * 0.32, particle.size, particle.size * 0.7);
    ctx.strokeStyle = "#fffaf1";
    ctx.lineWidth = 2;
    ctx.strokeRect(-particle.size * 0.55, -particle.size * 0.32, particle.size, particle.size * 0.7);
  } else if (particle.type === "noodle") {
    ctx.strokeStyle = "#f7ba37";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-particle.size, 0);
    ctx.bezierCurveTo(-particle.size * 0.5, -particle.size, particle.size * 0.3, particle.size, particle.size, 0);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#f2b75e";
    ctx.fillRect(-particle.size * 0.55, -particle.size * 0.38, particle.size * 1.1, particle.size * 0.78);
    ctx.fillStyle = "#3d8b5b";
    ctx.fillRect(-particle.size * 0.38, -particle.size * 0.2, particle.size * 0.76, particle.size * 0.38);
  }

  ctx.restore();
}

function resizeConfetti() {
  const dpr = window.devicePixelRatio || 1;
  els.confettiCanvas.width = Math.round(window.innerWidth * dpr);
  els.confettiCanvas.height = Math.round(window.innerHeight * dpr);
  const ctx = els.confettiCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function distanceKm(a, b) {
  const earthKm = 6371;
  const dLat = degToRad(b.lat - a.lat);
  const dLng = degToRad(b.lng - a.lng);
  const lat1 = degToRad(a.lat);
  const lat2 = degToRad(b.lat);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
  return earthKm * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function degToRad(deg) {
  return deg * (Math.PI / 180);
}

function estimateTravelMins(distance) {
  return Math.max(6, Math.round(8 + distance * 4.5));
}

function isOpenNow(place) {
  const hour = Number(new Intl.DateTimeFormat("en-SG", {
    timeZone: "Asia/Singapore",
    hour: "2-digit",
    hour12: false
  }).format(new Date())) % 24;

  return place.hours.some(({ start, end }) => {
    if (start === end) return true;
    if (end > start) return hour >= start && hour < end;
    return hour >= start || hour < end;
  });
}

function priceLabel(price) {
  return "$".repeat(price || 2);
}

function mapsUrl(place) {
  const query = encodeURIComponent(`${place.name} ${place.area} Singapore`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function readStoredList(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredList(key, set) {
  localStorage.setItem(key, JSON.stringify(Array.from(set)));
}

function shortWheelLabel(name) {
  return name
    .replace("Singapore ", "")
    .replace("Hainanese ", "")
    .replace("Holland Village ", "Holland V ")
    .replace("Tampines ", "")
    .replace("Tanjong Pagar ", "")
    .replace("Bishan ", "")
    .replace("Punggol ", "");
}

function titleCase(value) {
  return value.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
}

init();
