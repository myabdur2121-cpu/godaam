// ═══════════ শেষ ট্রেন (The Last Train) — ২ মিনিটের কাগজ-ফিল্ম ═══════════
import * as THREE from 'three';
import { seg, eio, ss, eo, ei, lerp, clamp, mulberry } from './lib.js';
import * as S from './art-station.js';
import * as K from './cards.js';
import { cv, paperFill } from './paper.js';
import { texOf } from './book.js';
import { cutMesh, blobShadow } from './cutmesh.js';
import { makePost } from './post.js';
import { makeMaster, makeGirl } from './cast.js';
import { makeTrain } from './train.js';

const W = 960, H = 540;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, W / H, .004, 30);
scene.add(cam);
const post = makePost(renderer, scene, cam, W, H);

await document.fonts.load('700 60px "Noto Sans Bengali"', 'নির্জনপুর শেষ ট্রেন বাবা');

// ═══════════ পরিবেশ ═══════════
scene.background = new THREE.Color('#0b1020');
scene.fog = new THREE.FogExp2('#0d1322', .8);

const groundC = cv(1024, 1024); paperFill(groundC.getContext('2d'), 1024, 1024, '#262b33', 11, .09);
const gt = texOf(groundC); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(3, 3);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshStandardMaterial({ map: gt, roughness: .95 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

// রাতের আকাশ
const skyC = cv(2048, 1024); {
  const x = skyC.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, '#0a0f1f'); g.addColorStop(.72, '#16203a'); g.addColorStop(1, '#232f4e');
  x.fillStyle = g; x.fillRect(0, 0, 2048, 1024);
  paperFill(x, 2048, 1024, 'rgba(0,0,0,0)', 4, .05);
  const R = mulberry(23);
  for (let i = 0; i < 130; i++) {
    const px = R() * 2048, py = R() * 650, r = .8 + R() * 2.2;
    x.beginPath(); x.arc(px, py, r, 0, 7); x.fillStyle = `rgba(255,244,214,${.25 + R() * .55})`; x.fill();
  }
}
const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .95), new THREE.MeshBasicMaterial({ map: texOf(skyC), fog: false }));
sky.position.set(0, .4, -.55); scene.add(sky);
// ভোরের আকাশ
const dawnC = cv(2048, 1024); {
  const x = dawnC.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, '#9db4cf'); g.addColorStop(.55, '#e8cba8'); g.addColorStop(1, '#f2b988');
  x.fillStyle = g; x.fillRect(0, 0, 2048, 1024);
  paperFill(x, 2048, 1024, 'rgba(0,0,0,0)', 6, .05);
}
const skyM = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .95), new THREE.MeshBasicMaterial({ map: texOf(dawnC), fog: false }));
skyM.position.set(0, .4, -.551); skyM.visible = false; scene.add(skyM);

// ═══════════ আলো ═══════════
const amb = new THREE.AmbientLight('#36466b', .8); scene.add(amb);
const moonL = new THREE.DirectionalLight('#aebfe8', 1.45);
moonL.position.set(-.35, .6, .3); moonL.castShadow = true;
moonL.shadow.mapSize.set(2048, 2048);
Object.assign(moonL.shadow.camera, { left: -.45, right: .45, top: .4, bottom: -.1, near: .05, far: 2 });
moonL.shadow.bias = -3e-4; scene.add(moonL);
const rim = new THREE.DirectionalLight('#5a6c9c', .5); rim.position.set(.3, .25, .8); scene.add(rim);
const sunL = new THREE.DirectionalLight('#ffd9a8', 0); sunL.position.set(.5, .5, .45); scene.add(sunL);

