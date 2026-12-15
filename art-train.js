// শেষ ট্রেন — বাষ্প-ইঞ্জিন, টেন্ডার, বগি, চাকা, রড, ধোঁয়া। মুখ বাঁ দিকে (ডান→বাঁ চলে)।
import { mulberry, TAU, clamp, lerp } from './lib.js';
import { cv, sh, blob, crescent, INK, rr } from './paper.js';
import { cut } from './art-station.js';

const LW = 10, LW2 = 5.5;
const BODY = '#24413a', BODY_S = '#1a312c', BOX = '#171b1e', BRASSL = '#c9a84c';
const CAB = '#2c4a42', ROOFC = '#14181a', RED = '#8e3b36';
const CARR = '#4a2e30', CARR_S = '#3a2326', CARRBAND = '#7a5a3a', GLOW = '#ffd98f';

// ---------- ইঞ্জিন-দেহ (চাকা বাদে) — উচ্চতা hm, মুখ বাঁয়ে ----------
export function locoBody(hm = .062) {
  const wm = hm * 2.55;
  return cut(wm, hm, (x, w, h) => {
    const railY = h * .96;                 // চাকার-উপরের ফ্রেম-রেখা
    const boilY = h * .36, boilH = h * .34; // বয়লারের উপর-নিচ
    // ফ্রেম + রানিং বোর্ড
    rr(x, w * .02, railY - 26, w * .95, 20, 4); sh(x, BOX, LW2 + 2);
    // কাউক্যাচার (বাঁয়ে)
    x.beginPath(); x.moveTo(w * .055, railY - 10);
    x.lineTo(-w * .012, h); x.lineTo(w * .1, h); x.lineTo(w * .13, railY - 8); x.closePath();
    sh(x, RED, LW2 + 1);
    for (let i = 1; i < 4; i++) {
      x.beginPath(); x.moveTo(w * (.055 - .067 * i / 4) + 8, railY - 10 + (h - railY + 10) * i / 4);
      x.lineTo(w * .1 + (w * .03) * (1 - i / 4), railY - 8 + (h - railY + 8) * i / 4);
      x.lineWidth = 3.4; x.strokeStyle = 'rgba(30,10,8,.6)'; x.stroke();
    }
    // স্মোকবক্স (কালো, সামনের গোল মুখ)
    rr(x, w * .03, boilY, w * .17, boilH, 14); sh(x, BOX, LW);
    x.beginPath(); x.arc(w * .115, boilY + boilH / 2, boilH * .34, 0, TAU);
    x.lineWidth = LW2; x.strokeStyle = 'rgba(200,190,170,.35)'; x.stroke();
    // হেডলাইট-বাতি
    rr(x, w * .022, boilY - 34, 52, 40, 8); sh(x, '#3e3a36', LW2);
    x.beginPath(); x.arc(w * .022 + 26, boilY - 14, 13, 0, TAU);
    x.fillStyle = '#fff2c8'; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    // বয়লার
    rr(x, w * .17, boilY, w * .46, boilH, 16); sh(x, BODY, LW);
    // পেতলের ব্যান্ড ×৩
    for (const px of [.27, .4, .53]) {
      rr(x, w * px, boilY - 2, 12, boilH + 4, 4); x.fillStyle = BRASSL; x.fill();
      x.lineWidth = 2.6; x.strokeStyle = INK; x.stroke();
    }
    crescent(x, () => rr(x, w * .17, boilY, w * .46, boilH, 16), 'rgba(0,0,0,.3)', 0, -boilH * .42, boilH);
    // চিমনি (লিপ-সহ)
    x.beginPath(); x.moveTo(w * .128, boilY); x.lineTo(w * .134, h * .06); x.lineTo(w * .196, h * .06); x.lineTo(w * .202, boilY); x.closePath();
    sh(x, BOX, LW2 + 2);
    rr(x, w * .122, h * .02, w * .086, h * .06, 8); sh(x, BOX, LW2 + 2);
    // বাষ্প-গম্বুজ + সেফটি-ভালভ
    x.beginPath(); x.arc(w * .36, boilY + 4, boilH * .42, Math.PI, 0); x.closePath(); sh(x, BRASSL, LW2 + 1);
    rr(x, w * .475, boilY - h * .09, 22, h * .09, 6); sh(x, BRASSL, LW2);
    // ক্যাব
    rr(x, w * .63, h * .13, w * .27, railY - 26 - h * .13, 10); sh(x, CAB, LW);
    // ক্যাব-ছাদ
    rr(x, w * .605, h * .09, w * .33, h * .07, 10); sh(x, ROOFC, LW2 + 2);
    // ক্যাব-জানালা (উষ্ণ আলো) + ফ্রেম
    rr(x, w * .665, h * .2, w * .09, h * .17, 8);
    const g = x.createLinearGradient(0, h * .2, 0, h * .37);
    g.addColorStop(0, '#ffe9b0'); g.addColorStop(1, '#f2b96a'); x.fillStyle = g; x.fill();
    x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    rr(x, w * .775, h * .2, w * .07, h * .17, 8); x.fillStyle = g; x.fill(); x.stroke();
    // ক্যাবে চালকের ছায়া নেই — ভুতুড়ে ট্রেন: ফাঁকা উজ্জ্বল জানালা
    // ক্যাবের গায়ে নম্বর-প্লেট
    rr(x, w * .675, h * .42, w * .16, h * .1, 6); sh(x, BOX, LW2);
    x.fillStyle = BRASSL; x.font = `700 ${Math.round(h * .075)}px "Noto Sans Bengali"`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('১২', w * .755, h * .475);
    // বয়লার-নিচের সিলিন্ডার
    rr(x, w * .13, railY - 62, w * .1, 40, 8); sh(x, BOX, LW2 + 1);
    // বাফার (ডানে, টেন্ডারের সাথে জোড়া)
    rr(x, w * .9, railY - 50, w * .05, 26, 6); sh(x, BOX, LW2);
  }, { ax: .5, ay: 1 });
}

