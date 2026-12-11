export const CANVAS_W = 1280;
export const CANVAS_H = 720;

export const STORAGE_KEY = 'paws_vs_pixels_v1';

// Playable floor rectangle (Griff moves smoothly inside and slides along furniture colliders)
export const ARENA_BOUNDS = {
  minX: 250,
  maxX: 1055,
  minY: 345,
  maxY: 675,
};

// Smooth rounded-box furniture colliders (kept slightly inset so Griff can snuggle right up to laps & props)
export const FURNITURE_COLLIDERS = [
  // Bottom-left foreground L-sectional ottoman / chaise
  { id: 'chaise', x: 60, y: 530, w: 470, h: 195, r: 28 },
  // Left sofa back cushion strip behind Marcus & Dave
  { id: 'leftSofa', x: 70, y: 345, w: 235, h: 215, r: 24 },
  // Back-center armchair (Greg)
  { id: 'gregChair', x: 580, y: 295, w: 185, h: 105, r: 20 },
  // Fireplace hearth corner (upper-right)
  { id: 'fireplace', x: 805, y: 270, w: 265, h: 95, r: 18 },
  // Bottom-right navy armchair (Alan)
  { id: 'alanChair', x: 985, y: 420, w: 290, h: 255, r: 28 },
];

// Rug boundary for subtle traction feel (center carpet)
export const RUG_BOUNDS = {
  minX: 525,
  maxX: 935,
  minY: 390,
  maxY: 685,
};

export const GRIFF_START = { x: 645, y: 505 };

// Exact cast inspired by the photograph
export const GUYS_CONFIG = [
  {
    id: 'dave',
    name: 'DAVE',
    subtitle: 'Phone Scroller',
    seatX: 195,
    seatY: 465,
    facing: 0.25,
    petZone: { x: 355, y: 488, r: 52 },
    prop: {
      id: 'pillow',
      label: 'Tan Pillow',
      x: 295,
      y: 475,
      r: 36,
      actionText: 'PILLOW BOUNCE!',
      points: 250,
    },
    screenColor: '#43d9ff',
    shirtColor: '#252a34',
    pantsColor: '#1f2937',
    skinColor: '#e8b89a',
    hairColor: '#5c5856',
    hasGlasses: true,
    hasBeard: true,
    device: 'phone',
    tranceRate: 13.5,
    shieldMax: 1,
    lines: {
      bark: ['Whoa! My phone!', 'Not the TikToks!', 'Hey Griff!!'],
      prop: ['My pillow!', 'Phone went flying!'],
      pet: ['Okay okay, belly rubs!', 'Who’s a good boy?!'],
      parry: ['WAIT—SLACK?!', 'Why did that hit me?!'],
    },
  },
  {
    id: 'marcus',
    name: 'MARCUS',
    subtitle: 'Cap & Loose Mouse',
    seatX: 375,
    seatY: 362,
    facing: 0.55,
    petZone: { x: 465, y: 418, r: 52 },
    prop: {
      id: 'mouse',
      label: 'Couch Mouse',
      x: 372,
      y: 446,
      r: 34,
      actionText: 'CURSOR LOST!',
      points: 250,
    },
    screenColor: '#6ce5ff',
    shirtColor: '#6d3038',
    pantsColor: '#a89677',
    skinColor: '#e1aa88',
    hairColor: '#262120',
    hasCap: true,
    hasBeard: true,
    hasTattoo: true,
    device: 'laptop',
    tranceRate: 15.0,
    shieldMax: 1,
    lines: {
      bark: ['Bro, mid-match!', 'Stop nudging my elbow!'],
      prop: ['MY MOUSE!!', 'Where did my cursor go?!'],
      pet: ['Alright, ear scratches!', 'Good boy, Marcus approves!'],
      parry: ['PING SPIKE?!', 'Blocked by fur!'],
    },
  },
  {
    id: 'greg',
    name: 'GREG',
    subtitle: 'Plaid Focus Boss',
    seatX: 675,
    seatY: 342,
    facing: Math.PI / 2,
    petZone: { x: 675, y: 432, r: 54 },
    prop: {
      id: 'blanket',
      label: 'Plaid Blanket',
      x: 615,
      y: 398,
      r: 36,
      actionText: 'BLANKET YOINK!',
      points: 300,
    },
    screenColor: '#7be3ff',
    shirtColor: '#5c6670',
    pantsColor: '#ad8858',
    skinColor: '#e5b394',
    hairColor: '#48403c',
    hasGlasses: true,
    hasBeard: false,
    device: 'laptop',
    tranceRate: 14.5,
    shieldMax: 2, // Needs Super Bork, blanket tug, or 2 hits!
    lines: {
      bark: ['Hold on, compiling...', 'Shield cracked!'],
      prop: ['Hey, my cozy plaid!', 'Cold ankles!'],
      pet: ['Fine, break time!', 'Best coworker ever!'],
      parry: ['Production alert?!', 'Ow, my focus!'],
    },
  },
  {
    id: 'alan',
    name: 'ALAN',
    subtitle: 'RGB Powerhouse',
    seatX: 1055,
    seatY: 485,
    facing: Math.PI - 0.18,
    petZone: { x: 925, y: 492, r: 54 },
    prop: {
      id: 'powerCord',
      label: 'Tangled Power Cord',
      x: 845,
      y: 552,
      r: 42,
      actionText: 'UNPLUGGED!!',
      points: 500,
    },
    screenColor: '#00f0ff',
    shirtColor: '#363b36',
    pantsColor: '#1d2b44',
    skinColor: '#eab89b',
    hairColor: '#4a372a',
    hasGlasses: true,
    hasCollar: true,
    device: 'rgbLaptop',
    tranceRate: 16.5,
    shieldMax: 1,
    lines: {
      bark: ['My RGB aura!!', 'Don’t touch the rig!'],
      prop: ['NOT MY CHARGER!!', 'BATTERY AT 2%!!'],
      pet: ['Okay, GG, good pup!', 'Worth the battery drain!'],
      parry: ['CRITICAL BUG?!', 'RGB shorted out!'],
    },
  },
];

