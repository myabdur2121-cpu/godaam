// ট্রেন-রিগ: ইঞ্জিন+টেন্ডার+বগি, দূরত্ব-চালিত চাকা/রড, হেডলাইট-বিম, ধোঁয়া, স্লাইড-দরজা
import * as THREE from 'three';
import * as T from './art-train.js';
import { cutMesh } from './cutmesh.js';
import { texOf } from './book.js';
import { mulberry, TAU, clamp, lerp } from './lib.js';

export function makeTrain() {
  const root = new THREE.Group();
  const selfGlow = (m, i = .3) => m.traverse(o => {
    if (o.isMesh && o.material && o.material.side === THREE.FrontSide) {
      o.material = o.material.clone();
      o.material.emissive = new THREE.Color('#ffffff');
      o.material.emissiveMap = o.material.map;
      o.material.emissiveIntensity = i;
    }
  });

  const LOCO_H = .062, DR = .0145, SR = .0085;
  const loco = cutMesh(T.locoBody(LOCO_H)); loco.position.y = .012; selfGlow(loco, .34); root.add(loco);
  const locoW = LOCO_H * 2.55;

  // ড্রাইভার-চাকা ×২ + সামনের ছোট চাকা
  const mkWheel = (r, spokes, crank, x) => {
    const m = cutMesh(T.wheel(r, spokes, crank), { shadow: false });
    m.position.set(x, r + .0005, .0035); root.add(m); return m;
  };
  const w1 = mkWheel(DR, 8, true, -.012);
  const w2 = mkWheel(DR, 8, true, .024);
  const w0 = mkWheel(SR, 6, false, -.052);

  // কানেক্টিং রড
  const rodL = .036 + .0004;
  const rod = cutMesh(T.rod(.0404), { shadow: false }); rod.position.z = .0052; root.add(rod);

  // টেন্ডার
  const tnd = cutMesh(T.tender(.045)); tnd.position.set(locoW / 2 + .038, .012, 0); selfGlow(tnd, .22); root.add(tnd);
  mkWheel(SR, 6, false, locoW / 2 + .018).position.z = .003;
  mkWheel(SR, 6, false, locoW / 2 + .058).position.z = .003;

  // বগি (জানালা-আলো জ্বলা, ১ নম্বর জানালায় মেয়ের ছায়া, দরজার জায়গা ফাঁকা)
  const CARR_H = .056, carrW = CARR_H * 2.5;
  const carrX = locoW / 2 + .078 + carrW / 2;
  const carr = cutMesh(T.carriage(CARR_H, { girlWin: 1, lit: true, doorGap: true })); carr.position.set(carrX, .012, 0); selfGlow(carr, .52); root.add(carr);
  mkWheel(SR, 6, false, carrX - carrW * .32).position.z = .003;
  mkWheel(SR, 6, false, carrX + carrW * .32).position.z = .003;

  // স্লাইড-দরজা (বগির দরজা-স্লটে; খোলে ডান দিকে সরে)
  const door = cutMesh(T.carriageDoor(.036), { shadow: false }); selfGlow(door, .35);
  const doorHome = carrX - carrW * .5 + carrW * .5; // বগির কেন্দ্রেই স্লট
  door.position.set(carrX, .0245, .0012); root.add(door);

  // হেডলাইট-বিম + আলো
  const beamTex = texOf(T.beamCanvas());
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(.36, .07),
    new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  beam.position.set(-locoW / 2 - .18, .05, .006); beam.scale.x = -1; beam.renderOrder = 6; root.add(beam);
  const head = new THREE.PointLight('#ffe9b0', .05, .5, 2);
  head.position.set(-locoW / 2 + .006, .052, .006); root.add(head);

  // ধোঁয়া-পাফ ×৮
  const puffs = [];
  for (let i = 0; i < 8; i++) {
    const p = cutMesh(T.smokePuff(11 + i * 7), { shadow: false });
    p.visible = false; root.add(p); puffs.push(p);
  }
  const chimX = -locoW / 2 + locoW * .165, chimY = LOCO_H + .012;

  let lastDist = 0;
  return {
    root, loco, carr, door, beam, head, puffs, carrX, locoW,
    doorOpen(u) { door.position.x = carrX + u * .024; },
    beamOn(v) { beam.visible = v > 0; beam.material.opacity = v; head.intensity = .05 * v; },
    // dist: কত পথ গেছে (মিটার, +x অভিমুখ মানে পিছনে; ট্রেন -x দিকে চলে → dist বাড়লে চাকা উল্টো ঘোরে)
    update(dist, t, smokeRate = 1) {
      const th = dist / DR;
      w1.rotation.z = th; w2.rotation.z = th; w0.rotation.z = dist / SR;
      // রড: দুই ক্র্যাঙ্ক-পিন একই ফেজে → রড অনুভূমিক, বৃত্তে ঘোরে
      const cr = DR * .45;
      rod.position.x = (.024 - .012) / 2 + Math.sin(th) * cr * 0 + (-.012 + .024) / 2;
      rod.position.x = .006 + Math.sin(-th) * 0; // কেন্দ্র স্থির
      const pinX = Math.sin(-th + Math.PI) * cr, pinY = -Math.cos(-th + Math.PI) * cr;
      rod.position.set(.006 + pinX, DR + .0005 + pinY, .0052);
      // ধোঁয়া
      const R = mulberry(3);
      puffs.forEach((p, i) => {
        const cyc = (t * .55 * smokeRate + i / 8) % 1;
        if (smokeRate <= 0) { p.visible = false; return; }
        p.visible = true;
        const drift = cyc * .085;
        p.position.set(chimX + drift * .55 + Math.sin(cyc * 9 + i) * .004, chimY + cyc * .075, -.002 + (i % 3) * .002);
        const s = .45 + cyc * 1.25;
        p.scale.setScalar(s);
        p.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.material.opacity = clamp(1.15 - cyc * 1.25); } });
      });
      lastDist = dist;
    },
  };
}
