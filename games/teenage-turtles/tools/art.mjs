// Paints source pictures with Gemini (costs about $0.14 each). Needs GOOGLE_GEMINI_API_KEY in the environment.
// node tools/art.mjs <out-folder> <name> [--n 2] [--ref picture.png ...]     prompts are in tools/art.json
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const [out, name, ...rest] = process.argv.slice(2), P = JSON.parse(readFileSync(new URL('./art.json', import.meta.url))), job = P.jobs[name];
if (!job) { console.log(Object.keys(P.jobs).join(' ')); process.exit(1); }
let n = 1; const refs = []; for (let i = 0; i < rest.length; i++) { if (rest[i] === '--n') n = +rest[++i]; if (rest[i] === '--ref') refs.push(rest[++i]); }
const prompt = [job.plain ? '' : P.style, job.kind ? P.kinds[job.kind] : '', job.prompt].join('\n\n'); mkdirSync(out, { recursive: true });
const mime = f => readFileSync(f).subarray(0, 2).toString('hex') === 'ffd8' ? 'image/jpeg' : /webp$/.test(f) ? 'image/webp' : 'image/png';
await Promise.all(Array.from({ length: n }, async (_, i) => {
  const body = { contents: [{ parts: [...refs.map(f => ({ inlineData: { mimeType: mime(f), data: readFileSync(f).toString('base64') } })), { text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: job.ratio || '1:1', imageSize: job.size || '2K' } } };
  for (let a = 0; a < 3; a++) {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image-preview:generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GOOGLE_GEMINI_API_KEY }, body: JSON.stringify(body) });
    const j = await r.json(), img = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData && !p.thought); if (img) { const f = `${out}/${name}-${i + 1}.${/png/.test(img.inlineData.mimeType) ? 'png' : 'jpg'}`; writeFileSync(f, Buffer.from(img.inlineData.data, 'base64')); console.log(f); return; }
    console.log(name, i + 1, r.status, (j.error?.message || JSON.stringify(j)).slice(0, 200)); await new Promise(q => setTimeout(q, 4000 * (a + 1)));
  }
}));
