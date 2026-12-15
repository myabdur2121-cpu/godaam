// ওভারলে-কার্ড: টাইটেল, সেপিয়া ছবি-ইনসার্ট, সংলাপ-স্ট্রিপ, এন্ড-কার্ড
import { mulberry, TAU } from './lib.js';
import { cv, paperFill, sh, INK, rr, GRAIN } from './paper.js';

// ---------- টাইটেল-কার্ড (স্বচ্ছ পটে কাগজ-ফিতা) ----------
export function titleCard() {
  const c = cv(1920, 1080), x = c.getContext('2d');
  const w = 1920, h = 1080;
  x.save(); x.translate(w / 2, h * .30); x.rotate(-.012);
  // ছেঁড়া কাগজ-ফিতা
  const R = mulberry(9), bw = 700, bh = 170;
  x.beginPath(); x.moveTo(-bw / 2, -bh / 2 + R() * 8);
  for (let i = 1; i <= 14; i++) x.lineTo(-bw / 2 + bw * i / 14, -bh / 2 + (R() - .5) * 12);
  for (let i = 0; i <= 14; i++) x.lineTo(bw / 2 - bw * i / 14, bh / 2 + (R() - .5) * 12);
  x.closePath();
  x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 26; x.shadowOffsetY = 10;
  x.fillStyle = '#efe7d4'; x.fill(); x.shadowColor = 'transparent';
  x.save(); x.clip(); x.globalAlpha = .9; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(-bw / 2, -bh / 2, bw, bh); x.restore();
  x.lineWidth = 4; x.strokeStyle = 'rgba(58,42,36,.75)'; x.stroke();
  x.fillStyle = '#3a2a24'; x.font = '700 92px "Noto Sans Bengali"';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('শেষ ট্রেন', 0, -8);
  x.font = '700 30px "Noto Sans Bengali"'; x.fillStyle = 'rgba(58,42,36,.75)';
  x.fillText('The Last Train — একটি কাগজের গল্প', 0, 56);
  x.restore();
  return c;
}

// ---------- সংলাপ-স্ট্রিপ ----------
export function subCard(text) {
  const c = cv(1920, 1080), x = c.getContext('2d');
  const w = 1920, h = 1080, R = mulberry(31);
  x.save(); x.translate(w / 2, h * .88); x.rotate(.006);
  x.font = '700 54px "Noto Sans Bengali"';
  const tw = x.measureText(text).width + 120, bh = 104;
  x.beginPath(); x.moveTo(-tw / 2, -bh / 2 + R() * 6);
  for (let i = 1; i <= 10; i++) x.lineTo(-tw / 2 + tw * i / 10, -bh / 2 + (R() - .5) * 9);
  for (let i = 0; i <= 10; i++) x.lineTo(tw / 2 - tw * i / 10, bh / 2 + (R() - .5) * 9);
  x.closePath();
  x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 18; x.shadowOffsetY = 7;
  x.fillStyle = '#efe7d4'; x.fill(); x.shadowColor = 'transparent';
  x.lineWidth = 3.4; x.strokeStyle = 'rgba(58,42,36,.7)'; x.stroke();
  x.fillStyle = '#3a2a24'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 0, 2);
  x.restore();
  return c;
}

