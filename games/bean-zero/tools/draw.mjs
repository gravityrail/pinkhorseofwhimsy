// Draws concept pictures with Gemini. node tools/draw.mjs <out folder> <name>... (no names: draw all that are missing)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const envFile = [root + '/.env', process.env.ENV_FILE].find((f) => f && fs.existsSync(f));
const key = fs.readFileSync(envFile, 'utf8').match(/^GOOGLE_GEMINI_API_KEY\s*=\s*["']?([^"'\n]+)/m)[1].trim();
const [out, ...names] = process.argv.slice(2);
const refs = { bean: 'bean', tiger: 'tiger' };

const SHIP = 'Three-quarter view from behind and above, whole vehicle in frame, clear of the edges, plain light grey studio background, no floor shadow, no text. High-end video game concept art with believable materials: painted panels, brushed metal, worn edges, small mechanical detail. Wheel-less hovering racing craft, long and low, one solid object with thick sturdy fins (nothing thin or wispy). Open-topped cockpit, the pilot sits high so head and shoulders are clearly visible from behind and in front. Bright, readable body colour. Pilot fur is smooth sculpted clumps, never loose strands. ';
const JOBS = {
  beanA: { ref: 'bean', text: SHIP + 'The pilot is this same small white dog with huge upright ears, wearing small cyan racing goggles. Craft: pearl white and hot pink, twin cyan engine pods, elegant needle nose, a bone-shaped rear spoiler.' },
  beanB: { ref: 'bean', text: SHIP + 'The pilot is this same small white dog with huge upright ears, wearing small cyan racing goggles. Craft: glossy white with cyan stripes, one enormous round turbine at the back, short stubby wings, compact and cheeky like a tiny hot rod.' },
  beanC: { ref: 'bean', text: SHIP + 'The pilot is this same small white dog with huge upright ears, wearing a pink racing scarf moulded close to the neck. Craft: pearl white forward-swept catamaran with two long prongs, magenta glowing channels, cyan engines.' },
  tiger: { ref: 'tiger', text: SHIP + 'The pilot is this same large ginger and white tabby cat, smug. Craft: burnt orange and black muscle machine, wide shoulders, four fat exhausts, claw-shaped front bumper.' },
  major: { text: SHIP + 'The pilot is a big serious grey bulldog in a navy flight cap. Craft: cobalt blue armoured hauler, blunt ram nose, heavy bolted plates, two huge square thrusters.' },
  pinky: { text: SHIP + 'The pilot is a cheerful pink horse with a swept-back sculpted mane. Craft: candy pink and gold, sweeping curved fins like a shell, a ring-shaped engine.' },
  bean: { ref: 'bean', text: SHIP + 'Photorealistic product render, not a drawing. The pilot is this same small white dog with huge upright ears, wearing small cyan racing goggles, and sits very high with nothing behind her head. Craft: pearl white and hot pink racer, long nose split into two side prongs, twin cyan engine pods low at the back, a bone-shaped spoiler mounted LOW between the engines, below the level of the seat.' },
  horse: { text: SHIP + 'Photorealistic product render, not a drawing. The pilot is an elegant pale pink horse with realistic horse anatomy and a mane sculpted into one smooth swept-back wave, wearing gold goggles. Craft: rose pink enamel and polished gold, sweeping art deco fins, one ring-shaped engine.' },
  cat: { text: SHIP.replace('from behind and above', 'from the front and above') + 'Photorealistic product render, not a drawing. The pilot is a large smug ginger and white tabby cat in black and orange armour. Craft: burnt orange and black muscle machine, wide shoulders, four fat exhausts, claw-shaped front bumper.' },
  worm: { text: 'A colossal armoured desert sandworm creature arching up out of nothing, whole body from tail to head in one clear curved arch shape, thick segmented sandstone-coloured plates, wide round toothy mouth, amber glowing throat, majestic rather than gory, one solid sculpture. Plain light grey studio background, no sand, no shadow, no pedestal, no text, floating in the air. High-end video game creature concept art.' },
};

async function draw(name) {
  const job = JOBS[name];
  const parts = [{ text: job.text }];
  if (job.ref) {
    const file = path.join(root, 'games/space-bean/public/characters', refs[job.ref] + '.webp');
    parts.push({ inlineData: { mimeType: 'image/webp', data: fs.readFileSync(file).toString('base64') } });
  }
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image:generateContent', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '4:3', imageSize: '2K' } } }),
  });
  const body = await res.json();
  const image = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
  if (!image) throw new Error(`${name}: ${JSON.stringify(body.error?.message || body.candidates?.[0]?.finishReason)}`);
  fs.writeFileSync(path.join(out, name + '.jpg'), Buffer.from(image.data, 'base64'));
  console.log('drew', name);
}

fs.mkdirSync(out, { recursive: true });
const todo = names.length ? names : Object.keys(JOBS).filter((n) => !fs.existsSync(path.join(out, n + '.jpg')));
for (const r of await Promise.allSettled(todo.map(draw))) if (r.status === 'rejected') console.log('FAILED', r.reason.message);
