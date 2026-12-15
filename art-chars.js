// শেষ ট্রেন — চরিত্র: বৃদ্ধ স্টেশনমাস্টার (পূর্ণ মুখ-রিগ) + ছোট্ট মেয়ে। সব শেপ হাতে-কাটা।
import { mulberry, TAU, clamp, lerp } from './lib.js';
import { cv, sh, blob, crescent, INK, rr } from './paper.js';

const LW = 10, LW2 = 5.5;

// ================= বৃদ্ধ স্টেশনমাস্টার =================
export const M_W = 1100, M_H = 1700;
const COAT = '#2e3a52', COAT_S = '#222c40', COAT_D = '#1a2231';
const SKIN = '#e9c69e', SKIN_S = '#d3a877';
const HAIR = '#d9d4c7', CAP = '#1f2b45', CAPBAND = '#8e3b36', BRASS = '#c9a84c';
const PANT = '#3a3f4a', BOOT = '#241d18', SCARF = '#7a4038';

// p: {walk, armL, armR, trem, eyes, wide, look, browSad, browUp, mouth, lantern, lanternAng, photoL, headTilt, stoop}
export function drawMaster(x, p = {}) {
  const walk = p.walk ?? 0, armL = p.armL ?? .12, armR = p.armR ?? .1;
  const trem = p.trem ?? 0, eyes = clamp(p.eyes ?? 1), wide = p.wide ?? 0, look = p.look ?? 0;
  const browSad = p.browSad ?? 0, browUp = p.browUp ?? 0;
  const mouth = p.mouth ?? 'calm', lantern = p.lantern ?? false, lanternAng = p.lanternAng ?? 0;
  const photoL = p.photoL ?? false, headTilt = p.headTilt ?? 0, stoop = p.stoop ?? .5;
  const jit = () => (Math.random() - .5) * trem * 14;

  x.clearRect(0, 0, M_W, M_H);
  x.save(); x.translate(0, 40);
  const cx = 550, hipY = 1150, footY = 1560;

  // ---------- পা (হাঁটার দোল) ----------
  const legSwing = Math.sin(walk * TAU) * .32;
  const leg = (side, ang, lift) => {
    x.save(); x.translate(cx + side * 62, hipY); x.rotate(ang);
    // ট্রাউজার
    x.beginPath();
    x.moveTo(-52, 0); x.quadraticCurveTo(-56, 180, -44, 350 - lift * 60);
    x.lineTo(46, 350 - lift * 60); x.quadraticCurveTo(58, 180, 52, 0); x.closePath();
    sh(x, PANT, LW);
    // ভাঁজ-রেখা
    x.beginPath(); x.moveTo(0, 40); x.lineTo(-4, 300 - lift * 60); x.lineWidth = 3; x.strokeStyle = 'rgba(16,14,20,.5)'; x.stroke();
    // বুট
    x.beginPath();
    x.moveTo(-48, 350 - lift * 60); x.lineTo(-48, 420 - lift * 60);
    x.quadraticCurveTo(-46, 448 - lift * 60, -8, 450 - lift * 60);
    x.lineTo(78, 450 - lift * 60); x.quadraticCurveTo(96, 448 - lift * 60, 92, 424 - lift * 60);
    x.quadraticCurveTo(88, 404 - lift * 60, 52, 398 - lift * 60);
    x.lineTo(50, 350 - lift * 60); x.closePath();
    sh(x, BOOT, LW);
    x.beginPath(); x.moveTo(-44, 398 - lift * 60); x.lineTo(46, 398 - lift * 60); x.lineWidth = 3.4; x.strokeStyle = 'rgba(190,170,140,.4)'; x.stroke();
    x.restore();
  };
  leg(-1, -legSwing * .5, Math.max(0, legSwing));
  leg(1, legSwing * .5, Math.max(0, -legSwing));

  // ---------- লম্বা কোট-দেহ (সামান্য কুঁজো) ----------
  const shY = 780 + stoop * 26, bodyLean = stoop * .06;
  x.save(); x.translate(cx, hipY); x.rotate(bodyLean);
  // কোটের নিচের ঝুল
  x.beginPath();
  x.moveTo(-150, -370); // বাঁ কাঁধের নিচ
  x.quadraticCurveTo(-176, -180, -160, 90);   // বাঁ ঝুল
  x.quadraticCurveTo(-60, 108, 0, 104); x.quadraticCurveTo(70, 108, 164, 88);
  x.quadraticCurveTo(182, -180, 152, -370);
  x.quadraticCurveTo(60, -408, 0, -410); x.quadraticCurveTo(-70, -408, -150, -370);
  x.closePath();
  sh(x, COAT, LW);
  // কোটের মাঝ-ফাঁক + বোতাম-পাটি
  x.beginPath(); x.moveTo(6, -396); x.quadraticCurveTo(10, -150, 8, 96); x.lineWidth = 4; x.strokeStyle = COAT_D; x.stroke();
  rr(x, -26, -396, 34, 490, 10); x.fillStyle = COAT_S; x.fill(); x.lineWidth = 3; x.strokeStyle = 'rgba(14,18,28,.6)'; x.stroke();
  // পেতলের বোতাম
  for (let i = 0; i < 5; i++) {
    x.beginPath(); x.arc(-9, -340 + i * 92, 11, 0, TAU);
    x.fillStyle = BRASS; x.fill(); x.lineWidth = 2.4; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.arc(-12, -343 + i * 92, 3.4, 0, TAU); x.fillStyle = 'rgba(255,240,200,.8)'; x.fill();
  }
  // পকেট-ফ্লাপ ×২ + ঘড়ির চেন
  for (const s of [-1, 1]) { rr(x, s * 96 - 38, -80, 76, 26, 8); sh(x, COAT_S, LW2); }
  x.beginPath(); x.moveTo(-96, -86); x.quadraticCurveTo(-50, -20, -12, -64);
  x.lineWidth = 5; x.strokeStyle = BRASS; x.stroke();
  x.beginPath(); x.arc(-96, -86, 7, 0, TAU); x.fillStyle = BRASS; x.fill(); x.lineWidth = 2; x.strokeStyle = INK; x.stroke();
  // কাঁধ-প্যাড
  for (const s of [-1, 1]) { rr(x, s * 150 - 46, -404, 92, 26, 10); sh(x, COAT_D, LW2); }
  // কোটের ছায়া
  crescent(x, () => { x.beginPath(); x.moveTo(-150, -370); x.quadraticCurveTo(-176, -180, -160, 90); x.quadraticCurveTo(-60, 108, 0, 104); x.quadraticCurveTo(70, 108, 164, 88); x.quadraticCurveTo(182, -180, 152, -370); x.quadraticCurveTo(60, -408, 0, -410); x.quadraticCurveTo(-70, -408, -150, -370); x.closePath(); }, 'rgba(8,10,18,.28)', -26, 10, 500);
  x.restore();

  // ---------- বাহু ----------
  // arm(side, ang): কাঁধ থেকে ঝোলা; ang=0 নিচে, + সামনে-ওঠা
  const arm = (side, ang, hand) => {
    x.save(); x.translate(cx + side * 148, shY - 10); x.rotate(side * .06 + ang * side * -1);
    // হাতা
    x.beginPath();
    x.moveTo(side * -44, -10); x.quadraticCurveTo(side * -58, 150, side * -40, 330);
    x.lineTo(side * 36, 330); x.quadraticCurveTo(side * 52, 150, side * 44, -6);
    x.closePath(); sh(x, COAT, LW);
    // কাফ
    rr(x, Math.min(side * -44, side * 40), 296, 84, 40, 8); sh(x, COAT_D, LW2);
    // হাত
    x.save(); x.translate(side * -2 + jit(), 368 + jit());
    blob(x, 0, 0, 40, 46, .07, 7 + side); sh(x, SKIN, LW2 + 2);
    x.beginPath(); x.moveTo(-18, -8); x.quadraticCurveTo(0, 12, 20, -4); x.lineWidth = 3; x.strokeStyle = 'rgba(120,80,40,.5)'; x.stroke();
    if (hand) hand();
    x.restore();
    x.restore();
  };
  // ডান হাত (দর্শকের বাঁয়ে) — লণ্ঠন
  arm(-1, armR, lantern ? () => {
    x.save(); x.rotate(lanternAng + trem * (Math.random() - .5) * .3); x.scale(1.5, 1.5);
    // হাতল-আংটা
    x.beginPath(); x.moveTo(0, 20); x.lineTo(0, 64); x.lineWidth = 6; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.arc(0, 78, 16, -Math.PI, 0, false); x.lineWidth = 6; x.strokeStyle = '#4a443c'; x.stroke();
    // লণ্ঠনের দেহ
    rr(x, -34, 92, 68, 16, 5); sh(x, '#3e3a36', LW2);
    x.beginPath(); x.moveTo(-28, 108); x.lineTo(-20, 196); x.lineTo(20, 196); x.lineTo(28, 108); x.closePath();
    const g = x.createLinearGradient(0, 108, 0, 196);
    g.addColorStop(0, '#ffefbe'); g.addColorStop(.6, '#ffd98f'); g.addColorStop(1, '#f2b96a');
    x.fillStyle = g; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    // শিখা
    x.beginPath(); x.moveTo(0, 182); x.quadraticCurveTo(9, 158, 0, 138); x.quadraticCurveTo(-9, 158, 0, 182);
    x.fillStyle = '#fff8e0'; x.fill();
    rr(x, -24, 196, 48, 14, 4); sh(x, '#3e3a36', LW2);
    x.restore();
  } : null);
  // বাঁ হাত (দর্শকের ডানে) — ছবি ধরা
  arm(1, armL, photoL ? () => {
    x.save(); x.rotate(-.12 + trem * (Math.random() - .5) * .22);
    rr(x, -52, -6, 104, 78, 4); sh(x, '#efe6cf', LW2);
    rr(x, -42, 3, 84, 58, 2); x.fillStyle = '#b89a6a'; x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(70,50,30,.6)'; x.stroke();
    // ছবিতে ছোট দুই মূর্তির আভাস
    x.fillStyle = 'rgba(58,42,36,.75)';
    x.beginPath(); x.arc(-12, 22, 8, 0, TAU); x.fill(); rr(x, -19, 30, 14, 22, 3); x.fill();
    x.beginPath(); x.arc(10, 30, 6, 0, TAU); x.fill(); rr(x, 5, 36, 11, 16, 2); x.fill();
    x.restore();
  } : null);

  // ---------- মাফলার + ঘাড় ----------
  x.save(); x.translate(cx, shY); x.rotate(headTilt * .5);
  blob(x, 0, -26, 96, 44, .08, 3); sh(x, SCARF, LW2 + 2);
  x.beginPath(); x.moveTo(44, -8); x.quadraticCurveTo(74, 60, 58, 130); x.quadraticCurveTo(30, 126, 26, 60); x.closePath();
  sh(x, SCARF, LW2 + 1);
  x.beginPath(); x.moveTo(34, 40); x.lineTo(56, 44); x.moveTo(32, 70); x.lineTo(54, 76); x.lineWidth = 3; x.strokeStyle = 'rgba(30,14,12,.5)'; x.stroke();
  x.restore();

  // ---------- মাথা ----------
  x.save(); x.translate(cx + headTilt * 26, shY - 10); x.rotate(headTilt);
  const hy = -170; // মাথার কেন্দ্র
  // কান
  for (const s of [-1, 1]) { blob(x, s * 128, hy + 28, 26, 36, .1, 5); sh(x, SKIN, LW2 + 1); }
  // মুখমণ্ডল
  blob(x, 0, hy, 134, 150, .05, 11); sh(x, SKIN, LW);
  crescent(x, () => blob(x, 0, hy, 134, 150, .05, 11), 'rgba(160,110,60,.25)', -20, 14, 290);
  // জুলপি (সাদা চুল কানের পাশে)
  for (const s of [-1, 1]) {
    x.beginPath(); x.moveTo(s * 118, hy - 48);
    x.quadraticCurveTo(s * 148, hy + 6, s * 120, hy + 60);
    x.quadraticCurveTo(s * 102, hy + 30, s * 104, hy - 20); x.closePath();
    sh(x, HAIR, LW2);
  }
  // কপালের বলিরেখা
  x.lineWidth = 3.2; x.strokeStyle = 'rgba(140,90,50,.5)';
  for (let i = 0; i < 2; i++) {
    x.beginPath(); x.moveTo(-54, hy - 96 + i * 20 - browUp * 8);
    x.quadraticCurveTo(0, hy - 108 + i * 20 - browUp * 12, 54, hy - 96 + i * 20 - browUp * 8);
    x.stroke();
  }
  // চোখ
  const eyeY = hy - 20, eyeDX = 56;
  for (const s of [-1, 1]) {
    const ex = s * eyeDX + look * 14;
    // চোখের নিচের থলি
    x.beginPath(); x.moveTo(ex - 26, eyeY + 26); x.quadraticCurveTo(ex, eyeY + 40, ex + 26, eyeY + 26);
    x.lineWidth = 3; x.strokeStyle = 'rgba(140,90,50,.45)'; x.stroke();
    const openness = eyes * (1 + wide * .5);
    if (openness < .12) {
      x.beginPath(); x.moveTo(ex - 24, eyeY + 4); x.quadraticCurveTo(ex, eyeY + 12, ex + 24, eyeY + 4);
      x.lineWidth = 5; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke();
    } else {
      x.beginPath(); x.ellipse(ex, eyeY, 24, 20 * openness, 0, 0, TAU);
      x.fillStyle = '#fdf8ee'; x.fill(); x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
      x.beginPath(); x.arc(ex + look * 9, eyeY + 2, 9.5, 0, TAU); x.fillStyle = '#3c2e22'; x.fill();
      x.beginPath(); x.arc(ex + look * 9 - 3, eyeY - 2, 3, 0, TAU); x.fillStyle = '#fff'; x.fill();
    }
  }
  // চশমা (গোল, পেতলের)
  x.lineWidth = 4.5; x.strokeStyle = '#8d7340';
  for (const s of [-1, 1]) { x.beginPath(); x.arc(s * eyeDX, eyeY + 2, 34, 0, TAU); x.stroke(); }
  x.beginPath(); x.moveTo(-eyeDX + 34, eyeY); x.quadraticCurveTo(0, eyeY - 10, eyeDX - 34, eyeY); x.stroke();
  x.beginPath(); x.moveTo(-eyeDX - 34, eyeY); x.lineTo(-122, eyeY - 8); x.moveTo(eyeDX + 34, eyeY); x.lineTo(122, eyeY - 8); x.stroke();
  // ভুরু (মোটা, সাদা) — browSad: ভিতরের দিক উপরে; browUp: পুরোটা উপরে
  for (const s of [-1, 1]) {
    x.save(); x.translate(s * eyeDX, eyeY - 44 - browUp * 16); x.rotate(s * (browSad * -.35 + .06));
    x.beginPath(); x.moveTo(-32, 6); x.quadraticCurveTo(0, -10 - browUp * 4, 32, 2);
    x.quadraticCurveTo(0, 8, -32, 16); x.closePath(); sh(x, HAIR, 3.4);
    x.restore();
  }
  // নাক
  x.beginPath(); x.moveTo(-8, eyeY + 10); x.quadraticCurveTo(-20, eyeY + 74, 0, eyeY + 84);
  x.quadraticCurveTo(22, eyeY + 76, 10, eyeY + 14);
  x.fillStyle = SKIN_S; x.fill(); x.lineWidth = 4; x.strokeStyle = 'rgba(58,42,36,.8)'; x.stroke();
  // গোঁফ — দুই পাশে ঝোলা, ধূসর-সাদা
  const mY = eyeY + 96;
  for (const s of [-1, 1]) {
    x.beginPath(); x.moveTo(s * 2, mY - 6);
    x.quadraticCurveTo(s * 50, mY - 22, s * 84, mY + 2);
    x.quadraticCurveTo(s * 96, mY + 16, s * 78, mY + 26);
    x.quadraticCurveTo(s * 40, mY + 18, s * 4, mY + 10); x.closePath();
    sh(x, HAIR, LW2);
    x.beginPath(); x.moveTo(s * 16, mY - 4); x.quadraticCurveTo(s * 48, mY - 10, s * 72, mY + 6);
    x.lineWidth = 2.4; x.strokeStyle = 'rgba(110,100,86,.7)'; x.stroke();
  }
  // মুখ (গোঁফের নিচে)
  const moY = mY + 40;
  x.lineWidth = 5; x.strokeStyle = INK; x.lineCap = 'round';
  if (mouth === 'open') { x.beginPath(); x.ellipse(0, moY + 6, 20, 26, 0, 0, TAU); x.fillStyle = '#5a3a30'; x.fill(); x.stroke(); }
  else if (mouth === 'gasp') { x.beginPath(); x.ellipse(0, moY + 4, 14, 18, 0, 0, TAU); x.fillStyle = '#5a3a30'; x.fill(); x.stroke(); }
  else if (mouth === 'sad') { x.beginPath(); x.moveTo(-24, moY + 10); x.quadraticCurveTo(0, moY - 6, 24, moY + 10); x.stroke(); }
  else if (mouth === 'smile') { x.beginPath(); x.moveTo(-26, moY - 2); x.quadraticCurveTo(0, moY + 16, 26, moY - 2); x.stroke(); }
  else if (mouth === 'tremble') {
    x.beginPath(); x.moveTo(-22, moY + 6);
    for (let i = 1; i <= 6; i++) x.lineTo(-22 + i * 7.3, moY + 6 + (i % 2 ? -4 : 4));
    x.stroke();
  } else { x.beginPath(); x.moveTo(-18, moY + 4); x.quadraticCurveTo(0, moY + 8, 18, moY + 2); x.stroke(); }
  // থুতনির ভাঁজ
  x.beginPath(); x.moveTo(-30, moY + 34); x.quadraticCurveTo(0, moY + 44, 30, moY + 34);
  x.lineWidth = 3; x.strokeStyle = 'rgba(140,90,50,.45)'; x.stroke();
  // গালের বলিরেখা
  for (const s of [-1, 1]) {
    x.beginPath(); x.moveTo(s * 86, eyeY + 40); x.quadraticCurveTo(s * 96, eyeY + 80, s * 72, mY + 20);
    x.lineWidth = 3; x.strokeStyle = 'rgba(140,90,50,.4)'; x.stroke();
  }
  // ---------- রেলওয়ে টুপি ----------
  // মাথার পেছনের অংশ
  x.beginPath(); x.moveTo(-138, hy - 62);
  x.quadraticCurveTo(-120, hy - 148, 0, hy - 152);
  x.quadraticCurveTo(120, hy - 148, 138, hy - 62);
  x.quadraticCurveTo(70, hy - 84, 0, hy - 86);
  x.quadraticCurveTo(-70, hy - 84, -138, hy - 62); x.closePath();
  sh(x, CAP, LW);
  // টুপির উঁচু সামনে
  rr(x, -142, hy - 92, 284, 34, 12); sh(x, CAPBAND, LW2 + 1);
  // ব্যাজ
  x.beginPath(); x.arc(0, hy - 75, 15, 0, TAU); x.fillStyle = BRASS; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
  x.beginPath(); x.arc(0, hy - 75, 6, 0, TAU); x.lineWidth = 2.4; x.stroke();
  // ভাইজর
  x.beginPath(); x.moveTo(-124, hy - 58);
  x.quadraticCurveTo(0, hy - 18, 124, hy - 58);
  x.quadraticCurveTo(80, hy - 30, 0, hy - 26);
  x.quadraticCurveTo(-80, hy - 30, -124, hy - 58); x.closePath();
  sh(x, '#11182a', LW2 + 2);
  x.restore();

  x.restore();
}