// ---------- সেপিয়া ছবি-ইনসার্ট: তরুণ স্টেশনমাস্টার, কোলে ছোট্ট মেয়ে ----------
export function photoInsert() {
  const c = cv(1920, 1080), x = c.getContext('2d');
  const w = 1920, h = 1080;
  // চারপাশ অন্ধকার
  x.fillStyle = 'rgba(6,6,10,.96)'; x.fillRect(0, 0, w, h);
  x.save(); x.translate(w / 2, h / 2); x.rotate(-.02);
  const pw = 760, ph = 900;
  // সাদা পাড়
  x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 40; x.shadowOffsetY = 14;
  rr(x, -pw / 2, -ph / 2, pw, ph, 6); x.fillStyle = '#efe6cf'; x.fill();
  x.shadowColor = 'transparent';
  // ভাঁজ-দাগ
  x.beginPath(); x.moveTo(-pw / 2 + 40, -ph / 2); x.quadraticCurveTo(0, 30, pw / 2 - 90, ph / 2);
  x.lineWidth = 3; x.strokeStyle = 'rgba(90,70,50,.35)'; x.stroke();
  // ছবির ভেতর (সেপিয়া)
  const ix = -pw / 2 + 54, iy = -ph / 2 + 54, iw = pw - 108, ih = ph - 170;
  x.save(); x.beginPath(); x.rect(ix, iy, iw, ih); x.clip();
  paperFill(x, 0, 0, '#0000', 1, 0); // no-op রাখি, নিচে নিজস্ব ফিল
  const g = x.createLinearGradient(0, iy, 0, iy + ih);
  g.addColorStop(0, '#cdb286'); g.addColorStop(1, '#ab8a5e');
  x.fillStyle = g; x.fillRect(ix, iy, iw, ih);
  const S1 = '#6d543a', S2 = '#4e3a28', S3 = '#8a6c4a'; // সেপিয়া টোন
  // পেছনে স্টেশন-ঘরের আভাস
  x.fillStyle = 'rgba(140,110,78,.6)';
  x.fillRect(ix + 30, iy + 110, iw - 60, 220);
  x.beginPath(); x.moveTo(ix + 10, iy + 120); x.lineTo(ix + iw / 2, iy + 40); x.lineTo(ix + iw - 10, iy + 120); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(78,58,40,.7)'; x.lineWidth = 5; x.stroke();
  x.strokeRect(ix + 30, iy + 110, iw - 60, 220);
  // সাইনবোর্ড
  x.fillStyle = 'rgba(78,58,40,.85)'; rr(x, ix + iw / 2 - 110, iy + 70, 220, 54, 6); x.fill();
  x.fillStyle = '#d9c29c'; x.font = '700 34px "Noto Sans Bengali"'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('নির্জনপুর', ix + iw / 2, iy + 99);
  // --- তরুণ মাস্টার ---
  const mx = ix + iw * .42, fy = iy + ih - 40;
  x.lineWidth = 7; x.strokeStyle = S2;
  // পা
  x.fillStyle = S1; rr(x, mx - 58, fy - 310, 46, 290, 16); x.fill(); x.stroke(); rr(x, mx + 8, fy - 310, 46, 290, 16); x.fill(); x.stroke();
  // কোট
  x.beginPath(); x.moveTo(mx - 92, fy - 560);
  x.quadraticCurveTo(-0 + mx - 108, fy - 380, mx - 96, fy - 280);
  x.quadraticCurveTo(mx, fy - 258, mx + 96, fy - 280);
  x.quadraticCurveTo(mx + 108, fy - 380, mx + 92, fy - 560);
  x.quadraticCurveTo(mx, fy - 600, mx - 92, fy - 560); x.closePath();
  x.fillStyle = S1; x.fill(); x.stroke();
  for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(mx - 6, fy - 520 + i * 64, 8, 0, TAU); x.fillStyle = '#d9c29c'; x.fill(); }
  // মুখ (তরুণ — কালো গোঁফ, চশমা নেই)
  x.beginPath(); x.arc(mx, fy - 650, 74, 0, TAU); x.fillStyle = '#d9bd92'; x.fill(); x.stroke();
  x.fillStyle = S2;
  x.beginPath(); x.ellipse(mx - 26, fy - 660, 7, 10, 0, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(mx + 26, fy - 660, 7, 10, 0, 0, TAU); x.fill();
  // কালো গোঁফ
  x.beginPath(); x.ellipse(mx, fy - 618, 34, 12, 0, 0, TAU); x.fillStyle = '#3c2c1c'; x.fill();
  x.beginPath(); x.moveTo(mx - 20, fy - 600); x.quadraticCurveTo(mx, fy - 588, mx + 20, fy - 600); x.lineWidth = 5; x.stroke();
  // টুপি
  x.beginPath(); x.moveTo(mx - 80, fy - 700); x.quadraticCurveTo(mx, fy - 760, mx + 80, fy - 700);
  x.quadraticCurveTo(mx, fy - 676, mx - 80, fy - 700); x.closePath(); x.fillStyle = S2; x.fill();
  rr(x, mx - 84, fy - 706, 168, 22, 8); x.fill();
  x.beginPath(); x.arc(mx, fy - 694, 9, 0, TAU); x.fillStyle = '#d9c29c'; x.fill();
  // --- কোলে ছোট্ট মেয়ে ---
  const gx = mx + 118, gy = fy - 420;
  // মাস্টারের ধরা-বাহু
  x.beginPath(); x.moveTo(mx + 60, fy - 540); x.quadraticCurveTo(gx - 10, gy - 60, gx + 30, gy - 10);
  x.lineWidth = 34; x.strokeStyle = S1; x.lineCap = 'round'; x.stroke();
  x.lineWidth = 7; x.strokeStyle = S2;
  // মেয়ের ফ্রক
  x.beginPath(); x.moveTo(gx - 44, gy - 90);
  x.quadraticCurveTo(gx - 64, gy + 10, gx - 50, gy + 60);
  x.quadraticCurveTo(gx, gy + 76, gx + 50, gy + 60);
  x.quadraticCurveTo(gx + 64, gy + 10, gx + 44, gy - 90);
  x.quadraticCurveTo(gx, gy - 110, gx - 44, gy - 90); x.closePath();
  x.fillStyle = S3; x.fill(); x.stroke();
  // পা ঝোলা
  rr(x, gx - 30, gy + 58, 22, 70, 10); x.fillStyle = '#d9bd92'; x.fill(); x.stroke();
  rr(x, gx + 8, gy + 58, 22, 70, 10); x.fill(); x.stroke();
  // মাথা + বেণী
  x.beginPath(); x.arc(gx, gy - 150, 52, 0, TAU); x.fillStyle = '#d9bd92'; x.fill(); x.stroke();
  x.beginPath(); x.moveTo(gx - 52, gy - 160); x.quadraticCurveTo(gx, gy - 215, gx + 52, gy - 160);
  x.quadraticCurveTo(gx, gy - 185, gx - 52, gy - 160); x.closePath(); x.fillStyle = '#3c2c1c'; x.fill();
  for (const s of [-1, 1]) {
    x.beginPath(); x.arc(gx + s * 56, gy - 118, 16, 0, TAU); x.fillStyle = '#3c2c1c'; x.fill();
    x.beginPath(); x.arc(gx + s * 58, gy - 88, 13, 0, TAU); x.fill();
  }
  x.fillStyle = S2;
  x.beginPath(); x.ellipse(gx - 18, gy - 155, 5, 7, 0, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(gx + 18, gy - 155, 5, 7, 0, 0, TAU); x.fill();
  x.beginPath(); x.moveTo(gx - 12, gy - 128); x.quadraticCurveTo(gx, gy - 118, gx + 12, gy - 128); x.lineWidth = 4.5; x.strokeStyle = S2; x.stroke();
  // বয়সের দাগ
  const R = mulberry(7);
  for (let i = 0; i < 26; i++) {
    x.beginPath(); x.arc(ix + R() * iw, iy + R() * ih, 1.5 + R() * 3, 0, TAU);
    x.fillStyle = `rgba(120,90,60,${.12 + R() * .2})`; x.fill();
  }
  for (let i = 0; i < 5; i++) {
    x.beginPath(); x.moveTo(ix + R() * iw, iy + R() * ih);
    x.lineTo(ix + R() * iw, iy + R() * ih);
    x.lineWidth = 1.4; x.strokeStyle = 'rgba(240,230,210,.3)'; x.stroke();
  }
  // ভিনিয়েট
  const vg = x.createRadialGradient(ix + iw / 2, iy + ih / 2, ih * .3, ix + iw / 2, iy + ih / 2, ih * .75);
  vg.addColorStop(0, 'rgba(60,40,20,0)'); vg.addColorStop(1, 'rgba(60,40,20,.45)');
  x.fillStyle = vg; x.fillRect(ix, iy, iw, ih);
  x.restore();
  // ছবির নিচে হাতে-লেখা
  x.fillStyle = 'rgba(90,70,50,.85)'; x.font = '700 40px "Noto Sans Bengali"';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('নির্জনপুর, ২০ বছর আগে', 0, ph / 2 - 58);
  x.restore();
  return c;
}

// ---------- এন্ড-কার্ড ----------
export function endCard() {
  const c = cv(1920, 1080), x = c.getContext('2d');
  x.fillStyle = '#07070c'; x.fillRect(0, 0, 1920, 1080);
  x.save(); x.translate(960, 500); x.rotate(-.008);
  const R = mulberry(17), bw = 1150, bh = 300;
  x.beginPath(); x.moveTo(-bw / 2, -bh / 2);
  for (let i = 1; i <= 16; i++) x.lineTo(-bw / 2 + bw * i / 16, -bh / 2 + (R() - .5) * 10);
  for (let i = 0; i <= 16; i++) x.lineTo(bw / 2 - bw * i / 16, bh / 2 + (R() - .5) * 10);
  x.closePath();
  x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = 30; x.shadowOffsetY = 12;
  x.fillStyle = '#e8dfc8'; x.fill(); x.shadowColor = 'transparent';
  x.lineWidth = 4; x.strokeStyle = 'rgba(58,42,36,.7)'; x.stroke();
  x.fillStyle = '#3a2a24'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '700 50px "Noto Sans Bengali"';
  x.fillText('কখনো কখনো কিছু অপেক্ষার শেষ হয়,', 0, -46);
  x.fillText('কিন্তু তার গল্প থেকে যায়।', 0, 34);
  x.restore();
  x.fillStyle = 'rgba(220,210,190,.55)'; x.font = '700 30px "Noto Sans Bengali"'; x.textAlign = 'center';
  x.fillText('শেষ ট্রেন · কাগজে বানানো', 960, 930);
  return c;
}
