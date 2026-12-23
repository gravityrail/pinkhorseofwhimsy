// The opening sequence: song, words and pictures, all timed here and nowhere else.
//
// To drop in the finished Suno song:
//   1. Save it as public/audio/theme.mp3
//   2. Set `file` below to 'audio/theme.mp3'
//   3. Change the `t` values (seconds from the start of the song) to match the singing
// Until then the game plays its own chip tune, which these times already fit.
// The credits play the same song and show the same words.
//
// who: 'narrator' small words, 'gang' big shouted words, 'lead' sung lines, 'whisper'.
// scene: changes the picture. Leave it out to keep the current one.
export const THEME = {
  file: null,
  length: 121.6,
  cues: [
    { t: 0.4, scene: 'slime', who: 'narrator', text: 'BENEATH THE CITY,' },
    { t: 3.0, who: 'narrator', text: 'SOMETHING FELL INTO THE GLOWING GREEN SLIME...' },
    { t: 6.4, scene: 'sandwich', who: 'narrator', text: 'IT WAS A SANDWICH.' },
    { t: 9.4, scene: 'fine', who: 'narrator', text: 'THE TURTLES WERE FINE.' },
    { t: 12.8, scene: 'logo', who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 14.4, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 16.0, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 17.6, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 19.2, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 21.4, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" },
    { t: 25.6, scene: 'walkout', who: 'lead', text: 'OUT OF THE SEWER IN THE PALE MOONLIGHT' },
    { t: 28.8, who: 'lead', text: "THEY SET OFF ON MONDAY, IT'S NOW THURSDAY NIGHT" },
    { t: 32.0, scene: 'villains', who: 'lead', text: 'VILLAINS WITH LASERS AND HAMMERS AND CHAINS' },
    { t: 35.2, scene: 'heroes', who: 'lead', text: 'HEROES WITH VERY SMALL TURTLE BRAINS' },
    { t: 38.4, scene: 'no1', who: 'lead', text: 'CAN THEY DO KARATE? (NO!)' },
    { t: 41.6, scene: 'no2', who: 'lead', text: 'CAN THEY DRIVE A VAN? (NO!)' },
    { t: 44.8, scene: 'no3', who: 'lead', text: 'CAN THEY EVEN HURRY? (NO!)' },
    { t: 48.0, scene: 'plan', who: 'lead', text: "BUT THEY'VE GOT A PLAN..." },
    { t: 49.9, who: 'whisper', text: 'Get in the shell.' },
    { t: 51.2, scene: 'logo', who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 52.8, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 54.4, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 56.0, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 57.6, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 59.8, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" },
    { t: 64.0, scene: 'bounce', who: 'lead', text: 'SWING YOUR BIG SWORD AND IT BOUNCES AWAY' },
    { t: 67.2, scene: 'lettuce', who: 'lead', text: "THEY'LL FINISH THAT LETTUCE BY THE END OF THE DAY" },
    { t: 70.4, scene: 'swim', who: 'lead', text: 'QUICK IN THE WATER AND SLOW ON THE TRACK' },
    { t: 73.6, scene: 'trip', who: 'lead', text: "TRIP ON A TURTLE, YOU'LL LAND ON YOUR BACK" },
    { t: 76.8, scene: 'steps', who: 'lead', text: 'ONE STEP... (ONE STEP!)' },
    { t: 80.0, who: 'lead', text: 'TWO STEPS... (TWO STEPS!)' },
    { t: 83.2, who: 'lead', text: 'NEARLY THERE... (NEARLY THERE!)' },
    { t: 86.4, scene: 'rest', who: 'whisper', text: 'Have a little rest.' },
    { t: 89.6, scene: 'solo', who: 'lead', text: '' },
    { t: 102.4, scene: 'logo', who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 104.0, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 105.6, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 107.2, who: 'gang', text: '(TEENAGE TURTLES!)' },
    { t: 108.8, who: 'gang', text: 'TEENAGE TURTLES!' },
    { t: 111.0, who: 'gang', text: "THEY'RE ORDINARY TURTLES!" },
    { t: 115.2, scene: 'fine', who: 'narrator', text: "THEY'LL BE BACK..." },
    { t: 118.4, who: 'narrator', text: 'EVENTUALLY.' },
  ],
};
export const cueAt = t => { let i = -1; while (i + 1 < THEME.cues.length && THEME.cues[i + 1].t <= t) i++; const c = THEME.cues[i] || null; let s = i; while (s >= 0 && !THEME.cues[s].scene) s--; return { cue: c, age: c ? t - c.t : 0, scene: s >= 0 ? THEME.cues[s].scene : 'slime', sceneAge: s >= 0 ? t - THEME.cues[s].t : t }; };
