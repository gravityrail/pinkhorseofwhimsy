// Extends a painting into a full 360° sky with iris360 on fal.ai (about $0.05): node tools/make-sky.mjs <pictures folder> <name> <painting or -> "<description>" [seed]
import fs from 'node:fs';
const [pics, name, from, prompt, seed] = process.argv.slice(2), H = { Authorization: `Key ${process.env.FAL_API_KEY}`, 'content-type': 'application/json' };
const r = await (await fetch('https://fal.run/speridlabs/iris360-dev/fast', { method: 'POST', headers: H, body: JSON.stringify({ prompt, seed: +seed || 7, output_format: 'png', enable_prompt_expansion: false, ...(from !== '-' && { image_urls: [`data:image/jpeg;base64,${fs.readFileSync(`${pics}/${from}.jpg`).toString('base64')}`] }) }) })).json();
const find = o => typeof o === 'string' ? /^https.*\.(png|jpe?g|webp)/.test(o) ? o : null : o && typeof o === 'object' ? Object.values(o).map(find).find(Boolean) : null, url = find(r); if (!url) throw new Error(JSON.stringify(r).slice(0, 400));
fs.writeFileSync(`${pics}/${name}.png`, Buffer.from(await (await fetch(url)).arrayBuffer())); fs.appendFileSync(`${pics}/ledger.txt`, `0.05 ${name}\n`); console.log('ok', name);