// Interactive room props (non-guy-specific)
export const ROOM_PROPS = {
  stockings: { x: 880, y: 342, r: 62, cooldown: 9.5 },
  router: { x: 950, y: 342, r: 58, chargeInterval: 13.0 },
  backpack: { x: 935, y: 632, r: 44, cooldown: 14.0 },
  archway: { x: 268, y: 348, r: 62 },
};

export const SCORES = {
  barkDisrupt: 100,
  superBorkHit: 200,
  propPillow: 250,
  propMouse: 250,
  propBlanket: 300,
  propUnplug: 500,
  parry: 400,
  groupChatIntercept: 550,
  roombaAssist: 600,
  routerReboot: 500,
  hallwaySecret: 1000,
  treat: 200,
  tennisBall: 450,
  goldenBone: 750,
  petBurst: 350,
  snuggleCrit: 450,
  christmasMiracle: 2500,
  zoomiesOrb: 150,
};

export const LEVELS = [
  {
    id: 1,
    name: 'Cozy Scrolling',
    subtitle: 'Break the screen trance & score belly rubs',
    duration: 65,
    targetScore: 3500,
    starThresholds: [3500, 5000, 6800],
    notifInterval: 4.2,
    notifSpeed: 155,
    roombaCount: 0,
    routerActive: false,
    groupChatActive: false,
    secretEyesActive: false,
    tranceMult: 0.9,
    bossMode: false,
    tvBanner: 'CHILL LAN NIGHT',
  },
  {
    id: 2,
    name: 'The Roomba Awakens',
    subtitle: 'Watch the dark archway & shake stockings for treats',
    duration: 70,
    targetScore: 7500,
    starThresholds: [7500, 10500, 13500],
    notifInterval: 3.4,
    notifSpeed: 178,
    roombaCount: 1,
    roombaSpeed: 122,
    routerActive: false,
    groupChatActive: false,
    secretEyesActive: true,
    tranceMult: 1.0,
    bossMode: false,
    tvBanner: 'ROOMBA LOOSE!',
  },
  {
    id: 3,
    name: 'Wi-Fi Overdrive',
    subtitle: 'Bark the router under the TV before it syncs the room',
    duration: 75,
    targetScore: 12000,
    starThresholds: [12000, 16500, 21000],
    notifInterval: 2.9,
    notifSpeed: 195,
    roombaCount: 1,
    roombaSpeed: 142,
    routerActive: true,
    groupChatActive: false,
    secretEyesActive: true,
    tranceMult: 1.12,
    bossMode: false,
    tvBanner: 'WIFI OVERCLOCK',
  },
  {
    id: 4,
    name: 'All-Hands Crunch',
    subtitle: 'Intercept Group Chat arcs flying across the rug',
    duration: 80,
    targetScore: 18000,
    starThresholds: [18000, 23500, 29000],
    notifInterval: 2.5,
    notifSpeed: 215,
    roombaCount: 1,
    roombaSpeed: 162,
    routerActive: true,
    groupChatActive: true,
    secretEyesActive: true,
    tranceMult: 1.24,
    bossMode: false,
    tvBanner: 'ALL-HANDS CRUNCH',
  },
  {
    id: 5,
    name: 'P0 Christmas Outage',
    subtitle: 'Dual Roombas, Hyper-Focus & total holiday chaos!',
    duration: 85,
    targetScore: 25000,
    starThresholds: [25000, 32000, 40000],
    notifInterval: 2.1,
    notifSpeed: 235,
    roombaCount: 2,
    roombaSpeed: 170,
    routerActive: true,
    groupChatActive: true,
    secretEyesActive: true,
    tranceMult: 1.38,
    bossMode: true,
    tvBanner: 'P0 PROD OUTAGE!',
  },
];

