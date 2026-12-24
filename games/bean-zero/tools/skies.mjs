// Wraps each flat sky painting into a seamless 360 degree sky with iris360 on fal.ai.
// FAL_API_KEY=... node tools/skies.mjs <pictures folder> <out folder> name...
import fs from 'node:fs';

const [pics, out, ...names] = process.argv.slice(2);
const headers = { Authorization: `Key ${process.env.FAL_API_KEY}`, 'content-type': 'application/json' };
const firstUrl = (o) => (typeof o === 'string' ? (/^https.*\.(png|jpe?g|webp)/.test(o) ? o : null) : o && typeof o === 'object' ? Object.values(o).map(firstUrl).find(Boolean) : null);
fs.mkdirSync(out, { recursive: true });
await Promise.all(names.map(async (name) => {
  const image_url = `data:image/jpeg;base64,${fs.readFileSync(`${pics}/${name}.jpg`).toString('base64')}`;
  const job = await (await fetch('https://queue.fal.run/speridlabs/iris360-dev/fast', { method: 'POST', headers, body: JSON.stringify({ image_urls: [image_url] }) })).json();
  if (!job.status_url) return console.log('FAILED', name, JSON.stringify(job).slice(0, 300));
  for (let i = 0; i < 90; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const { status } = await (await fetch(job.status_url, { headers })).json();
    if (status === 'COMPLETED') break;
  }
  const result = await (await fetch(job.response_url, { headers })).json();
  const url = firstUrl(result);
  if (!url) return console.log('FAILED', name, JSON.stringify(result).slice(0, 300));
  fs.writeFileSync(`${out}/${name}.png`, Buffer.from(await (await fetch(url)).arrayBuffer()));
  console.log('wrapped', name);
}));