// ═══════════ সেট ═══════════
const px_ = (item, o) => cutMesh(item, o);
const hillsFar = px_(S.nightHills(1.1, .14, '#1a2440', 3)); hillsFar.position.set(0, 0, -.5);
hillsFar.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.fog = false; } }); scene.add(hillsFar);
const hillsNear = px_(S.nightHills(1.2, .1, '#1b2338', 8)); hillsNear.position.set(-.1, 0, -.44); scene.add(hillsNear);
const moon = px_(S.paperMoon(.052)); moon.position.set(-.245, .235, -.52);
moon.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.fog = false; o.material.emissive = new THREE.Color('#fff6d8'); o.material.emissiveMap = o.material.map; o.material.emissiveIntensity = .75; } });
scene.add(moon);
const trk = px_(S.track(.95)); trk.rotation.x = -Math.PI / 2 + .06; trk.position.set(0, .0012, .175); scene.add(trk);
const plat = px_(S.platform(.6, .03)); plat.position.set(0, 0, .075); scene.add(plat);
const deckC = cv(1024, 300); paperFill(deckC.getContext('2d'), 1024, 300, '#8d8371', 17, .08);
const deck = new THREE.Mesh(new THREE.PlaneGeometry(.6, .165), new THREE.MeshStandardMaterial({ map: texOf(deckC), roughness: .95 }));
deck.rotation.x = -Math.PI / 2; deck.position.set(0, .0302, -.0075); deck.receiveShadow = true; scene.add(deck);
const DY = .03;
const house = px_(S.stationHouse(.115)); house.position.set(.02, DY, -.075); scene.add(house);
// ঘড়ি — কাঁটা আলাদা
const clock = px_(S.clockPost(.078, 0, { noHands: true })); clock.position.set(-.155, DY, -.045); scene.add(clock);
const CFX = -.155, CFY = DY + .0655, CFZ = -.0445; // ডায়ালের কেন্দ্র
const handM = px_(S.clockHand(.0105, 7), { shadow: false }); handM.position.set(CFX, CFY, CFZ + .0008); scene.add(handM);
const handH = px_(S.clockHand(.0072, 9), { shadow: false }); handH.position.set(CFX, CFY, CFZ + .0005); scene.add(handH);
const lampL = px_(S.lampPost(.088)); lampL.position.set(-.205, DY, -.028); scene.add(lampL);
const lampR = px_(S.lampPost(.088)); lampR.scale.x = -1; lampR.position.set(.215, DY, -.028); scene.add(lampR);
const bnch = px_(S.bench(.062)); bnch.position.set(-.09, DY, -.032); scene.add(bnch);
const sig = px_(S.signalPost(.072, 'red')); sig.position.set(.42, 0, .12); scene.add(sig);
// বেঞ্চিতে পড়ে থাকা ছবি (ভোরের শটে)
const photoB = px_(S.photoProp(.016), { shadow: false });
photoB.rotation.x = -.95; photoB.rotation.z = .12;
photoB.position.set(-.084, DY + .019, -.0285); photoB.visible = false; scene.add(photoB);

// ব্যবহারিক আলো
const practicals = [];
function warmPoint(x, y, z, i = .028, d = .5) {
  const L = new THREE.PointLight('#ffc87e', i, d, 2); L.position.set(x, y, z); L.userData.i0 = i; scene.add(L); practicals.push(L); return L;
}
warmPoint(-.205 + .011, DY + .062, -.025);
warmPoint(.215 - .011, DY + .062, -.025);
warmPoint(.02, DY + .045, -.068, .02, .4);
const moonGlow = new THREE.PointLight('#c8d8ff', .012, .9, 2); moonGlow.position.set(-.245, .235, -.5); scene.add(moonGlow);