export const ENDLESS_CONFIG = {
  id: 'endless',
  name: 'Endless LAN Party',
  subtitle: 'Survive escalating waves & chase the all-time record',
  waveDuration: 28,
  baseNotifInterval: 3.4,
  baseNotifSpeed: 175,
  tvBanner: 'ENDLESS LAN',
};

export const RANKS = [
  { grade: 'S+', ratio: 1.85, color: '#ffe066', label: 'Legendary Good Boy' },
  { grade: 'S', ratio: 1.45, color: '#45f0df', label: 'Alpha Rug Hero' },
  { grade: 'A', ratio: 1.15, color: '#7bf1a8', label: 'Screen-Free Champion' },
  { grade: 'B', ratio: 1.0, color: '#ffbe6b', label: 'Cozy Disruptor' },
  { grade: 'C', ratio: 0.0, color: '#e29578', label: 'Sleepy Pup' },
];

export const DEFAULT_LEADERBOARDS = {
  story: [
    { initials: 'GRF', score: 62400, level: 5, rank: 'S+', date: '2026-12-10' },
    { initials: 'ALN', score: 48200, level: 5, rank: 'S', date: '2026-12-10' },
    { initials: 'MRC', score: 37500, level: 5, rank: 'A', date: '2026-12-10' },
    { initials: 'GRG', score: 26800, level: 4, rank: 'A', date: '2026-12-10' },
    { initials: 'DVE', score: 17400, level: 3, rank: 'B', date: '2026-12-10' },
  ],
  endless: [
    { initials: 'GRF', score: 54000, wave: 7, rank: 'S+', date: '2026-12-10' },
    { initials: 'ALN', score: 39200, wave: 5, rank: 'S', date: '2026-12-10' },
    { initials: 'MRC', score: 27400, wave: 4, rank: 'A', date: '2026-12-10' },
    { initials: 'GRG', score: 16500, wave: 3, rank: 'B', date: '2026-12-10' },
    { initials: 'DVE', score: 9200, wave: 2, rank: 'C', date: '2026-12-10' },
  ],
};