// ---------- টেন্ডার (কয়লা-গাড়ি) ----------
export function tender(hm = .045) {
  const wm = hm * 1.7;
  return cut(wm, hm, (x, w, h) => {
    rr(x, w * .03, h * .3, w * .94, h * .62, 10); sh(x, BODY, LW);
    rr(x, w * .03, h * .86, w * .94, 14, 4); sh(x, BOX, LW2 + 1);
    // কয়লার স্তূপ
    x.beginPath(); x.moveTo(w * .08, h * .3);
    const R = mulberry(19);
    for (let i = 0; i <= 8; i++) x.lineTo(w * (.08 + .84 * i / 8), h * (.3 - .14 * Math.sin(i / 8 * Math.PI)) - R() * h * .05);
    x.lineTo(w * .92, h * .3); x.closePath(); sh(x, '#15171a', LW2 + 1);
    for (let i = 0; i < 12; i++) {
      x.beginPath(); x.arc(w * (.12 + R() * .76), h * (.18 + R() * .1), 3 + R() * 4, 0, TAU);
      x.fillStyle = 'rgba(200,200,210,.25)'; x.fill();
    }
    // পাশের পাত-রেখা
    for (const px of [.3, .55, .8]) { x.beginPath(); x.moveTo(w * px, h * .32); x.lineTo(w * px, h * .9); x.lineWidth = 3; x.strokeStyle = 'rgba(10,20,16,.5)'; x.stroke(); }
    crescent(x, () => rr(x, w * .03, h * .3, w * .94, h * .62, 10), 'rgba(0,0,0,.26)', -10, 10, h * .6);
  }, { ax: .5, ay: 1 });
}

