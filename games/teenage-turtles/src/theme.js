// The theme song: every word and every cut in the opening is timed here and nowhere else.
// Times are seconds into public/audio/theme.mp3, checked word by word against the recording.
// The song is 150 beats a minute: a beat is 0.4 s and a bar 1.6 s, so cuts land on multiples of those.
//
// who: 'narrator' types on, 'gang' is shouted, 'lead' is sung, 'whisper' is small.   shot: see src/draw/intro.js.
export const THEME = {
  file: 'audio/theme.mp3',
  length: 184.9,
  title: 41.6,   // the first title card: from here on "INSERT COIN" shows and the rest is a bonus for anyone still watching
  menu: 81.0,    // where the menus pick the song up
  words: [
    { t: 2.8, who: 'narrator', text: 'BENEATH THE CITY...' },
    { t: 6.5, who: 'narrator', text: 'SOMETHING FELL INTO THE GLOWING GREEN SLIME...' },
    { t: 12.5, who: 'narrator', text: 'IT WAS A SANDWICH.' },
    { t: 16.0, who: 'narrator', text: 'THE TURTLES WERE FINE.' },
    { t: 21.2, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 23.1, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 26.2, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 28.8, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 32.4, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 35.7, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 38.4, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" }, { t: 42.4 },
    { t: 46.9, who: 'lead', text: 'OUT OF THE SEWER IN THE PALE MOONLIGHT' },
    { t: 52.1, who: 'lead', text: "THEY SET OFF ON MONDAY, IT'S NOW THURSDAY NIGHT" },
    { t: 59.4, who: 'lead', text: 'VILLAINS WITH LASERS AND HAMMERS AND CHAINS' },
    { t: 65.8, who: 'lead', text: 'HEROES WITH VERY SMALL TURTLE BRAINS' },
    { t: 71.3, who: 'lead', text: 'CAN THEY DO KARATE?' }, { t: 73.3, who: 'lead', text: 'CAN THEY DRIVE A VAN?' }, { t: 74.9, who: 'lead', text: 'CAN THEY EVEN HURRY?' },
    { t: 76.5, who: 'lead', text: "BUT THEY'VE GOT A PLAN..." }, { t: 78.8, who: 'whisper', text: 'Get in the shell.' },
    { t: 81.1, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 82.3, who: 'gang', text: '(TEENAGE TURTLES!)' }, { t: 83.9, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 85.5, who: 'gang', text: '(TEENAGE TURTLES!)' }, { t: 87.0, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 91.3, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" }, { t: 95.5 },
    { t: 100.8, who: 'lead', text: 'SWING YOUR BIG SWORD AND IT BOUNCES AWAY' },
    { t: 104.2, who: 'lead', text: "THEY'LL FINISH THAT LETTUCE BY THE END OF THE DAY" },
    { t: 107.5, who: 'lead', text: 'QUICK IN THE WATER AND SLOW ON THE TRACK' },
    { t: 110.8, who: 'lead', text: "TRIP ON A TURTLE, YOU'LL LAND ON YOUR BACK" },
    { t: 113.6, who: 'lead', text: 'ONE STEP... (ONE STEP!)' }, { t: 115.2, who: 'lead', text: 'TWO STEPS... (TWO STEPS!)' }, { t: 116.8, who: 'lead', text: 'NEARLY THERE... (NEARLY THERE!)' },
    { t: 118.7, who: 'whisper', text: 'Have a little rest.' }, { t: 121.0 },
    { t: 151.2, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 152.7, who: 'gang', text: '(TEENAGE TURTLES!)' }, { t: 155.8, who: 'gang', text: 'TEENAGE TURTLES!' }, { t: 157.2, who: 'gang', text: '(TEENAGE TURTLES!)' }, { t: 158.9, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 161.4, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" }, { t: 165.6 },
    { t: 172.5, who: 'narrator', text: "THEY'LL BE BACK..." }, { t: 176.0, who: 'narrator', text: 'EVENTUALLY.' }, { t: 180.0 },
  ],
  shots: [
    [0, 'storm'], [2.8, 'pipe'], [6.4, 'slime'], [12.4, 'sandwich'], [16.0, 'fine'],
    [21.2, 'slam'], [23.2, 'burst'], [24.8, 'drop'], [26.4, 'gary'], [28.8, 'barrage'], [30.4, 'linda'], [32.8, 'stampede'], [34.4, 'keith'], [36.8, 'susan'],
    [38.4, 'walkaway'], [41.6, 'title'],
    [46.4, 'emerge'], [52.0, 'days'], [59.2, 'split'], [62.4, 'tangle'], [65.6, 'heroes'], [68.8, 'brains'],
    [71.2, 'karate'], [73.25, 'van'], [74.8, 'hurry'], [76.45, 'plan'],
    [81.0, 'assault'], [84.8, 'ricochet'], [88.0, 'assault'], [91.2, 'pile'], [94.4, 'planb'],
    [100.8, 'sword'], [104.0, 'lettuce'], [107.2, 'swim'], [109.2, 'track'], [110.7, 'trip'],
    [113.6, 'step1'], [115.2, 'step2'], [116.8, 'step3'], [118.6, 'rest'], [121.6, 'surrender'],
    [124.8, 'knight'], [128.0, 'still1'], [129.6, 'chef'], [132.8, 'still2'], [134.4, 'sub'], [137.6, 'still3'], [139.2, 'foreman'], [142.4, 'still4'], [144.0, 'baron'], [148.0, 'chew'],
    [151.2, 'slam'], [153.6, 'assault'], [156.0, 'burst'], [157.6, 'stampede'], [159.2, 'ricochet'], [161.4, 'walkaway'], [165.9, 'chew'], [169.6, 'home'], [180.0, 'title'],
  ],
};
const last = (list, t, at) => { let i = -1; while (i + 1 < list.length && at(list[i + 1]) <= t) i++; return i; };
export function wordsAt(t) { const i = last(THEME.words, t, w => w.t), w = THEME.words[i]; return w && w.text ? { ...w, age: t - w.t } : null; }
export function shotAt(t) { const i = Math.max(0, last(THEME.shots, t, s => s[0])), [at, name] = THEME.shots[i], end = (THEME.shots[i + 1] || [THEME.length])[0]; return { name, u: t - at, d: end - at, i }; }
