// Records every line with ElevenLabs v4, then transcribes each clip to check the words. Needs ELEVENLABS_API_KEY and ffmpeg.
//   node tools/make-voices.mjs            records only what is missing
//   node tools/make-voices.mjs after1-0   records these again
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const OUT = new URL('../public/audio/v/', import.meta.url).pathname, LIST = new URL('../src/voices.json', import.meta.url).pathname, RAW = process.env.RAW_DIR || '/tmp/space-bean-voices/', KEY = process.env.ELEVENLABS_API_KEY;
const CAST = { bean: 'FGY2WhTYpPnrIDTdsKH5', tiger: 'N2lVS1w4EtoT3dr4eOWO', asa: 'bIHbv24MWmeRgasZH58o', lola: 'pFZP5JQG7iQjIQuC4Bku', narrator: 'JBFqnCBsd6RMkjVDRZzb', whiskers: 'onwK4e9ZLuTAKqWW03F9', grinder: 'pqHfZKP75CvOlQylNhV4' };
/** Text in [brackets] directs the performance or makes a sound. It is never spoken, and never shown in captions. */
export const LINES = {
  'prologue-0': ['narrator', '[warm, mysterious storyteller] [crickets chirping] Grass Valley, California. Midnight. In a modest Victorian house... the smallest guardian in the galaxy is about to get a VERY long-distance call.'],
  'prologue-1': ['bean', '[phone ringing] [gasps] The Galactic Bean-O-Phone! [worried whisper] TigerTron... Of course. [takes a deep breath] Okay, Little Bean. Big breath. [brave, determined] Someone out there needs... SPACE Bean!'],
  'prologue-2': ['tiger', '[low, purring growl] Citizens of Aurelia... BEHOLD! [mischievously] One tiny push... [heavy metal crash] and every monument in orbit falls. [laughs wickedly] [softly, wistful] Then the whole universe will come running... to me.'],
  'prologue-3': ['asa', '[slow, sleepy drawl] [beeping computer button noises] I found his signal. It only took... [yawns] three... keystrokes. [serious, still slow] TigerTron is tipping the Aurelia array. If the first satellite falls... they all fall.'],
  'prologue-4': ['lola', '[glamorous, hushed] Darling... I am already undercover at the orbital gala, and trust me: [disgusted sigh] catastrophe is NOT fabulous. [excited] Get in that gorgeous little ship and MOVE!'],
  'prologue-5': ['bean', '[radio click] [focused] Chihuahua Two-Three-Seven-Two, online! [engines powering up] [softly] Home behind me. Stars ahead. [fierce little growl] TigerTron... paws OFF the universe!'],
  'after1-0': ['tiger', '[furious shouting] WHISKERS! I gave you a hat, a ship and ONE can of tuna! [exasperated] How did you lose to a DOG... in a JUMPER?'],
  'after1-1': ['asa', '[slow, sleepy drawl] [computer beeps] He is running... to the Rattlebelt. I am... right behind him. [deadpan] Emotionally.'],
  'after1-2': ['bean', '[gasps with delight] Asteroids! I LOVE rocks! [giggles] I love rocks SO much! [excited yell] Hold on to your ears!'],
  'after2-0': ['bean', '[happy, out of breath] Got the relay back! [electronic beep] [confused] Hang on. TigerTron has rung it NINE HUNDRED times. [quietly, concerned] Who was he trying to call?'],
  'after2-1': ['tiger', '[sad, voice cracking] Nobody EVER picks up! [startled gasp] I mean... I meant to do that. [panicking] Is this thing on? Turn it OFF! Turn it OFF!'],
  'after3-0': ['tiger', '[sniffling] You broke my best robot suit. [sniffs] And my fortress. [small, hurt voice] And you didn’t even stay... for a snack.'],
  'after3-1': ['tiger', '[furious] FINE! [button click] Then NOBODY leaves until they’ve had a LOVELY TIME... at my CARNIVAL! [laughs maniacally]'],
  'ending-0': ['tiger', '[long sad sigh] [quiet, vulnerable] I only knocked things over... so somebody would come and play.'],
  'ending-1': ['bean', '[gently] Tiger. You could have just rung the doorbell. [warmly] Come home. There’s a cushion with your name on it.'],
  'ending-2': ['tiger', '[contented purring] This is the best cushion in the universe. [sniffles] I am not crying. I am... [slurps] drooling. It’s different.'],
  'ending-3': ['asa', '[slow, sleepy drawl] I brought... pizza. [long pause] It was hot... when I left.'],
  'ending-4': ['narrator', '[warm storyteller, smiling] And so the universe was safe, fed... and slightly damp. [pauses] Until the phone rang again. [phone ringing]'],
  'r0-0': ['bean', '[determined, brave] Little paws. Big responsibility. [excited] Let’s fly!'],
  'r0-1': ['lola', '[glamorous, bored] Darling, those satellites are offensively unfabulous.'],
  'r0-3': ['asa', '[slow, sleepy drawl] Tip from me... press... ROLL. [soft beep] It bounces... shots.'],
  'r0-5': ['tiger', '[annoyed growl] Who IS that? Is it small? I can’t knock over what I can’t SEE!'],
  'r0-boss': ['lola', '[intrigued gasp] Big target incoming. Very dramatic. [purring] I approve.'],
  'r0-half': ['tiger', '[furious shouting] WHISKERS! You had ONE JOB!'],
  'r1-0': ['tiger', '[gleeful, taunting] Come running, Little Bean! I have knocked over... a MOON! [cackles]'],
  'r1-1': ['asa', '[slow, sleepy drawl] [fast keyboard typing] Hack complete. I pressed A... S... A.'],
  'r1-3': ['lola', '[whispering, conspiratorial] I’m undercover as an asteroid. [pleased] It’s very slimming.'],
  'r1-5': ['asa', '[slow, sleepy drawl] Boost... smashes through... small rocks. [very slowly, tiny bit excited] Whee.'],
  'r1-boss': ['bean', '[nervous] That is a very big paw. [voice rising, panicked] That is a VERY big paw!'],
  'r1-half': ['tiger', '[scolding] Bad paw! [shouting] Swat FASTER!'],
  'r2-0': ['bean', '[focused, brave] Taking the river valley... straight to Tiger’s fortress!'],
  'r2-1': ['tiger', '[grandiose] Never! The universe will ADORE me! [muttering] Or pick up after me.'],
  'r2-3': ['asa', '[slow, sleepy drawl] [computer beeping] Ground guns mapped. I only pressed... three... keys.'],
  'r2-5': ['lola', '[snorts with laughter] He’s added a throne room, darling. [giggles] It’s a cardboard box.'],
  'r2-boss': ['tiger', '[booming, triumphant] Behold my ultimate weapon... ME! [evil laugh]'],
  'r2-half': ['tiger', '[yelps] Not the ears! NOT THE EARS!'],
  'r3-0': ['tiger', '[bitter] You beat my fortress? FINE. [manic, gleeful] Enjoy my ASTEROID CARNIVAL! [laughs]'],
  'r3-1': ['lola', '[scandalised gasp] Darling, the prizes are RIGGED, and the candyfloss is hostile!'],
  'r3-3': ['asa', '[slow, sleepy drawl] Boss signal... a giant coffee grinder. [key click] I typed... brew.'],
  'r3-5': ['bean', '[thrilled squeal] I won a goldfish! [gasps] No time. [sadly] Sorry, goldfish.'],
  'r3-boss': ['bean', '[cool, heroic] Bean there. Done that. [determined] Time to unplug the espresso of DOOM.'],
  'r3-half': ['tiger', '[manic shouting] More steam! More FROTH! [screaming] MORE!'],
  'low-0': ['asa', '[slow, sleepy, mildly concerned] Your shield is... quite... low. [slow warning beep]'],
  'low-1': ['lola', '[exasperated sigh] Darling, DO stop hitting things with your face.'],
  'low-2': ['asa', '[slow, sleepy drawl] Biscuits fix... shields. [sniffs] Do not... ask how.'],
  'boss-0': ['whiskers', '[pompous naval commander, booming robotic voice] Commander Whiskers, at your... [sniffs] is that TUNA?'],
  'boss-3': ['grinder', '[raspy, slow old mafia boss] You come to me... on the day... of my daily GRIND? [coughs]'],
  'win-0': ['bean', '[panting happily] We did it! [excited bark] Who’s a good girl? ME!'], 'win-1': ['bean', '[laughs with joy] Woo-hoo! Did you SEE that?'], 'win-2': ['bean', '[breathless, proud] That... was... AWESOME! [giggles]'], 'win-3': ['bean', '[relieved sigh] No more coffee. [giggles] Ever.'],
  'dead-0': ['bean', '[dizzy groan] Ow. I’m fine! [woozy] I’m fine.'], 'dead-1': ['bean', '[small whimper] Okay. [determined] Again!'],
  'yay-0': ['bean', '[excited gasp] Ooh! Shiny!'], 'yay-1': ['bean', '[munching] Mmm! Biscuits!'], 'yay-2': ['bean', '[giggles] Boing! Right back at you!'], 'yay-3': ['bean', '[yelling with glee] Paw bomb! Take cover!'], 'yay-4': ['bean', '[playful growl] Grrr! Got you!'],
};
export const spoken = t => t.replace(/\[[^\]]*\]\s*/g, '').trim();
const words = t => spoken(t).toLowerCase().replace(/two-three-seven-two/g, '2372').replace(/2 ?3 ?7 ?2/g, '2372').replace(/nine hundred/g, '900').replace(/[^a-z0-9 ]+/g, '').split(/\s+/).filter(Boolean);
/** How much of the caption was really said, 0 to 1. */
function match(a, b) { const x = words(a).join(''), y = words(b).join(''); const d = Array.from({ length: y.length + 1 }, (_, j) => j); for (let i = 1; i <= x.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= y.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (x[i - 1] === y[j - 1] ? 0 : 1)); p = q; } } return 1 - d[y.length] / Math.max(x.length, y.length, 1); }
async function api(url, o) { for (let k = 0; ; k++) { const r = await fetch('https://api.elevenlabs.io/v1/' + url, { method: 'POST', ...o, headers: { 'xi-api-key': KEY, ...o.headers } }); if (r.ok) return r; if (k > 4 || (r.status !== 429 && r.status < 500)) throw new Error(r.status + ' ' + (await r.text()).slice(0, 160)); await new Promise(q => setTimeout(q, 1500 * (k + 1))); } }
async function record(id) {
  const [who, text] = LINES[id]; let best = null; for (let take = 0; take < 4; take++) { const wav = await (await api(`text-to-speech/${CAST[who]}?output_format=mp3_44100_128`, { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: 'eleven_v4', seed: 21 + take * 7 + (+process.env.SEED || 0), voice_settings: { stability: .35 + take * .1, similarity_boost: .8 } }) })).arrayBuffer(), f = new FormData(); f.append('model_id', 'scribe_v2'); f.append('tag_audio_events', 'true'); f.append('file', new Blob([wav]), 'a.mp3'); const said = (await (await api('speech-to-text', { body: f })).json()).text || '', m = match(text, said.replace(/\([^)]*\)/g, '')); if (!best || m > best.m) best = { m, said, wav }; if (m > .88) break; }
  fs.writeFileSync(`${RAW}${id}.mp3`, Buffer.from(best.wav)); // trim silence, even out the loudness, and keep it small
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${RAW}${id}.mp3`, '-af', 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.15,areverse,loudnorm=I=-17:TP=-1.5:LRA=9', '-ac', '1', '-ar', '44100', '-b:a', '64k', `${OUT}${id}.mp3`]);
  const s = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${OUT}${id}.mp3`]).toString(); console.log(`${best.m > .88 ? 'ok   ' : 'CHECK'} ${best.m.toFixed(2)} ${s.toFixed(1)}s ${id}: ${best.said}`); return s;
}
if (process.argv[1]?.endsWith('make-voices.mjs')) { fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(RAW, { recursive: true }); const have = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST)) : {}, ask = process.argv.slice(2), q = Object.keys(LINES).filter(id => ask.length ? ask.includes(id) : !(have[id] && fs.existsSync(`${OUT}${id}.mp3`))); await Promise.all(Array.from({ length: 8 }, async () => { while (q.length) { const id = q.shift(); try { await record(id); have[id] ||= { d: 0, m: "" }; } catch (e) { console.log('FAIL', id, e.message); } } })); fs.writeFileSync(LIST, JSON.stringify(Object.fromEntries(Object.keys(LINES).filter(k => have[k]).map(k => [k, have[k]])), null, 1) + '\n'); }
