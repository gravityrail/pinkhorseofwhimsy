// Turns slimmed sculpts into small game files: node tools/pack-models.mjs <folder of slimmed models> [names]
// Needs @gltf-transform/core, extensions and functions, meshoptimizer and sharp (npm i --no-save).
// Each model is turned to face -z, sized by its length and centred. Surface directions are kept in model space.
import fs from 'node:fs';
import * as THREE from 'three';
import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';

const [src, ...only] = process.argv.slice(2);
const here = (f) => new URL(f, import.meta.url);
const SPEC = JSON.parse(fs.readFileSync(here('./models.json')));
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });

async function pack(name) {
  const s = { turn: [0, 0, 0], long: 4.6, tex: 1024, ...SPEC[name] };
  const doc = await io.read(`${src}/${name}.glb`), root = doc.getRoot();
  const prim = root.listMeshes()[0].listPrimitives()[0], mat = prim.getMaterial(), buffer = root.listBuffers()[0];
  const turn = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...s.turn.map((v) => (v * Math.PI) / 180), 'YXZ'));
  const v = new THREE.Vector3(), box = new THREE.Box3();
  const from = prim.getAttribute('POSITION').getArray(), to = new Float32Array(from.length);
  for (let i = 0; i < from.length; i += 3) { v.fromArray(from, i).applyMatrix4(turn); box.expandByPoint(v); v.toArray(to, i); }
  const size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3()), k = s.long / size.z;
  for (let i = 0; i < to.length; i += 3) { to[i] = (to[i] - mid.x) * k; to[i + 1] = (to[i + 1] - box.min.y) * k; to[i + 2] = (to[i + 2] - mid.z) * k; }
  const put = (type, array) => prim.setAttribute(type, doc.createAccessor().setType('VEC3').setArray(array).setBuffer(buffer));
  put('POSITION', to);
  const old = prim.getAttribute('NORMAL').getArray(), n = new Float32Array(old.length);
  for (let i = 0; i < old.length; i += 3) v.fromArray(old, i).applyMatrix4(turn).normalize().toArray(n, i);
  put('NORMAL', n);
  const nt = mat.getNormalTexture(), { data, info } = await sharp(nt.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    v.set(data[i] / 127.5 - 1, data[i + 1] / 127.5 - 1, data[i + 2] / 127.5 - 1).applyMatrix4(turn).normalize();
    data[i] = (v.x + 1) * 127.5; data[i + 1] = (v.y + 1) * 127.5; data[i + 2] = (v.z + 1) * 127.5;
  }
  const webp = (image, px, quality) => image.resize(px, px).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
  nt.setMimeType('image/webp').setImage(await webp(sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }), 1024, 84));
  const base = mat.getBaseColorTexture(), rough = mat.getMetallicRoughnessTexture();
  base.setMimeType('image/webp').setImage(await webp(sharp(base.getImage()).removeAlpha(), s.tex, 84));
  rough.setMimeType('image/webp').setImage(await webp(sharp(rough.getImage()).removeAlpha(), 512, 76));
  doc.createExtension(EXTTextureWebP).setRequired(true);
  root.listNodes().forEach((o) => o.setMatrix(new THREE.Matrix4().toArray()));
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeTexcoord: 12 }));
  const bin = await io.writeBinary(doc);
  fs.writeFileSync(here(`../public/models/${name}.glb`), bin);
  console.log(name.padEnd(8), `${bin.length >> 10} KB`, prim.getIndices().getCount() / 3, 'triangles, size', size.toArray().map((x) => (x * k).toFixed(2)).join(' x '));
}
await Promise.all((only.length ? only : Object.keys(SPEC).filter((n) => fs.existsSync(`${src}/${n}.glb`))).map((n) => pack(n).catch((e) => console.log('FAILED', n, e.message))));
