// Generates next-gen 3D GLB models (fal.ai Flux -> Trellis), panoramic skyboxes (fal.ai Flux),
// and studio cyberpunk music tracks (ElevenLabs Music API) for Bean Zero.
// Reads keys from repo root .env without printing secrets.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gameRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(gameRoot, '../..');

function loadEnv() {
  const envPath = path.join(repoRoot, '.env');
  const out = { ...process.env };
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m) {
        let v = m[2].trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
          v = v.slice(1, -1);
        }
        out[m[1]] = v;
      }
    }
  }
  return out;
}

const ENV = loadEnv();
const FAL_KEY = ENV.FAL_API_KEY || ENV.FAL_KEY;
const ELEVEN_KEY = ENV.ELEVENLABS_API_KEY;

const modelsDir = path.join(gameRoot, 'public', 'models');
const artDir = path.join(gameRoot, 'public', 'art');
const musicDir = path.join(gameRoot, 'public', 'music');
fs.mkdirSync(modelsDir, { recursive: true });
fs.mkdirSync(artDir, { recursive: true });
fs.mkdirSync(musicDir, { recursive: true });

async function falQueue(endpoint, input) {
  const submitRes = await fetch(`https://queue.fal.run/${endpoint}`, {
    method: 'POST',
    headers: {
      Authorization: `Key ${FAL_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  if (!submitRes.ok) {
    throw new Error(`fal submit ${endpoint} failed (${submitRes.status}): ${await submitRes.text()}`);
  }
  const job = await submitRes.json();
  if (job.images || job.model_mesh || job.model_glb) return job;

  const statusUrl = job.status_url;
  const responseUrl = job.response_url;
  if (!statusUrl || !responseUrl) {
    throw new Error(`fal queue missing urls for ${endpoint}`);
  }

  for (let i = 0; i < 120; i++) {
    await new Promise((r) => setTimeout(r, 2500));
    const stRes = await fetch(statusUrl, {
      headers: { Authorization: `Key ${FAL_KEY}` },
    });
    if (!stRes.ok) continue;
    const st = await stRes.json();
    if (st.status === 'COMPLETED') {
      const finRes = await fetch(responseUrl, {
        headers: { Authorization: `Key ${FAL_KEY}` },
      });
      if (!finRes.ok) throw new Error(`fal response ${endpoint} failed (${finRes.status})`);
      return await finRes.json();
    }
    if (st.status === 'FAILED') {
      throw new Error(`fal job ${endpoint} failed: ${JSON.stringify(st)}`);
    }
  }
  throw new Error(`fal job ${endpoint} timed out`);
}

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download failed (${res.status}) for ${dest}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf.length;
}

async function generateSkybox(name, prompt) {
  const dest = path.join(artDir, `${name}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 20000) {
    console.log(`[sky] cached ${name}.jpg`);
    return;
  }
  console.log(`[sky] generating ${name}...`);
  const res = await falQueue('fal-ai/flux/schnell', {
    prompt,
    image_size: { width: 1536, height: 768 },
    num_inference_steps: 4,
    num_images: 1,
    output_format: 'jpeg',
  });
  const url = res?.images?.[0]?.url;
  if (!url) throw new Error(`No skybox image URL for ${name}`);
  const bytes = await downloadFile(url, dest);
  console.log(`[sky] saved ${name}.jpg (${(bytes / 1024).toFixed(0)} KB)`);
}

async function generate3DModel(name, imagePrompt) {
  const glbPath = path.join(modelsDir, `${name}.glb`);
  if (fs.existsSync(glbPath) && fs.statSync(glbPath).size > 30000) {
    console.log(`[3d] cached ${name}.glb`);
    return;
  }
  console.log(`[3d] concept art for ${name}...`);
  const imgRes = await falQueue('fal-ai/flux/schnell', {
    prompt: imagePrompt,
    image_size: 'square_hd',
    num_inference_steps: 4,
    num_images: 1,
    output_format: 'png',
  });
  const imgUrl = imgRes?.images?.[0]?.url;
  if (!imgUrl) throw new Error(`No concept image URL for ${name}`);

  console.log(`[3d] converting ${name} to 3D GLB via fal-ai/trellis...`);
  const meshRes = await falQueue('fal-ai/trellis', {
    image_url: imgUrl,
    ss_guidance_strength: 7.5,
    ss_sampling_steps: 12,
    slat_guidance_strength: 3.0,
    slat_sampling_steps: 12,
    mesh_simplify: 0.92,
    texture_size: 1024,
  });
  const glbUrl = meshRes?.model_mesh?.url || meshRes?.model_glb?.url;
  if (!glbUrl) throw new Error(`No GLB URL for ${name}: ${JSON.stringify(Object.keys(meshRes || {}))}`);
  const bytes = await downloadFile(glbUrl, glbPath);
  console.log(`[3d] saved ${name}.glb (${(bytes / 1024).toFixed(0)} KB)`);
}

async function generateMusicTrack(name, prompt, lengthMs) {
  const dest = path.join(musicDir, `${name}.mp3`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 40000) {
    console.log(`[music] cached ${name}.mp3`);
    return;
  }
  if (!ELEVEN_KEY) {
    console.log(`[music] skipping ${name} (no ELEVENLABS_API_KEY)`);
    return;
  }
  console.log(`[music] generating ${name}.mp3 (${Math.round(lengthMs / 1000)}s) via ElevenLabs Music API...`);
  const res = await fetch('https://api.elevenlabs.io/v1/music', {
    method: 'POST',
    headers: {
      'xi-api-key': ELEVEN_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      prompt,
      music_length_ms: lengthMs,
      force_instrumental: true,
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    console.error(`[music] ElevenLabs ${name} error (${res.status}): ${errText.slice(0, 240)}`);
    return;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  console.log(`[music] saved ${name}.mp3 (${(buf.length / 1024).toFixed(0)} KB)`);
}

async function main() {
  const tasks = [];

  if (FAL_KEY) {
    // 1. Panoramic cyberpunk skyboxes
    tasks.push(
      generateSkybox(
        'sky-city',
        '360 equirectangular panorama of a rainy cyberpunk megacity night sky, towering futuristic glass skyscrapers glowing with cyan and hot pink neon lights, volumetric rain mist, dramatic purple-blue storm clouds, Blade Runner 2049 style, ultra detailed, no text, seamless horizon'
      ).catch((e) => console.error('[sky-city]', e.message)),
      generateSkybox(
        'sky-planet',
        '360 equirectangular panorama of an alien crimson desert planet twilight sky, twin glowing suns, a colossal ringed gas giant hanging in a deep magenta and amber sunset sky, dramatic red mesa horizon, sci-fi concept art, ultra detailed, no text'
      ).catch((e) => console.error('[sky-planet]', e.message)),
      generateSkybox(
        'sky-space',
        '360 equirectangular panorama of deep outer space in high orbit, glowing iridescent cyan magenta and violet cosmic nebula, millions of crisp stars, curved luminous blue earth-like planet below, distant sci-fi orbital ring station, ultra detailed, no text'
      ).catch((e) => console.error('[sky-space]', e.message)),
    );

    // 2. Sculpted 3D GLB models via fal.ai Flux + Trellis
    tasks.push(
      generate3DModel(
        'bone-falcon',
        '3D game asset studio product render of a sleek futuristic F-Zero cyberpunk anti-gravity hover racing car, single object centered on pure solid white background, glossy metallic pearl-white and dark gunmetal titanium fuselage, electric cyan and hot-pink neon trim stripes, twin sharp needle-nose prongs in front, swept delta wings, open cockpit seat in the middle, twin glowing rear plasma jet thrusters, clean hard-surface sci-fi design, 3/4 isometric view, no text, no ground shadow'
      ).catch((e) => console.error('[bone-falcon]', e.message)),
      generate3DModel(
        'cyber-bean',
        '3D game character bust of a badass small scruffy white terrier dog wearing sleek wrap-around glowing cyan and magenta cyberpunk visor sunglasses, a tall spiky hot-pink punk mohawk hairstyle on top of its head, happy confident grin with pink tongue out, floppy white ears, purple studded collar with a pink bone tag, single character centered on pure solid white background, stylized Pixar-meets-Cyberpunk 3D model, crisp studio lighting, front 3/4 view, no text'
      ).catch((e) => console.error('[cyber-bean]', e.message)),
      generate3DModel(
        'rival-viper',
        '3D game asset studio product render of an aggressive futuristic cyberpunk anti-gravity racing hover-car interceptor, single object centered on pure solid white background, shiny metallic chrome and matte carbon-fiber hull with glowing neon orange and cyan vents, sharp aerodynamic needle nose, swept forward-angled wings, enclosed tinted glass canopy, twin rear jet thrusters, clean sci-fi vehicle design, 3/4 view, no text, no ground shadow'
      ).catch((e) => console.error('[rival-viper]', e.message)),
      generate3DModel(
        'rival-delta',
        '3D game asset studio product render of a wide sleek futuristic cyberpunk delta-wing hover racing ship, single object centered on pure solid white background, glossy brushed titanium and dark metallic hull with glowing magenta and cyan energy accents, stealth fighter delta wings, sleek cockpit canopy, triple rear plasma thrusters, clean hard-surface sci-fi racing vehicle, 3/4 view, no text, no ground shadow'
      ).catch((e) => console.error('[rival-delta]', e.message)),
    );
  } else {
    console.warn('No FAL_API_KEY found; skipping 3D & skybox generation.');
  }

  // 3. Studio Cyberpunk Music Tracks via ElevenLabs
  if (ELEVEN_KEY) {
    tasks.push(
      generateMusicTrack(
        'menu',
        'Moody badass cyberpunk synthwave video game title screen theme, deep pulsing analog bassline, shimmering neon arpeggios, punchy retro-futuristic drums, Blade Runner meets F-Zero X atmosphere, energetic and cool, seamless instrumental',
        45000
      ),
      generateMusicTrack(
        'city',
        'High-octane cyberpunk industrial darksynth and rock racing video game soundtrack, 152 BPM, screaming distorted electric guitar riffs fused with aggressive neon synthesizers, driving electronic drums, F-Zero X meets Cyberpunk 2077, adrenaline rush, instrumental',
        55000
      ),
      generateMusicTrack(
        'planet',
        'Fast-paced sci-fi desert rock and synth-metal futuristic racing soundtrack, 148 BPM, punchy driving bass, soaring electric guitar and analog synth lead melodies, high energy canyon hover-car race, F-Zero X inspired, instrumental',
        55000
      ),
      generateMusicTrack(
        'space',
        'Euphoric high-speed futuristic drum and bass and cyberpunk trance racing soundtrack, 168 BPM, sparkling prismatic synth arpeggios, fast breakbeats, soaring cosmic chords, Rainbow Road meets F-Zero X orbital space station race, instrumental',
        55000
      ),
      generateMusicTrack(
        'win',
        'Triumphant upbeat cyberpunk synthwave victory podium fanfare, bright soaring neon synth chords, celebratory electric guitar riff, punchy drums, arcade racing winner theme, instrumental',
        22000
      ),
    );
  }

  await Promise.all(tasks);
  console.log('Asset generation finished!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
