// Animates a painted key frame with a fal.ai video model (paid, see the prices at fal.ai). Needs FAL_KEY in the environment.
// node tools/video.mjs <first-frame.jpg> <out.mp4> <model> "<prompt>" [seconds]
import { readFileSync, writeFileSync } from 'node:fs';
const [img, out, model, prompt, secs = '5'] = process.argv.slice(2), auth = { Authorization: 'Key ' + process.env.FAL_KEY, 'content-type': 'application/json' };
const M = {
  kling: ['fal-ai/kling-video/v2.5-turbo/pro/image-to-video', { duration: secs, negative_prompt: 'blur, distort, morphing, extra limbs, text, turtles standing upright, turtles wearing clothes', cfg_scale: 0.5 }],
  seedance: ['fal-ai/bytedance/seedance/v1/pro/image-to-video', { duration: secs, resolution: '480p', camera_fixed: false }],
  hailuo: ['fal-ai/minimax/hailuo-2.3/standard/image-to-video', { duration: '6', prompt_optimizer: false }],
}[model];
const r = await (await fetch('https://queue.fal.run/' + M[0], { method: 'POST', headers: auth, body: JSON.stringify({ prompt, image_url: 'data:image/jpeg;base64,' + readFileSync(img).toString('base64'), ...M[1] }) })).json();
if (!r.status_url) { console.log(model, JSON.stringify(r).slice(0, 300)); process.exit(1); }
for (let t = Date.now(); ;) {
  await new Promise(q => setTimeout(q, 4000)); const s = await (await fetch(r.status_url, { headers: auth })).json(); if (s.status !== 'COMPLETED' && Date.now() - t < 9e5) continue;
  const j = await (await fetch(r.response_url, { headers: auth })).json(); if (!j.video) { console.log(model, JSON.stringify(j).slice(0, 300)); process.exit(1); }
  writeFileSync(out, Buffer.from(await (await fetch(j.video.url)).arrayBuffer())); console.log(out, Math.round((Date.now() - t) / 1000) + 's'); break;
}
