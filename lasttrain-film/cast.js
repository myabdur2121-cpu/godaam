// চরিত্র-ফ্যাক্টরি: প্রতি ফ্রেমে পোজ বদলালে ক্যানভাস নতুন করে আঁকা হয়
import * as THREE from 'three';
import * as C from './art-chars.js';
import { cv, finishCut } from './paper.js';
import { texOf } from './book.js';
import { blobShadow } from './cutmesh.js';

function dynPlane(c, h, ax, ay, side) {
  const t = texOf(c), w = h * c.width / c.height;
  const g = new THREE.PlaneGeometry(w, h); g.translate(w / 2 - ax * w, ay * h - h / 2, 0);
  const m = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .85, side });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5, side: THREE.DoubleSide });
  return { mesh, t };
}

export function makeMaster(H = .044) {
  const aF = cv(C.M_W, C.M_H), aB = cv(C.M_W, C.M_H);
  const cF = cv(C.M_W, C.M_H), cB = cv(C.M_W, C.M_H);
  const finish = (a, c) => { const f = finishCut(a, 12); const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(f, 0, 0); };
  C.drawMaster(aF.getContext('2d'), {}); finish(aF, cF);
  C.drawMasterBack(aB.getContext('2d'), {}); finish(aB, cB);
  const ay = 1640 / C.M_H;
  const F = dynPlane(cF, H, .5, ay, THREE.FrontSide), B = dynPlane(cB, H, .5, ay, THREE.BackSide);
  F.mesh.castShadow = true;
  const root = new THREE.Group(), body = new THREE.Group(); body.add(F.mesh, B.mesh); root.add(body);
  const shadow = blobShadow(H * .3, .5); root.add(shadow);
  // লণ্ঠনের আলো — ডান হাতের আন্দাজ-অবস্থানে
  const lamp = new THREE.PointLight('#ffc87e', 0, .22, 2);
  lamp.position.set(-H * .38, H * .3, .004); root.add(lamp);
  let key = '';
  return {
    root, body, shadow, lamp, H,
    pose(p) {
      const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
      if (k === key && !(p.trem > 0)) return; key = k;   // কাঁপুনি থাকলে প্রতি ফ্রেমে আঁকো
      C.drawMaster(aF.getContext('2d'), p); finish(aF, cF);
      C.drawMasterBack(aB.getContext('2d'), p); finish(aB, cB);
      F.t.needsUpdate = B.t.needsUpdate = true;
      lamp.intensity = p.lantern ? .035 : 0;
    },
    head(v = new THREE.Vector3()) { return v.set(0, H * .97, 0).applyMatrix4(body.matrixWorld); },
  };
}

export function makeGirl(H = .0295) {
  const a = cv(C.G_W, C.G_H), c = cv(C.G_W, C.G_H);
  const finish = () => { const f = finishCut(a, 11); const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(f, 0, 0); };
  C.drawGirl(a.getContext('2d'), {}); finish();
  const ay = 994 / C.G_H;
  const F = dynPlane(c, H, .5, ay, THREE.DoubleSide);
  F.mesh.castShadow = true;
  const root = new THREE.Group(), body = new THREE.Group(); body.add(F.mesh); root.add(body);
  const shadow = blobShadow(H * .3, .4); root.add(shadow);
  // ভুতুড়ে মৃদু আভা
  const aura = new THREE.PointLight('#cfe0ff', 0, .12, 2);
  aura.position.set(0, H * .5, .006); root.add(aura);
  let key = '';
  return {
    root, body, shadow, aura, H,
    pose(p) {
      const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
      if (k === key) return; key = k;
      C.drawGirl(a.getContext('2d'), p); finish(); F.t.needsUpdate = true;
    },
    head(v = new THREE.Vector3()) { return v.set(0, H * .98, 0).applyMatrix4(body.matrixWorld); },
  };
}