// কুয়াশা-পর্দা
const fogStrips = [];
for (let i = 0; i < 3; i++) {
  const fc = cv(1024, 160), fx = fc.getContext('2d');
  const R = mulberry(40 + i);
  fx.filter = 'blur(18px)';
  for (let k = 0; k < 10; k++) {
    fx.beginPath(); fx.ellipse(R() * 1024, 80 + (R() - .5) * 40, 120 + R() * 190, 26 + R() * 26, 0, 0, 7);
    fx.fillStyle = `rgba(190,205,235,${.10 + R() * .12})`; fx.fill();
  }
  const fm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .1),
    new THREE.MeshBasicMaterial({ map: texOf(fc), transparent: true, depthWrite: false, opacity: .38 }));
  fm.position.set(0, .012 + i * .01, .24 - i * .26); scene.add(fm); fogStrips.push(fm);
}

// ═══════════ চরিত্র + ট্রেন ═══════════
const master = makeMaster(.044); scene.add(master.root);
const girl = makeGirl(.0295); girl.aura.intensity = .014; scene.add(girl.root);
const train = makeTrain(); train.root.position.set(.85, 0, .175); scene.add(train.root);
const trainFill = new THREE.DirectionalLight('#7888b8', .55); trainFill.position.set(-.2, .2, .9); trainFill.target = train.root; scene.add(trainFill);

// ═══════════ ওভারলে-কার্ড ═══════════
let ord = 20;
function mkCard(canvas, black = false) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(.1223, .0688),
    black ? new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, fog: false })
      : new THREE.MeshBasicMaterial({ map: texOf(canvas), transparent: true, opacity: 0, depthTest: false, fog: false }));
  m.position.z = -.12; m.renderOrder = ord++; m.visible = false; cam.add(m); return m;
}
const cardTitle = mkCard(K.titleCard());
const cardSub = mkCard(K.subCard('বাবা, এবার বাড়ি চলো।'));
const cardPhoto = mkCard(K.photoInsert());
const cardEnd = mkCard(K.endCard());
const cardFade = mkCard(null, true);
const setCard = (m, o) => { m.opacity !== o; m.material.opacity = o; m.visible = o > .003; };

// ═══════════ সহায়ক ═══════════
const blink = (t, seed = 0) => { const c = (t + seed) % 4.3; return c > 4.05 ? 0 : 1; };
const look3 = new THREE.Vector3();
function aim(cx, cy, cz, tx, ty, tz, aper = .02) {
  cam.position.set(cx, cy, cz); cam.lookAt(tx, ty, tz);
  post.dof.focus = cam.position.distanceTo(look3.set(tx, ty, tz)); post.dof.aper = aper;
}
// ঘড়ির কাঁটা: মিনিট-কোণ (রেডিয়ান, ক্লকওয়াইজ)
const setClock = (hFrac, mFrac) => { handH.rotation.z = -hFrac * Math.PI * 2; handM.rotation.z = -mFrac * Math.PI * 2; };

// ভোর-রূপান্তর
let morningOn = false;
function setMorning() {
  if (morningOn) return; morningOn = true;
  sky.visible = false; skyM.visible = true; moon.visible = false; moonGlow.intensity = 0;
  scene.background = new THREE.Color('#aab6c4'); scene.fog = new THREE.FogExp2('#c8bca8', .32);
  amb.color.set('#9a8f80'); amb.intensity = 1.05;
  moonL.intensity = 0; rim.intensity = .25; rim.color.set('#d9c8ae');
  sunL.intensity = 1.5; trainFill.intensity = 0;
  practicals.forEach(L => L.intensity = 0);
  fogStrips.forEach(f => f.material.opacity = .14);
  train.root.visible = false; train.beamOn(0);
  master.root.visible = false; girl.root.visible = false;
  photoB.visible = true;
  setClock(7.09 / 12, 5 / 60);
  hillsFar.traverse(o => { if (o.isMesh && o.material.color) o.material.color.set('#8a92a8'); });
  hillsNear.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.set('#b8a890'); } });
}

// ═══════════ টাইমলাইন ═══════════
window.DUR = 120;
window.EV = { title: 2, walk: 12, clock: 22, bell: 29.2, whistle: 29.6, trainIn: 31, squeal: 41.5, stop: 44, door: 47.5, girlDown: 53, meet: 58, give: 72, trem: 74, insert: 79, gasp: 86, line: 89, doorClose: 95, depart: 97.5, dawn: 104.5, end: 116 };

