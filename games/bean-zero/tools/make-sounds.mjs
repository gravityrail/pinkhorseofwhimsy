// Records the voices and sound effects with ElevenLabs models on fal.ai, checks that each spoken line says the right words, and trims and levels them.
//   FAL_API_KEY=... node tools/make-sounds.mjs            makes only what is missing
//   FAL_API_KEY=... node tools/make-sounds.mjs go flood   makes these again
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const OUT = new URL('../public/sounds/', import.meta.url).pathname;
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'sounds-'));
const VOICES = { host: 'Daniel', story: 'George', bean: 'Laura', tiger: 'Callum', major: 'Bill' }; // stock voices

// Text in [brackets] directs the performance and is never spoken.
const LINES = {
  story1: ['story', '[deep, slow, cinematic trailer voice] In a city that never sleeps...'],
  story2: ['story', '[deep, slow, cinematic trailer voice] ...across a desert that wants you gone...'],
  story3: ['story', '[deep, slow, building] ...and out past the edge of the sky...'],
  story4: ['story', '[deep, amused, cinematic] Nine of the fastest racers alive. And one... very small... dog.'],
  title: ['host', '[huge arena announcer, thrilled] BEAN! ZERO!'],
  c3: ['host', '[race announcer, tense] Three!'],
  c2: ['host', '[race announcer, tense] Two!'],
  c1: ['host', '[race announcer, tense] One!'],
  go: ['host', '[race announcer, shouting, explosive] GO!'],
  city: ['host', '[race announcer, excited] Neon Metropolis!'],
  planet: ['host', '[race announcer, excited] Crimson Mesa!'],
  space: ['host', '[race announcer, awed] Rainbow Orbital!'],
  final: ['host', '[race announcer, thrilled, urgent] Final lap!'],
  flood: ['host', '[race announcer, alarmed] Flash flood! Stay out of the deep water!'],
  blackout: ['host', '[race announcer, alarmed] Blackout! Follow the lights!'],
  sandstorm: ['host', '[race announcer, alarmed] Sandstorm! Lean into the wind!'],
  sandworm: ['host', '[race announcer, nervous, then alarmed] Something... is under the sand!'],
  meteors: ['host', '[race announcer, alarmed] Meteor shower! Dodge the glowing circles!'],
  breakup: ['host', '[race announcer, alarmed] The station is breaking up!'],
  lead: ['host', '[race announcer, thrilled] Little Bean takes the lead!'],
  low: ['host', '[race announcer, worried] Shields are low!'],
  bone: ['host', '[race announcer, delighted] Golden bone!'],
  bones: ['host', '[race announcer, amazed] All three golden bones! Incredible!'],
  win: ['host', '[arena announcer, ecstatic] First place! What a race!'],
  podium: ['host', '[arena announcer, pleased] A podium finish!'],
  done: ['host', '[race announcer, warm] Good race! They will be faster next time.'],
  record: ['host', '[race announcer, amazed] A new track record!'],
  champion: ['host', '[huge arena announcer, ecstatic] Your Grand Prix champion... Little Bean!'],
  bean1: ['bean', '[brave, excited] Here we go!'],
  bean2: ['bean', '[gleeful laughing] Wheee!'],
  bean3: ['bean', '[cheeky] Coming through!'],
  bean4: ['bean', '[determined little growl] Not today, kitty!'],
  bean5: ['bean', '[surprised yelp] Whoa!'],
  bean6: ['bean', '[overjoyed] I did it! I did it!'],
  tiger1: ['tiger', '[smug, purring] Too slow, little dog.'],
  tiger2: ['tiger', '[outraged] Hey! That was MY corner!'],
  tiger3: ['tiger', '[lazy, smug] I could nap and still beat you.'],
  tiger4: ['tiger', '[alarmed] How is she so FAST?'],
  pturbo: ['host', '[race announcer, thrilled] Turbo!'],
  pshield: ['host', '[race announcer, impressed] Shield up!'],
  pcharge: ['host', '[race announcer, excited] Full charge!'],
  bean7: ['bean', '[playful, delighted] Boing!'],
  major1: ['major', '[gruff military barking] Hold the line, soldier!'],
  major2: ['major', '[gruff, impressed] Fine driving, pup. Fine driving.'],
};