// পেছন-দৃশ্য (ট্রেনের দিকে তাকালে)
export function drawMasterBack(x, p = {}) {
  const walk = p.walk ?? 0, stoop = p.stoop ?? .5;
  x.clearRect(0, 0, M_W, M_H);
  x.save(); x.translate(0, 40);
  const cx = 550, hipY = 1150;
  const legSwing = Math.sin(walk * TAU) * .32;
  const leg = (side, ang, lift) => {
    x.save(); x.translate(cx + side * 62, hipY); x.rotate(ang);
    x.beginPath(); x.moveTo(-52, 0); x.quadraticCurveTo(-56, 180, -44, 350 - lift * 60);
    x.lineTo(46, 350 - lift * 60); x.quadraticCurveTo(58, 180, 52, 0); x.closePath();
    sh(x, PANT, LW);
    x.beginPath(); x.moveTo(-48, 350 - lift * 60); x.lineTo(-52, 448 - lift * 60); x.lineTo(60, 448 - lift * 60); x.lineTo(52, 350 - lift * 60); x.closePath();
    sh(x, BOOT, LW);
    x.restore();
  };
  leg(-1, -legSwing * .5, Math.max(0, legSwing));
  leg(1, legSwing * .5, Math.max(0, -legSwing));
  x.save(); x.translate(cx, hipY); x.rotate(stoop * .06);
  x.beginPath();
  x.moveTo(-150, -370); x.quadraticCurveTo(-176, -180, -160, 90);
  x.quadraticCurveTo(0, 112, 164, 88); x.quadraticCurveTo(182, -180, 152, -370);
  x.quadraticCurveTo(0, -414, -150, -370); x.closePath();
  sh(x, COAT, LW);
  // পিঠের সেলাই + ভেন্ট
  x.beginPath(); x.moveTo(0, -396); x.lineTo(0, 100); x.lineWidth = 4; x.strokeStyle = COAT_D; x.stroke();
  x.beginPath(); x.moveTo(-70, -380); x.quadraticCurveTo(-80, -150, -74, 80); x.moveTo(70, -380); x.quadraticCurveTo(80, -150, 74, 80);
  x.lineWidth = 3; x.strokeStyle = 'rgba(14,18,28,.5)'; x.stroke();
  // বেল্ট-প্যানেল
  rr(x, -90, -160, 180, 30, 10); sh(x, COAT_D, LW2);
  for (const s of [-1, 1]) { rr(x, s * 150 - 46, -404, 92, 26, 10); sh(x, COAT_D, LW2); }
  x.restore();
  // ঘাড়-মাফলার
  x.save(); x.translate(cx, 770 + stoop * 26);
  blob(x, 0, -20, 92, 40, .08, 3); sh(x, SCARF, LW2 + 2);
  // মাথার পেছন + টুপি
  const hy = -180;
  blob(x, 0, hy + 10, 130, 144, .05, 12); sh(x, SKIN, LW);
  // পেছনের সাদা চুল
  x.beginPath(); x.moveTo(-120, hy + 30); x.quadraticCurveTo(0, hy + 110, 120, hy + 30);
  x.quadraticCurveTo(60, hy + 70, 0, hy + 74); x.quadraticCurveTo(-60, hy + 70, -120, hy + 30); x.closePath();
  sh(x, HAIR, LW2);
  x.beginPath(); x.moveTo(-138, hy - 60); x.quadraticCurveTo(-120, hy - 150, 0, hy - 154);
  x.quadraticCurveTo(120, hy - 150, 138, hy - 60); x.quadraticCurveTo(0, hy - 30, -138, hy - 60); x.closePath();
  sh(x, CAP, LW);
  rr(x, -140, hy - 66, 280, 30, 12); sh(x, CAP, LW2 + 1);
  x.restore();
  x.restore();
}

