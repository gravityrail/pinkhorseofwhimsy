// Paints reference pictures and textures with Gemini: node tools/make-pictures.mjs <output folder> [names] (costs about $0.15 each)
// Prompts are in pictures.json. Each name can ask for several candidates with "n"; keep the best one.
import fs from 'node:fs';
const [out, ...only] = process.argv.slice(2), KEY = process.env.GOOGLE_GEMINI_API_KEY, MODEL = process.env.MODEL || 'gemini-3-pro-image';
const SPEC = JSON.parse(fs.readFileSync(new URL('./pictures.json', import.meta.url))), { styles, pictures } = SPEC;
fs.mkdirSync(out, { recursive: true }); const ledger = `${out}/ledger.txt`;
async function paint(name, i) {
  const p = pictures[name], file = `${out}/${name}${(p.n || 1) > 1 ? '-' + i : ''}.jpg`; if (fs.existsSync(file)) return;
  const parts = (p.from || []).map(f => ({ inlineData: { mimeType: /png$/.test(f) ? 'image/png' : 'image/jpeg', data: fs.readFileSync(`${out}/${f}`).toString('base64') } }));
  parts.push({ text: `${p.text} ${styles[p.style] || ''}` });
  for (let t = 0; t < 3; t++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY }, body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: p.shape || '1:1', imageSize: p.size || '2K' } } }) });
    const j = await r.json(), d = j.candidates?.[0]?.content?.parts?.find(q => q.inlineData && !q.thought)?.inlineData;
    if (d) { fs.writeFileSync(file, Buffer.from(d.data, 'base64')); fs.appendFileSync(ledger, `0.15 ${name}-${i}\n`); console.log('ok', file.split('/').pop()); return; }
    console.log('retry', name, r.status, JSON.stringify(j.error?.message || j.candidates?.[0]?.finishReason || j).slice(0, 160)); await new Promise(q => setTimeout(q, 4000 * (t + 1)));
  }
}
const jobs = Object.keys(pictures).filter(n => !only.length || only.includes(n)).flatMap(n => Array.from({ length: pictures[n].n || 1 }, (_, i) => [n, i]));
await Promise.all(Array.from({ length: 8 }, async () => { for (let j; (j = jobs.shift());) await paint(...j); }));
