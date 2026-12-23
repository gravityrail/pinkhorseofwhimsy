// Turns the slimmed models into small game files: node tools/pack-models.mjs <folder of slimmed models> [names]
// Needs: npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
// Each model is turned to face -z, sized, stood on the ground and given bones. The colour picture keeps soft shading; its alpha holds roughness.
import fs from 'node:fs'; import * as THREE from 'three'; import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions'; import { meshopt } from '@gltf-transform/functions'; import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { skin } from './skin.mjs';
const [src, ...only] = process.argv.slice(2), here = f => new URL(f, import.meta.url), OUT = here('../public/art/').pathname, SPEC = JSON.parse(fs.readFileSync(here('./models.json'))), RIGS = JSON.parse(fs.readFileSync(here('../src/rigs.json')));
await MeshoptEncoder.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const pix = async t => { const { data, info } = await sharp(Buffer.from(t.getImage())).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { d: data, w: info.width, h: info.height }; };
async function pack(n) {
  const s = { turn: [0, 0, 0], fit: ['y', 1], ao: .8, ...SPEC[n] }; if (!s.rig) s.foot = 1;
  const doc = await io.read(`${src}/${n}.glb`), root = doc.getRoot(), prim = root.listMeshes()[0].listPrimitives()[0], mat = prim.getMaterial(), buf = root.listBuffers()[0], Q = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...s.turn.map(v => v * Math.PI / 180), 'YXZ')), v = new THREE.Vector3(), box = new THREE.Box3(), P = prim.getAttribute('POSITION').getArray(), A = new Float32Array(P.length);
  for (let i = 0; i < P.length; i += 3) { v.fromArray(P, i).applyMatrix4(Q); box.expandByPoint(v); v.toArray(A, i); }
  const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3()), k = s.fit[1] / size[s.fit[0]]; for (let i = 0; i < A.length; i += 3) { A[i] = (A[i] - mid.x) * k; A[i + 1] = (A[i + 1] - (s.foot ? box.min.y : mid.y)) * k; A[i + 2] = (A[i + 2] - mid.z) * k; }
  const put = (name, type, a) => prim.setAttribute(name, doc.createAccessor().setType(type).setArray(a).setBuffer(buf)); put('POSITION', 'VEC3', A);
  if (s.rig) { const w = skin(A, prim.getIndices().getArray(), RIGS[s.rig]); put('JOINTS_0', 'VEC4', w.idx); put('WEIGHTS_0', 'VEC4', w.wt); console.log(n, 'bones hold', JSON.stringify(w.count)); }
  const old = prim.getAttribute('NORMAL'), N = new Float32Array(A.length); if (old) { const o = old.getArray(); for (let i = 0; i < o.length; i += 3) v.fromArray(o, i).applyMatrix4(Q).normalize().toArray(N, i); prim.setAttribute('NORMAL', null); old.dispose(); put('NORMAL', 'VEC3', N); }
  const c = await pix(mat.getBaseColorTexture()), m = await pix(mat.getMetallicRoughnessTexture()), nm = await pix(mat.getNormalTexture()), q = new THREE.Vector3(), rgba = Buffer.alloc(c.w * c.h * 4);
  for (let i = 0, j = 0; i < c.d.length; i += 3, j += 4) { const ao = .2 + .8 * Math.pow(m.d[i] / 255, s.ao); for (let e = 0; e < 3; e++) rgba[j + e] = Math.min(255, c.d[i + e] * ao); rgba[j + 3] = Math.max(8, m.d[i + 1]); q.set(nm.d[i] / 127.5 - 1, nm.d[i + 1] / 127.5 - 1, nm.d[i + 2] / 127.5 - 1).applyMatrix4(Q).normalize(); nm.d[i] = (q.x + 1) * 127.5; nm.d[i + 1] = (q.y + 1) * 127.5; nm.d[i + 2] = (q.z + 1) * 127.5; }
  mat.getBaseColorTexture().setMimeType('image/webp').setImage(await sharp(rgba, { raw: { width: c.w, height: c.h, channels: 4 } }).resize(s.tex, s.tex).webp({ quality: 82, alphaQuality: 60, effort: 6, smartSubsample: true, exact: true }).toBuffer());
  mat.getNormalTexture().setMimeType('image/webp').setImage(await sharp(nm.d, { raw: { width: nm.w, height: nm.h, channels: 3 } }).resize(s.nor, s.nor).webp({ quality: 84, effort: 6, smartSubsample: true }).toBuffer()); mat.getMetallicRoughnessTexture().dispose();
  doc.createExtension(EXTTextureWebP).setRequired(true); root.listNodes().forEach(o => o.setMatrix(new THREE.Matrix4().toArray())); await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeTexcoord: 12 }));
  const bin = await io.writeBinary(doc); fs.writeFileSync(`${OUT}${n}.glb`, bin); console.log(n.padEnd(9), `${bin.length >> 10} KB`, `${prim.getIndices().getCount() / 3} faces`, 'size', [size.x, size.y, size.z].map(x => (x * k).toFixed(2)).join(' × '));
}
for (const n of only.length ? only : Object.keys(SPEC).filter(n => fs.existsSync(`${src}/${n}.glb`))) await pack(n).catch(e => console.log('FAIL', n, e.message));