// ================= ছোট্ট মেয়ে =================
export const G_W = 760, G_H = 1050;
const G_SKIN = '#f3d4ac', G_HAIR = '#2c2420', FROCK = '#c4555c', FROCK_S = '#9e3f48', G_TRIM = '#f0e3c8';

// p: {walk, armL, armR, eyes, look, mouth('calm','smile','speak','sad'), blush, float, photoR}
export function drawGirl(x, p = {}) {
  const walk = p.walk ?? 0, armL = p.armL ?? .1, armR = p.armR ?? .1;
  const eyes = clamp(p.eyes ?? 1), look = p.look ?? 0, mouth = p.mouth ?? 'calm';
  const blush = p.blush ?? .5, photoR = p.photoR ?? false;
  x.clearRect(0, 0, G_W, G_H);
  x.save(); x.translate(0, 30);
  const cx = 380, hipY = 760;

  // পা
  const legSwing = Math.sin(walk * TAU) * .3;
  const leg = (side, ang, lift) => {
    x.save(); x.translate(cx + side * 40, hipY); x.rotate(ang);
    rr(x, -22, 0, 44, 150 - lift * 36, 18); sh(x, G_SKIN, LW2 + 2);
    // জুতো
    rr(x, -26, 140 - lift * 36, 60, 34, 10); sh(x, '#5a3028', LW2 + 1);
    x.beginPath(); x.arc(-6, 150 - lift * 36, 4, 0, TAU); x.fillStyle = G_TRIM; x.fill();
    x.restore();
  };
  leg(-1, -legSwing * .5, Math.max(0, legSwing));
  leg(1, legSwing * .5, Math.max(0, -legSwing));

  // ফ্রক
  x.save(); x.translate(cx, hipY);
  x.beginPath();
  x.moveTo(-96, -210); x.quadraticCurveTo(-150, -40, -132, 56);
  x.quadraticCurveTo(0, 86, 132, 56); x.quadraticCurveTo(150, -40, 96, -210);
  x.quadraticCurveTo(0, -240, -96, -210); x.closePath();
  sh(x, FROCK, LW);
  // ফ্রকের কুঁচি
  for (let i = -3; i <= 3; i++) {
    x.beginPath(); x.moveTo(i * 34, -190); x.quadraticCurveTo(i * 42, -60, i * 38, 62);
    x.lineWidth = 3; x.strokeStyle = 'rgba(90,24,32,.4)'; x.stroke();
  }
  // নিচের পাড়
  x.beginPath(); x.moveTo(-132, 56); x.quadraticCurveTo(0, 86, 132, 56);
  x.lineWidth = 9; x.strokeStyle = G_TRIM; x.stroke();
  // কলার
  x.beginPath(); x.moveTo(-44, -224); x.quadraticCurveTo(0, -196, 44, -224); x.quadraticCurveTo(0, -186, -44, -224); x.closePath();
  sh(x, G_TRIM, LW2);
  crescent(x, () => { x.beginPath(); x.moveTo(-96, -210); x.quadraticCurveTo(-150, -40, -132, 56); x.quadraticCurveTo(0, 86, 132, 56); x.quadraticCurveTo(150, -40, 96, -210); x.quadraticCurveTo(0, -240, -96, -210); x.closePath(); }, 'rgba(60,10,16,.25)', -16, 10, 300);
  x.restore();

  // বাহু
  const arm = (side, ang, hand) => {
    x.save(); x.translate(cx + side * 88, hipY - 215); x.rotate(ang * side * -1 + side * .1);
    rr(x, side * -20 - 8, -6, 42, 190, 20); sh(x, FROCK_S, LW2 + 2); // ছোট হাতা
    rr(x, side * -14 - 6, 120, 32, 110, 15); sh(x, G_SKIN, LW2 + 2);
    x.save(); x.translate(side * 2, 240);
    blob(x, 0, 0, 24, 27, .08, 6 + side); sh(x, G_SKIN, LW2 + 1);
    if (hand) hand();
    x.restore(); x.restore();
  };
  arm(-1, armR, null);
  arm(1, armL, photoR ? () => {
    x.save(); x.rotate(-.1);
    rr(x, -44, -4, 88, 66, 4); sh(x, '#efe6cf', LW2);
    rr(x, -36, 4, 72, 48, 2); x.fillStyle = '#b89a6a'; x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(70,50,30,.6)'; x.stroke();
    x.fillStyle = 'rgba(58,42,36,.75)';
    x.beginPath(); x.arc(-10, 18, 7, 0, TAU); x.fill(); rr(x, -16, 25, 12, 18, 2); x.fill();
    x.beginPath(); x.arc(9, 25, 5, 0, TAU); x.fill(); rr(x, 5, 30, 9, 13, 2); x.fill();
    x.restore();
  } : null);

  // মাথা
  x.save(); x.translate(cx, hipY - 230);
  const hy = -120;
  // বেণী ×২ (পেছন থেকে উঁকি)
  for (const s of [-1, 1]) {
    x.save(); x.translate(s * 118, hy + 60); x.rotate(s * .2);
    for (let i = 0; i < 3; i++) {
      blob(x, 0, i * 44, 26 - i * 4, 26 - i * 3, .1, 9 + i);
      x.fillStyle = G_HAIR; x.fill(); x.lineWidth = 3.4; x.strokeStyle = INK; x.stroke();
    }
    // ফিতে
    x.beginPath(); x.arc(0, -22, 10, 0, TAU); x.fillStyle = '#e8b44c'; x.fill(); x.lineWidth = 2.4; x.strokeStyle = INK; x.stroke();
    x.restore();
  }
  // মুখ
  blob(x, 0, hy, 118, 126, .04, 14); sh(x, G_SKIN, LW);
  // চুলের ফ্রিঞ্জ
  x.beginPath(); x.moveTo(-118, hy - 10);
  x.quadraticCurveTo(-124, hy - 120, 0, hy - 128);
  x.quadraticCurveTo(124, hy - 120, 118, hy - 10);
  x.quadraticCurveTo(84, hy - 64, 48, hy - 74);
  x.quadraticCurveTo(20, hy - 50, -8, hy - 76);
  x.quadraticCurveTo(-60, hy - 88, -82, hy - 54);
  x.quadraticCurveTo(-100, hy - 30, -118, hy - 10); x.closePath();
  sh(x, G_HAIR, LW);
  // চোখ — বড়, শান্ত
  const eyeY = hy + 16;
  for (const s of [-1, 1]) {
    const ex = s * 48 + look * 12;
    if (eyes < .12) {
      x.beginPath(); x.moveTo(ex - 20, eyeY + 2); x.quadraticCurveTo(ex, eyeY + 12, ex + 20, eyeY + 2);
      x.lineWidth = 5; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke();
    } else {
      x.beginPath(); x.ellipse(ex, eyeY, 21, 26 * eyes, 0, 0, TAU);
      x.fillStyle = '#fff'; x.fill(); x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
      x.beginPath(); x.arc(ex + look * 7, eyeY + 4, 12, 0, TAU); x.fillStyle = '#271c14'; x.fill();
      x.beginPath(); x.arc(ex + look * 7 - 4, eyeY - 2, 4, 0, TAU); x.fillStyle = '#fff'; x.fill();
      x.beginPath(); x.arc(ex + look * 7 + 3, eyeY + 9, 2, 0, TAU); x.fillStyle = 'rgba(255,255,255,.7)'; x.fill();
    }
    // পাপড়ি
    x.beginPath(); x.moveTo(ex - 20, eyeY - 22 * eyes); x.quadraticCurveTo(ex, eyeY - 30 * eyes, ex + 20, eyeY - 22 * eyes);
    x.lineWidth = 4.5; x.strokeStyle = INK; x.stroke();
  }
  // ভুরু
  for (const s of [-1, 1]) {
    x.beginPath(); x.moveTo(s * 30, eyeY - 44); x.quadraticCurveTo(s * 52, eyeY - 52, s * 68, eyeY - 42);
    x.lineWidth = 4; x.strokeStyle = 'rgba(30,22,16,.85)'; x.stroke();
  }
  // নাক-ফোঁটা
  x.beginPath(); x.arc(0, eyeY + 36, 4.5, 0, TAU); x.fillStyle = SKIN_S; x.fill();
  // গাল
  for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 72, eyeY + 42, 16, 0, TAU); x.fillStyle = `rgba(236,130,120,${.25 + blush * .3})`; x.fill(); }
  // মুখ
  const moY = eyeY + 62;
  x.lineWidth = 4.5; x.strokeStyle = INK; x.lineCap = 'round';
  if (mouth === 'smile') { x.beginPath(); x.moveTo(-20, moY - 2); x.quadraticCurveTo(0, moY + 14, 20, moY - 2); x.stroke(); }
  else if (mouth === 'speak') { x.beginPath(); x.ellipse(0, moY + 2, 11, 14, 0, 0, TAU); x.fillStyle = '#7a4038'; x.fill(); x.stroke(); }
  else if (mouth === 'sad') { x.beginPath(); x.moveTo(-16, moY + 8); x.quadraticCurveTo(0, moY - 4, 16, moY + 8); x.stroke(); }
  else { x.beginPath(); x.moveTo(-12, moY + 2); x.quadraticCurveTo(0, moY + 6, 12, moY + 2); x.stroke(); }
  x.restore();
  x.restore();
}
