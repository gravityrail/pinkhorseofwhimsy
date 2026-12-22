// Paints the cover art. Needs FAL_API_KEY (and GOOGLE_GEMINI_API_KEY for --model gemini) and costs money.
//   node tools/covers.mjs <refs folder> <output folder> [--model gpt|nano|gemini] [--n 1] id id …
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path';
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args.splice(i, 2)[1]; }; const model = opt('model', 'gpt'), n = +opt('n', 1), [refs, out, ...ids] = args;
const B = JSON.parse(readFileSync(new URL('covers.json', import.meta.url))), key = process.env.FAL_API_KEY; mkdirSync(out, { recursive: true });
const pic = name => { for (const [e, t] of [['png', 'png'], ['jpg', 'jpeg'], ['webp', 'webp']]) { const f = join(refs, `${name}.${e}`); if (existsSync(f)) return { mime: 'image/' + t, data: readFileSync(f).toString('base64') }; } throw new Error('Missing reference ' + name); };
async function fal(path, body) {
  const H = { Authorization: 'Key ' + key, 'Content-Type': 'application/json' }, r = await fetch('https://queue.fal.run/' + path, { method: 'POST', headers: H, body: JSON.stringify(body) }), q = await r.json(); if (!r.ok) throw new Error(JSON.stringify(q).slice(0, 300));
  for (;;) { await new Promise(r => setTimeout(r, 2500)); const s = await (await fetch(q.status_url, { headers: H })).json(); if (s.status === 'COMPLETED') break; if (!/QUEUE|PROGRESS/.test(s.status)) throw new Error(JSON.stringify(s).slice(0, 300)); }
  const d = await (await fetch(q.response_url, { headers: H })).json(); if (!d.images) throw new Error(JSON.stringify(d).slice(0, 300)); return Buffer.from(await (await fetch(d.images[0].url)).arrayBuffer());
}
async function gemini(name, prompt, pics) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${name}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GOOGLE_GEMINI_API_KEY }, body: JSON.stringify({ contents: [{ parts: [...pics.map(p => ({ inlineData: { mimeType: p.mime, data: p.data } })), { text: prompt }] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '4:3', imageSize: '2K' } } }) }), d = await r.json(), im = d.candidates && d.candidates[0].content.parts.find(p => p.inlineData && !p.thought); if (!im) throw new Error(JSON.stringify(d).slice(0, 300)); return Buffer.from(im.inlineData.data, 'base64');
}
const jobs = ids.flatMap(id => [...Array(n)].map((_, i) => [id, i])); await Promise.all(jobs.map(async ([id, i]) => {
  const c = B.covers[id], pics = ['logo-' + id, ...(c.refs || []).map(r => 'r-' + r), 'like'].map(pic), prompt = [B.style, 'SCENE: ' + c.scene, B.logo.replace('exact title lettering', `exact title lettering, "${c.title}"`), B.like].filter(Boolean).join('\n\n'), urls = pics.map(p => `data:${p.mime};base64,${p.data}`), t0 = Date.now();
  try { const b = model === 'gpt' ? await fal('openai/gpt-image-2/edit', { prompt, image_urls: urls, image_size: { width: 2048, height: 1536 }, quality: 'high', output_format: 'png' }) : model === 'nano' ? await fal('fal-ai/nano-banana-pro/edit', { prompt, image_urls: urls, aspect_ratio: '4:3', resolution: '2K' }) : await gemini(model === 'gemini' ? 'gemini-nano-banana-3' : model, prompt, pics); const f = join(out, `${id}-${model}-${i}.png`); writeFileSync(f, b); console.log('ok', f, Math.round((Date.now() - t0) / 1000) + 's'); } catch (e) { console.log('FAILED', id, model, e.message); }
}));