const EFFECTS = {
  thunder: [5, 'Huge close thunder crack then long deep rolling rumble over a rainy city'],
  hop: [0.8, 'Hover craft springing up into the air, quick compressed air burst and rising whoosh, punchy, racing game'],
  power: [1.4, 'Powerful futuristic power-up collected, deep energy swell with bright metallic shimmer, triumphant, short'],
  spray: [6, 'Continuous rush of water spraying off a fast vehicle skimming across deep water, steady hiss and roar, constant level'],
  splash: [1.6, 'Fast vehicle ploughing through deep water, heavy splash, whoosh of spray'],
  roar: [3, 'Gigantic sandworm monster bursting up out of the ground, deep roar, sand and rocks falling'],
  rumble: [2.4, 'Ground shaking deep earthquake rumble building up, tension, no music'],
  impact: [2.2, 'Meteor falling whistle then massive explosive impact with debris'],
  boost: [1.8, 'Futuristic jet engine afterburner ignition, punchy powerful whoosh, racing game'],
  pad: [1.2, 'Futuristic speed boost pad, bright electric energy surge and whoosh, racing game'],
  crash: [2, 'Metal hover car crash into barrier, heavy crunch, sparks and debris'],
  hit: [0.8, 'Hard metallic bump between two heavy hover cars, short thud with a clang'],
  pass: [1, 'Fast jet racing craft flying past very close, doppler whoosh'],
  bonechime: [1.6, 'Magical golden treasure pickup, sparkling rising chime, triumphant, short'],
  alarm: [2.2, 'Sci-fi emergency warning siren, two quick rising alarm tones'],
  land: [0.9, 'Heavy hover vehicle landing, deep soft thump with air cushion burst'],
  powerdown: [2, 'Whole city power failure, electricity winding down to silence, deep thunk'],
  crowd: [5, 'Huge stadium crowd cheering and applauding a race winner'],
};
const LOOPS = {
  engine: [6, 'Steady futuristic hover racing engine hum, smooth turbine whine with deep bass, constant pitch, seamless'],
  rain: [8, 'Steady heavy rain at night in a city, distant traffic hum, constant, seamless'],
  wind: [8, 'Steady desert wind with blowing sand, constant, seamless'],
  hum: [8, 'Inside of a vast space station, deep calm ambient hum, constant, seamless'],
};

async function ask(model, input) {
  const headers = { Authorization: `Key ${process.env.FAL_API_KEY}`, 'content-type': 'application/json' };
  for (let tries = 0; ; tries++) {
    const r = await fetch(`https://fal.run/fal-ai/${model}`, { method: 'POST', headers, body: JSON.stringify(input) });
    if (r.ok) return r.json();
    if (tries > 3 || (r.status !== 429 && r.status < 500)) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
    await new Promise((ok) => setTimeout(ok, 1500 * (tries + 1)));
  }
}
const download = async (url) => Buffer.from(await (await fetch(url)).arrayBuffer());
const words = (t) => t.toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const NUMBERS = { 1: 'one', 2: 'two', 3: 'three' };
function match(want, got) {
  const a = words(want), b = words(got).map((w) => NUMBERS[w] || w).join('');
  return a.filter((w) => b.includes(w)).length / a.length;
}
const finish = (from, name, rate) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', from, '-af', 'silenceremove=start_periods=1:start_threshold=-46dB,areverse,silenceremove=start_periods=1:start_threshold=-46dB,areverse,loudnorm=I=-15:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', rate, `${OUT}${name}.mp3`]);

async function speak(name) {
  const [who, text] = LINES[name];
  let best = null;
  for (let take = 0; take < 4 && !(best?.score >= 0.99); take++) {
    const { audio } = await ask('elevenlabs/tts/eleven-v3', { text, voice: VOICES[who], stability: 0.5 });
    const clip = await download(audio.url);
    const said = (await ask('whisper', { audio_url: audio.url, task: 'transcribe', language: 'en' })).text || '';
    const score = match(text, said);
    if (!best || score > best.score) best = { clip, score, said };
  }
  fs.writeFileSync(`${work}/${name}.mp3`, best.clip);
  finish(`${work}/${name}.mp3`, name, '80k');
  console.log(best.score >= 0.99 ? 'ok   ' : 'CHECK', name, best.score >= 0.99 ? '' : `heard: ${best.said}`);
}
async function effect(name, loop) {
  const [seconds, text] = (loop ? LOOPS : EFFECTS)[name], raw = `${work}/${name}.mp3`;
  fs.writeFileSync(raw, await download((await ask('elevenlabs/sound-effects/v2', { text, duration_seconds: seconds, prompt_influence: 0.45, loop })).audio.url));
  if (loop) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-20:TP=-2', '-ar', '44100', '-ac', '1', '-b:a', '96k', `${OUT}${name}.mp3`]);
  else finish(raw, name, '96k');
  console.log('ok   ', name);
}

fs.mkdirSync(OUT, { recursive: true });
const asked = process.argv.slice(2);
const jobs = [...Object.keys(LINES).map((n) => [n, () => speak(n)]), ...Object.keys(EFFECTS).map((n) => [n, () => effect(n, false)]), ...Object.keys(LOOPS).map((n) => [n, () => effect(n, true)])]
  .filter(([n]) => (asked.length ? asked.includes(n) : !fs.existsSync(`${OUT}${n}.mp3`)));
await Promise.all(Array.from({ length: 6 }, async () => { while (jobs.length) { const [n, run] = jobs.shift(); await run().catch((e) => console.log('FAILED', n, e.message)); } }));
