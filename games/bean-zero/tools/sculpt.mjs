// Turns a picture into a raw sculpted model with Seed3D v3 on fal.ai: node tools/sculpt.mjs <pictures folder> <raw folder> name=picture ... (about $0.50 each)
import fs from 'node:fs';
const [pics, raw, ...jobs] = process.argv.slice(2), H = { Authorization: `Key ${process.env.FAL_API_KEY}`, 'content-type': 'application/json' }; fs.mkdirSync(raw, { recursive: true });
await Promise.all(jobs.map(async j => {
  const [name, pic] = j.split('='), file = `${raw}/${name}.glb`; if (fs.existsSync(file)) return;
  const body = { image_url: `data:image/jpeg;base64,${fs.readFileSync(`${pics}/${pic || name}.jpg`).toString('base64')}`, geometry_quality: 'high', texture_resolution: '4k' };
  let q = await (await fetch('https://queue.fal.run/bytedance/seed3d/v3', { method: 'POST', headers: H, body: JSON.stringify(body) })).json(); if (!q.status_url) { console.log('FAIL', name, JSON.stringify(q).slice(0, 300)); return; }
  for (let t = Date.now(); ;) { await new Promise(r => setTimeout(r, 5000)); const s = await (await fetch(q.status_url, { headers: H })).json(); if (s.status === 'COMPLETED') break; if (Date.now() - t > 15 * 60e3 || !/IN_/.test(s.status)) { console.log('FAIL', name, JSON.stringify(s).slice(0, 300)); return; } }
  const r = await (await fetch(q.response_url, { headers: H })).json(), find = o => typeof o === 'string' ? /^https.*\.glb/.test(o) ? o : null : o && typeof o === 'object' ? Object.values(o).map(find).find(Boolean) : null, url = find(r);
  if (!url) { console.log('FAIL', name, JSON.stringify(r).slice(0, 400)); return; } fs.writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer())); fs.appendFileSync(`${raw}/ledger.txt`, `0.50 ${name} ${JSON.stringify(r.usage || '')}\n`); console.log('ok', name, fs.statSync(file).size >> 20, 'MB');
}));