// ---------- যাত্রী-বগি: ৪ জানালা, girlWin-এ মেয়ের ছায়ামূর্তি, doorGap=true হলে দরজার জায়গা ফাঁকা ----------
export function carriage(hm = .056, o = {}) {
  const wm = hm * 2.5, girlWin = o.girlWin ?? -1, lit = o.lit ?? false;
  return cut(wm, hm, (x, w, h) => {
    const topY = h * .14, botY = h * .9;
    // দেহ
    rr(x, w * .02, topY, w * .96, botY - topY, 12); sh(x, CARR, LW);
    // ছাদ
    rr(x, w * .005, h * .07, w * .99, h * .09, 10); sh(x, ROOFC, LW2 + 2);
    // নিচের ব্যান্ড
    rr(x, w * .02, h * .78, w * .96, h * .055, 4); x.fillStyle = CARRBAND; x.fill(); x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    // জানালা ×৪ (মাঝে দরজার জায়গা)
    const winXs = [.1, .26, .62, .78];
    winXs.forEach((px, i) => {
      const wx = w * px, ww = w * .11, wy = h * .3, wh = h * .3;
      rr(x, wx - 7, wy - 7, ww + 14, wh + 14, 8); sh(x, CARR_S, LW2);
      rr(x, wx, wy, ww, wh, 6);
      if (lit) {
        const g = x.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, '#ffe9b0'); g.addColorStop(1, '#f0b668'); x.fillStyle = g;
      } else x.fillStyle = '#1a2026';
      x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
      if (i === girlWin) {
        // জানালার পাশে বসা ছোট্ট মেয়ের ছায়া
        x.save(); x.beginPath(); rr(x, wx, wy, ww, wh, 6); x.clip();
        x.fillStyle = 'rgba(44,30,26,.92)';
        x.beginPath(); x.arc(wx + ww * .45, wy + wh * .52, ww * .2, 0, TAU); x.fill(); // মাথা
        for (const s of [-1, 1]) { x.beginPath(); x.arc(wx + ww * .45 + s * ww * .2, wy + wh * .62, ww * .09, 0, TAU); x.fill(); } // বেণী
        rr(x, wx + ww * .2, wy + wh * .68, ww * .5, wh * .4, 6); x.fill(); // কাঁধ
        x.restore();
      }
      // জানালার নিচে প্যানেল-রেখা
      x.beginPath(); x.moveTo(wx - 4, h * .68); x.lineTo(wx + ww + 4, h * .68); x.lineWidth = 2.6; x.strokeStyle = 'rgba(20,10,10,.45)'; x.stroke();
    });
    // দরজার ফ্রেম (মাঝে) — পাল্লা আলাদা প্রপ
    const dx0 = w * .42, dw = w * .16;
    rr(x, dx0 - 8, h * .24, dw + 16, botY - h * .24, 8); sh(x, CARR_S, LW2 + 1);
    if (o.doorGap) {
      // খোলা অবস্থায় ভেতরের উষ্ণ আভা
      rr(x, dx0, h * .27, dw, botY - h * .27 - 6, 6);
      const g = x.createLinearGradient(0, h * .27, 0, botY);
      g.addColorStop(0, '#ffe9b0'); g.addColorStop(1, '#e8a85a'); x.fillStyle = g; x.fill();
      x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    }
    // ধার-ছায়া
    crescent(x, () => rr(x, w * .02, topY, w * .96, botY - topY, 12), 'rgba(0,0,0,.28)', -12, 12, botY - topY);
    // নিচের ফ্রেম
    rr(x, w * .06, botY - 4, w * .88, 18, 4); sh(x, BOX, LW2 + 1);
  }, { ax: .5, ay: 1 });
}