const MX = -.01, GZ = .215; // সংলাপ-মঞ্চ
window.render = (t) => {
  // ---------- ডিফল্ট প্রতি-ফ্রেম ----------
  fogStrips.forEach((f, i) => { f.position.x = Math.sin(t * .13 + i * 2.1) * .05; });
  post.bloom.strength = .35;
  setCard(cardTitle, 0); setCard(cardSub, 0); setCard(cardPhoto, 0); setCard(cardEnd, 0); setCard(cardFade, 0);

  if (t < 104) {
    // রাতের ঘড়ি: ২২-২৯.২ সেকেন্ডে ১১:৫৮→১২:০০
    const mf = lerp(58 / 60, 1, eio(seg(t, 23, 29.2)));
    setClock((11 + mf) / 12, mf % 1);
  }

  // ═══ S1: এস্টাব্লিশিং (0–12) ═══
  if (t < 12) {
    const u = ss(seg(t, 0, 12));
    aim(lerp(-.05, -.02, u), lerp(.14, .105, u), lerp(.56, .44, u), .01, .055, -.05, .028);
    master.root.position.set(.1, DY, .018); master.root.visible = true;
    master.body.rotation.y = 0; master.root.scale.x = 1;
    master.pose({ lantern: true, armR: .12, armL: .04, stoop: .55, eyes: blink(t), look: -.2, mouth: 'calm' });
    girl.root.visible = false;
    setCard(cardTitle, seg(t, 2, 4) - seg(t, 9.5, 11.5));
    setCard(cardFade, 1 - seg(t, 0, 1.8));
  }
  // ═══ S2: টহল (12–22) ═══
  else if (t < 22) {
    const u = eio(seg(t, 12.5, 21));
    const mx = lerp(.1, -.015, u);
    aim(lerp(.07, -.01, ss(seg(t, 12, 22))), .085, .3, mx, DY + .025, .018, .022);
    const dist = (.1 - mx);
    master.root.position.set(mx, DY, .018);
    const moving = u > .01 && u < .99;
    master.pose({
      lantern: true, armR: .14, armL: moving ? .1 : .04, walk: moving ? dist / .02 : 0,
      lanternAng: moving ? Math.sin(dist / .02 * Math.PI * 2) * .14 : 0,
      stoop: .55, eyes: blink(t), look: moving ? .15 : -.3, mouth: 'calm',
    });
    master.root.scale.x = -1; // বাঁ দিকে হাঁটা → মুখ বাঁয়ে
  }
  // ═══ S3: ঘড়ি ১২টা (22–30) ═══
  else if (t < 30) {
    const u = ss(seg(t, 22, 30));
    aim(-.155 + .028 * (1 - u * .4), DY + .062, .085 - u * .02, CFX, CFY + .004, CFZ, .009);
    master.root.position.set(-.015, DY, .018); master.root.scale.x = -1;
    master.pose({ lantern: true, armR: .14, armL: .04, stoop: .55, eyes: blink(t), look: 0, mouth: 'calm' });
  }
  // ═══ S4: ট্রেন আসছে (30–46) ═══
  else if (t < 46) {
    const shake = Math.sin(t * 43) * .0006 * seg(t, 36, 43) * (1 - seg(t, 43.5, 44.5));
    aim(-.3 + shake, .082, .44, .3, .02 + shake, .15, .02);
    // ট্রেন: দূর থেকে এসে থামে
    const u = eio(seg(t, 31, 44));
    const tx = lerp(.85, -.177, u);
    train.root.position.x = tx;
    train.update(.85 - tx, t, 1 - seg(t, 42, 44) * .85);
    train.beamOn(seg(t, 30, 32.5));
    // মাস্টার ঘুরে দাঁড়ায় (পিঠ), এক পা পিছু
    master.root.position.set(-.075 - seg(t, 33, 35) * .012, DY, .024);
    master.root.scale.x = 1; master.body.rotation.y = Math.PI * seg(t, 31.5, 33);
    master.pose({ lantern: true, armR: .14, armL: .04, stoop: .5, walk: 0, eyes: 1, mouth: 'calm' });
  }
  // ═══ S5: দরজা খোলে, মেয়ে নামে (46–58) ═══
  else if (t < 58) {
    aim(.028, .052, .34, .05, .033, .17, .016);
    train.root.position.x = -.177; train.update(.85 + .177, t, .12);
    train.beamOn(1);
    train.doorOpen(eio(seg(t, 47.5, 49.5)));
    master.root.visible = t > 56 ? false : true;
    // মেয়ে: ৫১-এ দোরগোড়ায়, ৫৩–৫৫.৫ নামে
    if (t > 51) {
      girl.root.visible = true;
      const d = eio(seg(t, 53, 55.5));
      const hop = Math.sin(d * Math.PI) * .006;
      girl.root.position.set(lerp(.05, .044, d), lerp(.0165, 0, d) + hop, lerp(.179, GZ, d));
      girl.pose({ eyes: blink(t, 1), look: 0, mouth: 'calm', blush: .5, walk: d > .02 && d < .98 ? d * 1.8 : 0, photoR: true, armL: .12 });
      girl.aura.intensity = .014 + seg(t, 51, 52.5) * .008;
    } else girl.root.visible = false;
  }
  // ═══ S6: সাক্ষাৎ, ছবি হস্তান্তর (58–74) ═══
  else if (t < 74) {
    aim(.005, .044, .37, .013, .025, GZ, .02);
    train.root.position.x = -.177; train.update(.85 + .177, t, .1); train.beamOn(1); train.doorOpen(1);
    // মাস্টার বাঁ থেকে ঢোকে
    const mu = eio(seg(t, 58.5, 63.5));
    const mx = lerp(-.14, MX, mu);
    master.root.visible = true; master.root.position.set(mx, 0, GZ);
    master.body.rotation.y = 0; master.root.scale.x = 1;
    const mWalking = mu > .01 && mu < .99;
    master.pose({
      lantern: t < 69, armR: t < 69 ? .12 : lerp(.12, .55, eio(seg(t, 69.5, 71.5))),
      armL: t > 69 ? lerp(.08, .62, eio(seg(t, 69.5, 71.5))) : (mWalking ? .1 : .05),
      walk: mWalking ? (mx + .14) / .02 : 0,
      stoop: lerp(.55, .8, seg(t, 68, 70)),
      eyes: blink(t), look: .35, mouth: t > 71 ? 'open' : 'calm', wide: seg(t, 63, 64) * .5,
      photoL: t >= 72,
    });
    // মেয়ে এগিয়ে আসে
    const gu = eio(seg(t, 63.5, 67.5));
    girl.root.visible = true;
    girl.root.position.set(lerp(.044, .021, gu), 0, GZ);
    girl.root.scale.x = -1; // মাস্টারের দিকে মুখ
    girl.pose({
      eyes: blink(t, 1), look: .3, mouth: t > 70 ? 'smile' : 'calm', blush: .55,
      walk: gu > .01 && gu < .99 ? gu * 1.4 : 0,
      photoR: t < 72, armL: t > 68 && t < 72.5 ? lerp(.1, .8, eio(seg(t, 68, 70))) : .1,
    });
  }
  // ═══ S7: কাঁপা হাত + ছবি-ইনসার্ট (74–88) ═══
  else if (t < 88) {
    train.root.position.x = -.177; train.update(.85 + .177, t, .08); train.beamOn(1);
    const headY = .0355;
    aim(MX + .004, headY + .004, GZ + .085, MX, headY, GZ, .009);
    master.root.visible = true; master.root.position.set(MX, 0, GZ);
    const tr = seg(t, 74, 77.5) * (1 - seg(t, 85.5, 87) * .55);
    master.pose({
      photoL: true, armL: .78, armR: .1, lantern: false,
      stoop: .75, trem: tr,
      eyes: t > 86 ? 1 : .85, wide: seg(t, 86, 87),
      look: t > 86 ? .4 : -.1, headTilt: t > 86 ? -.06 : .1,
      browSad: .9, browUp: t > 86 ? .9 : .2,
      mouth: t > 86 ? 'gasp' : 'tremble',
    });
    // মেয়ে নিঃশব্দে দোরগোড়ায় ফিরে যায় (ইনসার্টের আড়ালে)
    if (t > 84) { girl.root.position.set(.05, .0165, .179); girl.root.scale.x = 1; girl.pose({ eyes: 1, look: 0, mouth: 'calm', blush: .5, photoR: false, armL: .1 }); }
    setCard(cardPhoto, seg(t, 79, 80.5) - seg(t, 84.5, 86));
  }
  // ═══ S8: "বাবা, এবার বাড়ি চলো" + বিদায় (88–104) ═══
  else {
    const u = seg(t, 88, 104);
    aim(lerp(.0, -.02, u), .055, lerp(.4, .46, u), .02, .035, .18, .022);
    // ট্রেন ছাড়ে
    const dep = ei(seg(t, 97.5, 103.5));
    const tx = -.177 - dep * .95;
    train.root.position.x = tx; train.root.visible = true;
    train.update(.85 + .177 + dep * .95, t, .15 + seg(t, 96.5, 99) * .85);
    train.beamOn(1); train.doorOpen(1 - eio(seg(t, 95, 96.8)));
    // মেয়ে দোরগোড়ায়, কথা বলে, দরজা বন্ধ হলে অদৃশ্য
    girl.root.visible = t < 96.3;
    girl.root.position.set(-.177 + train.carrX + 0, .0165, .179);
    girl.root.position.x = tx + train.carrX;
    girl.root.scale.x = 1;
    const speaking = t > 89 && t < 93 && (t * 5 | 0) % 2 === 0;
    girl.pose({ eyes: blink(t, 1), look: 0, mouth: speaking ? 'speak' : (t > 92.5 ? 'smile' : 'calm'), blush: .6, photoR: false, armL: t > 90 && t < 95 ? .5 : .1 });
    setCard(cardSub, seg(t, 88.8, 89.8) - seg(t, 93.8, 94.8));
    // মাস্টার হাত বাড়ায়, তারপর নামায়
    master.root.visible = true; master.root.position.set(MX, 0, GZ);
    master.root.scale.x = 1; master.body.rotation.y = Math.PI; // ট্রেনের দিকে পিঠ-দৃশ্য
    master.pose({ photoL: true, armL: .2, armR: t > 91 && t < 99 ? .7 : .15, lantern: false, stoop: .6, walk: 0, eyes: 1, mouth: 'calm' });
    // ১০৩.২–১০৪.৫ ফেড-টু-ব্ল্যাক
    setCard(cardFade, seg(t, 103, 104));
  }

  // ═══ S9–S10: ভোর (104–120) ═══
  if (t >= 104) {
    setMorning();
    const u = ss(seg(t, 105, 114));
    const v = ss(seg(t, 114, 119));
    aim(lerp(-.0, -.084, u), lerp(.105, .072, u) - v * .014, lerp(.44, .175, u) - v * .07,
      -.084, DY + lerp(.03, .019, u), -.0285, lerp(.028, .011, u));
    setCard(cardFade, Math.max(1 - seg(t, 104.5, 106.5), 0) + seg(t, 118.6, 120));
    setCard(cardEnd, seg(t, 116, 117.5));
    post.bloom.strength = .22;
  }

  post.composer.render();
};

window.render(0);
window.READY = true;
