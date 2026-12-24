// Draws concept pictures with Gemini. node tools/draw.mjs <out folder> <name>... (no names: draw all that are missing)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const envFile = [root + '/.env', process.env.ENV_FILE].find((f) => f && fs.existsSync(f));
const key = fs.readFileSync(envFile, 'utf8').match(/^GOOGLE_GEMINI_API_KEY\s*=\s*["']?([^"'\n]+)/m)[1].trim();
const [out, ...names] = process.argv.slice(2);
const refs = { bean: 'bean', tiger: 'tiger' };

const SHIP = 'Three-quarter view from behind and above, whole vehicle in frame, clear of the edges, plain light grey studio background, no floor shadow, no text. High-end video game concept art with believable materials: painted panels, brushed metal, worn edges, small mechanical detail. Wheel-less hovering racing craft, long and low, one solid object with thick sturdy fins (nothing thin or wispy). Open-topped cockpit, the pilot sits high so head and shoulders are clearly visible from behind and in front. Bright, readable body colour. Pilot fur is smooth sculpted clumps, never loose strands. ';
const FLAT = 'Seamless tileable texture, photographed perfectly straight on with no perspective, filling the whole square frame edge to edge, even detail, no sky, no ground, no text, no logos. Photorealistic. ';
const VIEW = 'Photorealistic cinematic wide establishing shot, 16:9, no text, no vehicles, no people, horizon level across the middle, rich depth and atmosphere. ';
const PICKUP = 'A single game power-up floating in the air, one compact solid object, whole object in frame with space round it, straight-on front view, plain light grey studio background, no shadow, no text, no letters. Photorealistic product render of a beautifully machined collectible, believable polished metal, enamel and thick glass with fine mechanical detail, bold silhouette that reads from far away. ';
const JOBS = {
  turbo: { shape: '1:1', text: PICKUP + 'A stubby twin-nozzle rocket engine in hot pink enamel and chrome with short swept fins and a glowing magenta core, flying upwards.' },
  shield: { shape: '1:1', text: PICKUP + 'A force field generator: one big solid sphere of bright cyan glass with soft light inside, held firmly by four thick curved brushed chrome arms that meet in heavy chrome caps at the top and bottom, like a futuristic lantern globe.' },
  charge: { shape: '1:1', text: PICKUP + 'A fat upright energy cell: a thick glass cylinder full of glowing emerald green light between two chunky machined gold end caps with ribbed grips, and four gold rods round the glass.' },
  glass: { shape: '1:1', text: FLAT + 'Night facade of a modern glass office skyscraper, about 14 floors by 14 bays, dark blue-black reflective glass, slim steel mullions, roughly a quarter of the offices lit in varied warm white and cool white with blinds and hints of interiors.' },
  deco: { shape: '1:1', text: FLAT + 'Night facade of a 1930s art deco stone tower, about 10 floors by 8 bays, deep vertical stone piers, recessed windows, bronze spandrel panels, rain-stained limestone, about a third of the windows glowing amber.' },
  flats: { shape: '1:1', text: FLAT + 'Night facade of a dense weathered Hong Kong style apartment block, about 10 floors by 8 bays, balconies, air conditioners, pipes, laundry, many small windows lit in amber, teal and pink.' },
  works: { shape: '1:1', text: FLAT + 'Night surface of a huge futuristic industrial megastructure, layered dark steel panels, ducts, gantries, vents, ladders, a few small warm and red service lights.' },
  tiles: { shape: '1:1', text: FLAT + 'Old underground railway tunnel wall, glazed cream and green tiles, grime, cable runs, a few steel ribs, lit evenly.' },
  asphalt: { shape: '1:1', text: FLAT + 'Smooth dark racing road surface seen from directly above, fine graphite composite with subtle seams, scuffs and faint tyre marks, dry, even light.' },
  cliff: { shape: '1:1', text: FLAT + 'Layered red sandstone canyon wall with horizontal strata, cracks and weathering, warm even daylight.' },
  sand: { shape: '1:1', text: FLAT + 'Desert sand from directly above, fine wind ripples, warm orange, even daylight.' },
  hull: { shape: '1:1', text: FLAT + 'White and grey space station hull panels, fine panel lines, hatches, gold foil patches, small vents, slight wear, even light.' },
  skycity: { shape: '16:9', text: VIEW + 'A vast rainy cyberpunk megacity at night seen from a high rooftop, endless layers of distant towers fading into violet and teal haze, low storm clouds glowing pink from below, a break in the clouds.' },
  skyplanet: { shape: '16:9', text: VIEW + 'An alien desert at golden sunset, two suns low on the horizon, towering distant mesas in layers of dusty haze, huge pale ringed planet rising in a deep teal to orange sky, wispy clouds.' },
  skyspace: { shape: '16:9', text: VIEW + 'Low orbit above a luminous blue and gold planet at dawn, thin bright atmosphere line, a sweeping violet and turquoise nebula with depth, crisp small stars, one distant moon.' },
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
  nugget: { text: SHIP + 'Photorealistic product render, not a drawing. The pilot is a plump golden hen with a small red comb, wearing an old brass flying helmet, looking determined. Craft: polished gold and dark brown, stubby round-nosed barrel racer like a 1930s air racer, one big round radial engine at the back, short thick tail fins.' },
  lola: { text: SHIP + 'Photorealistic product render, not a drawing. The pilot is a glamorous lilac lop-eared rabbit in a pearl white racing suit. Craft: metallic violet with mint channels, a smooth manta ray shape with broad curved wings, two slim engines.' },
  indigo: { text: SHIP + 'Photorealistic product render, not a drawing. The pilot is a cool indigo octopus with two arms on the controls, wearing round cyan goggles. Craft: deep indigo and gunmetal, sleek submarine-like hull with thick dive planes, one ring thruster with cyan core.' },
  dart: { text: SHIP.replace('Pilot fur is smooth sculpted clumps, never loose strands. ', '') + 'Photorealistic product render, not a drawing. The pilot is a slim human racing driver in a smooth black and white padded racing suit and gloves and a full-face racing helmet with a mirrored visor, no face visible, no fur. Craft: plain light silver bodywork with black mechanical parts, long arrowhead racer with two outrigger pods on thick arms, two round engines, no coloured stripes.' },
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
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: job.shape || '4:3', imageSize: '2K' } } }),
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