// ---------- বগির স্লাইড-দরজা (আলাদা, খোলা-বন্ধ অ্যানিমেট হয়) ----------
export function carriageDoor(hm = .036) {
  const wm = hm * .62;
  return cut(wm, hm, (x, w, h) => {
    rr(x, 4, 4, w - 8, h - 8, 8); sh(x, CARR, LW2 + 2);
    rr(x, w * .18, h * .1, w * .64, h * .32, 6); x.fillStyle = '#1a2026'; x.fill();
    x.lineWidth = 3.4; x.strokeStyle = INK; x.stroke();
    rr(x, w * .18, h * .52, w * .64, h * .34, 6);
    x.lineWidth = 3; x.strokeStyle = 'rgba(20,10,10,.6)'; x.stroke();
    x.beginPath(); x.arc(w * .82, h * .48, 5, 0, TAU); x.fillStyle = BRASSL; x.fill(); x.lineWidth = 2; x.strokeStyle = INK; x.stroke();
  }, { ax: .5, ay: 1, border: 8 });
}

// ---------- চাকা: স্পোক-সহ (ঘোরে), ax/ay কেন্দ্রে ----------
export function wheel(rm = .015, spokes = 8, crank = true) {
  return cut(rm * 2, rm * 2, (x, w, h) => {
    const cx = w / 2, cy = h / 2, r = w * .46;
    x.beginPath(); x.arc(cx, cy, r, 0, TAU); sh(x, BOX, LW2 + 2);
    x.beginPath(); x.arc(cx, cy, r * .82, 0, TAU); x.lineWidth = 4; x.strokeStyle = 'rgba(200,190,170,.3)'; x.stroke();
    for (let i = 0; i < spokes; i++) {
      const a = i / spokes * TAU;
      x.beginPath(); x.moveTo(cx + Math.cos(a) * r * .12, cy + Math.sin(a) * r * .12);
      x.lineTo(cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * .8);
      x.lineWidth = 7; x.strokeStyle = '#2e2a26'; x.stroke();
      x.lineWidth = 2.4; x.strokeStyle = 'rgba(0,0,0,.8)'; x.stroke();
    }
    x.beginPath(); x.arc(cx, cy, r * .14, 0, TAU); sh(x, '#4a443c', 3.4);
    if (crank) { x.beginPath(); x.arc(cx, cy + r * .45, r * .11, 0, TAU); sh(x, BRASSL, 3); }
  }, { ax: .5, ay: .5, border: 10 });
}

// ---------- কানেক্টিং রড ----------
export function rod(lm = .052) {
  return cut(lm, lm * .1, (x, w, h) => {
    rr(x, 0, h * .25, w, h * .5, h * .25); sh(x, '#8f8a82', 4);
    for (const px of [h * .5, w - h * .5]) { x.beginPath(); x.arc(px, h * .5, h * .22, 0, TAU); sh(x, '#4a443c', 3); }
  }, { ax: .5, ay: .5, border: 8 });
}

// ---------- ধোঁয়ার পাফ ----------
export function smokePuff(seed = 1) {
  return cut(.03, .026, (x, w, h) => {
    const R = mulberry(seed);
    blob(x, w * .5, h * .55, w * .34, h * .3, .16, seed, 22);
    x.fillStyle = `rgba(${200 + R() * 30 | 0},${205 + R() * 25 | 0},${215 + R() * 25 | 0},.95)`; x.fill();
    x.lineWidth = 5; x.strokeStyle = 'rgba(58,42,36,.65)'; x.stroke();
    blob(x, w * .32, h * .62, w * .16, h * .14, .2, seed + 3, 16); x.fillStyle = 'rgba(235,238,245,.9)'; x.fill();
  }, { ax: .5, ay: .5, border: 10 });
}

// ---------- হেডলাইট-বিম (3D-তে বসবে, এখানে শুধু আলো-কোণের টেক্সচার) ----------
export function beamCanvas() {
  const c = cv(512, 256), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, 'rgba(255,238,180,.85)'); g.addColorStop(.5, 'rgba(255,230,160,.3)'); g.addColorStop(1, 'rgba(255,225,150,0)');
  x.beginPath(); x.moveTo(0, 108); x.lineTo(512, 10); x.lineTo(512, 246); x.lineTo(0, 148); x.closePath();
  x.fillStyle = g; x.fill();
  return c;
}
