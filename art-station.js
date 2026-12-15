// শেষ ট্রেন — স্টেশন-সেটের কাগজ-কাটা প্রপ। সব শেপ নিজ হাতে আঁকা (path-data), কোনো রেডিমেড প্রপ নেই।
// পেপার-পপআপ ইঞ্জিনের নিয়ম: cut(wm,hm,draw) → finishCut (সাদা বর্ডার+কার্ডবোর্ডের ধার+গ্রেইন)
import { mulberry, TAU, clamp, lerp } from './lib.js';
import { cv, finishCut, sh, blob, smoothClosed, smoothOpen, crescent, paperFill, INK, GRAIN, rr } from './paper.js';

export const PPM = 5200;
export function cut(wm, hm, draw, o = {}) {
  const pad = o.pad ?? 30, w = Math.ceil(wm * PPM) + pad * 2, h = Math.ceil(hm * PPM) + pad * 2;
  const c = cv(w, h), x = c.getContext('2d'); x.translate(pad, pad);
  draw(x, w - pad * 2, h - pad * 2);
  const out = o.raw ? c : finishCut(c, o.border ?? 14, o);
  return { c: out, w: w / PPM, h: h / PPM, ax: o.ax ?? .5, ay: o.ay ?? 1 - pad / h, pad };
}

const LW = 9, LW2 = 5;
// রাতের প্যালেট — কাগজের রং, কালি একই INK
export const PAL = {
  wall: '#c9a06b', wallS: '#a97f4e', wallD: '#8a6239',
  trimW: '#efe3cf', roof: '#7b4a3f', roofS: '#5d3730', roofEdge: '#8d5a4b',
  door: '#5f4030', doorS: '#4a3022', glow: '#ffd98f', glowDim: '#f2b96a',
  plat: '#9a8f7d', platS: '#7b7161', platEdge: '#d9cfb8', platLine: '#c9b98f',
  iron: '#3e3a36', ironS: '#2c2926', brick: '#8a5a4a',
  stone: '#6f6a60', sign: '#2e4a3c', signS: '#223a2e',
};

// ---------- প্ল্যাটফর্ম: লম্বা স্ল্যাব, পাথরের কিনারা, ফাটল, ধারে ডোরা ----------
export function platform(wm = .46, hm = .028) {
  return cut(wm, hm, (x, w, h) => {
    const R = mulberry(31);
    // মূল স্ল্যাব
    rr(x, 0, h * .22, w, h * .78, 10); sh(x, PAL.plat, LW);
    // উপরের কিনারার পাথর-পাটি (আলাদা আলাদা ব্লক)
    const n = 14, bw = w / n;
    for (let i = 0; i < n; i++) {
      const px = i * bw, jig = (R() - .5) * 6;
      rr(x, px + 3, 0 + jig * .3, bw - 6, h * .30, 8);
      sh(x, i % 2 ? PAL.platEdge : '#cfc5ae', LW2 + 2);
      // ব্লকের গায়ে ছোট দাগ
      if (R() < .6) { x.beginPath(); x.moveTo(px + bw * .3, h * .08 + jig); x.lineTo(px + bw * .55, h * .2 + jig); x.lineWidth = 3; x.strokeStyle = 'rgba(58,42,36,.5)'; x.stroke(); }
    }
    // হলুদ সতর্ক-ডোরা
    x.save(); x.beginPath(); x.rect(0, h * .30, w, h * .09); x.clip();
    x.fillStyle = '#d8b25c'; x.fillRect(0, h * .30, w, h * .09);
    x.fillStyle = 'rgba(58,42,36,.85)';
    for (let px = -20; px < w; px += 46) { x.beginPath(); x.moveTo(px, h * .39); x.lineTo(px + 18, h * .30); x.lineTo(px + 30, h * .30); x.lineTo(px + 12, h * .39); x.fill(); }
    x.restore();
    x.beginPath(); x.rect(0, h * .30, w, h * .09); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    // সামনের দেয়ালে পুরোনো ইটের আভাস + ফাটল
    crescent(x, () => rr(x, 0, h * .22, w, h * .78, 10), 'rgba(0,0,0,.18)', 0, -h * .16, h * .78);
    for (let i = 0; i < 8; i++) {
      const px = R() * w, py = h * (.5 + R() * .4);
      x.beginPath(); x.moveTo(px, py);
      x.quadraticCurveTo(px + 14 + R() * 20, py + (R() - .5) * 14, px + 30 + R() * 26, py + (R() - .5) * 20);
      x.lineWidth = 2.5; x.strokeStyle = 'rgba(44,38,32,.55)'; x.stroke();
    }
  }, { ax: .5, ay: 1 });
}

// ---------- স্টেশন-ঘর: বারান্দা-ছাদ, খড়খড়ি জানালা, দরজা, সাইনবোর্ড ----------
export function stationHouse(hm = .105) {
  const wm = hm * 1.72;
  return cut(wm, hm, (x, w, h) => {
    const R = mulberry(47);
    const wallY = h * .30, wallH = h * .70;
    // মূল দেয়াল
    rr(x, w * .04, wallY, w * .92, wallH, 8); sh(x, PAL.wall, LW);
    // দেয়ালের তক্তা-রেখা (plank lines)
    x.save(); x.beginPath(); rr(x, w * .04, wallY, w * .92, wallH, 8); x.clip();
    for (let py = wallY + 26; py < h; py += 30) {
      x.beginPath(); x.moveTo(w * .04, py + (R() - .5) * 3); x.lineTo(w * .96, py + (R() - .5) * 3);
      x.lineWidth = 2.2; x.strokeStyle = 'rgba(90,60,35,.30)'; x.stroke();
    }
    // কোণার পিলার-ছোপ
    x.fillStyle = 'rgba(90,60,35,.18)'; x.fillRect(w * .04, wallY, 20, wallH); x.fillRect(w * .96 - 20, wallY, 20, wallH);
    x.restore();
    // পুরোনো জলদাগ
    for (let i = 0; i < 5; i++) {
      const px = w * (.1 + R() * .8), ph = 30 + R() * 60;
      const g = x.createLinearGradient(0, h - ph, 0, h);
      g.addColorStop(0, 'rgba(70,50,30,0)'); g.addColorStop(1, 'rgba(70,50,30,.28)');
      x.fillStyle = g; x.fillRect(px - 12, h - ph, 24, ph);
    }

    // ---- দুই পাশের জানালা: ফ্রেম, খড়খড়ি-পাল্লা, গরাদ, উষ্ণ আলো ----
    const win = (cx) => {
      const ww = w * .145, wh = h * .30, wy = wallY + wallH * .22;
      // sill
      rr(x, cx - ww * .62, wy + wh, ww * 1.24, 12, 4); sh(x, PAL.trimW, LW2);
      // ফ্রেম
      rr(x, cx - ww / 2 - 9, wy - 9, ww + 18, wh + 18, 6); sh(x, PAL.wallD, LW2 + 1);
      // কাচ — ভেতরের উষ্ণ আলো (রাত!)
      const g = x.createLinearGradient(0, wy, 0, wy + wh);
      g.addColorStop(0, PAL.glow); g.addColorStop(1, PAL.glowDim);
      x.beginPath(); x.rect(cx - ww / 2, wy, ww, wh); x.fillStyle = g; x.fill();
      x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
      // গরাদ (mullion)
      x.beginPath(); x.moveTo(cx, wy); x.lineTo(cx, wy + wh);
      x.moveTo(cx - ww / 2, wy + wh * .5); x.lineTo(cx + ww / 2, wy + wh * .5);
      x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
      // ভিতরে ঝুলন্ত বাতির ছায়া-সিলুয়েট
      x.beginPath(); x.moveTo(cx, wy + 2); x.lineTo(cx, wy + wh * .22); x.lineWidth = 3; x.strokeStyle = 'rgba(90,50,20,.8)'; x.stroke();
      x.beginPath(); x.arc(cx, wy + wh * .3, 7, 0, TAU); x.fillStyle = 'rgba(120,70,30,.9)'; x.fill();
      // খড়খড়ি পাল্লা দুই পাশে
      for (const s of [-1, 1]) {
        const sx = cx + s * (ww / 2 + 9), sw = ww * .34;
        rr(x, s < 0 ? sx - sw : sx, wy - 6, sw, wh + 12, 4); sh(x, PAL.roofS, LW2);
        x.save(); x.beginPath(); rr(x, s < 0 ? sx - sw : sx, wy - 6, sw, wh + 12, 4); x.clip();
        for (let py = wy; py < wy + wh + 6; py += 13) {
          x.beginPath(); x.moveTo(s < 0 ? sx - sw : sx, py); x.lineTo(s < 0 ? sx : sx + sw, py + 5);
          x.lineWidth = 2.4; x.strokeStyle = 'rgba(20,12,10,.5)'; x.stroke();
        }
        x.restore();
      }
    };
    win(w * .225); win(w * .775);

    // ---- মাঝের দরজা: প্যানেল, উপরে আধফালি আলো ----
    const dw = w * .17, dh = h * .42, dx0 = w / 2 - dw / 2, dy0 = h - dh;
    rr(x, dx0 - 10, dy0 - 26, dw + 20, dh + 26, 8); sh(x, PAL.wallD, LW2 + 1); // চৌকাঠ
    // আধফালি (fanlight) — আলো জ্বলা
    x.beginPath(); x.arc(w / 2, dy0 - 2, dw * .46, Math.PI, 0); x.closePath();
    x.fillStyle = PAL.glowDim; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    for (const a of [-.5, 0, .5]) { x.beginPath(); x.moveTo(w / 2, dy0 - 2); x.lineTo(w / 2 + Math.sin(a) * dw * .42, dy0 - 4 - Math.cos(a) * dw * .42); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(); }
    // পাল্লা
    rr(x, dx0, dy0, dw, dh, 4); sh(x, PAL.door, LW2 + 2);
    // ৪ প্যানেল
    for (const [px, py, pw, ph] of [[.12, .08, .34, .38], [.54, .08, .34, .38], [.12, .54, .34, .38], [.54, .54, .34, .38]]) {
      rr(x, dx0 + dw * px, dy0 + dh * py, dw * pw, dh * ph, 3);
      x.lineWidth = 2.6; x.strokeStyle = 'rgba(28,18,12,.75)'; x.stroke();
      crescent(x, () => rr(x, dx0 + dw * px, dy0 + dh * py, dw * pw, dh * ph, 3), 'rgba(0,0,0,.22)', -3, -3, dh * ph);
    }
    // হাতল
    x.beginPath(); x.arc(dx0 + dw * .82, dy0 + dh * .52, 5.5, 0, TAU); x.fillStyle = '#c9b65e'; x.fill(); x.lineWidth = 2; x.strokeStyle = INK; x.stroke();

    // ---- বারান্দার ঢালু ছাদ + ঠেকনা-কাঠ ----
    const roofY = h * .30;
    x.beginPath();
    x.moveTo(-w * .015, roofY); x.lineTo(w * .06, h * .13); x.lineTo(w * .94, h * .13); x.lineTo(w * 1.015, roofY); x.closePath();
    sh(x, PAL.roof, LW);
    // টালি-রেখা
    x.save(); x.clip();
    for (let i = 1; i < 4; i++) {
      const py = lerp(h * .13, roofY, i / 4);
      x.beginPath(); x.moveTo(0, py); x.lineTo(w, py); x.lineWidth = 2.6; x.strokeStyle = 'rgba(30,16,12,.45)'; x.stroke();
    }
    for (let px = w * .08; px < w * .95; px += 26) {
      x.beginPath(); x.moveTo(px, h * .13); x.lineTo(px - w * .012, roofY); x.lineWidth = 2; x.strokeStyle = 'rgba(30,16,12,.3)'; x.stroke();
    }
    x.restore();
    crescent(x, () => { x.beginPath(); x.moveTo(-w * .015, roofY); x.lineTo(w * .06, h * .13); x.lineTo(w * .94, h * .13); x.lineTo(w * 1.015, roofY); x.closePath(); }, 'rgba(0,0,0,.2)', 0, -8, roofY);
    // ছাদের নিচের ঠেকনা (brackets)
    for (const px of [w * .1, w * .3, w * .5, w * .7, w * .9]) {
      x.beginPath(); x.moveTo(px, roofY + 2); x.lineTo(px - 14, roofY + 26); x.lineTo(px + 14, roofY + 26); x.closePath();
      x.fillStyle = PAL.roofS; x.fill(); x.lineWidth = 2.5; x.strokeStyle = INK; x.stroke();
    }
    // ছাদের উপরে ছোট চূড়া-ছাদ (মাঝে)
    x.beginPath(); x.moveTo(w * .30, h * .135); x.lineTo(w * .5, h * .005); x.lineTo(w * .70, h * .135); x.closePath();
    sh(x, PAL.roofEdge, LW);
    x.beginPath(); x.moveTo(w * .345, h * .105); x.lineTo(w * .5, h * .013); x.lineTo(w * .655, h * .105);
    x.lineWidth = 2.5; x.strokeStyle = 'rgba(30,16,12,.4)'; x.stroke();
    // চিমনি
    rr(x, w * .76, h * .02, 26, h * .115, 4); sh(x, PAL.brick, LW2 + 1);
    rr(x, w * .76 - 5, h * .013, 36, 12, 3); sh(x, PAL.ironS, LW2);

    // ---- সাইনবোর্ড: "নির্জনপুর" ----
    const sw = w * .34, shh = h * .11, sx0 = w / 2 - sw / 2, sy0 = h * .155;
    // ঝোলানো দড়ি
    x.beginPath(); x.moveTo(sx0 + sw * .15, h * .135); x.lineTo(sx0 + sw * .15, sy0); x.moveTo(sx0 + sw * .85, h * .135); x.lineTo(sx0 + sw * .85, sy0);
    x.lineWidth = 3; x.strokeStyle = INK; x.stroke();
    rr(x, sx0, sy0, sw, shh, 8); sh(x, PAL.sign, LW2 + 2);
    rr(x, sx0 + 7, sy0 + 7, sw - 14, shh - 14, 5);
    x.lineWidth = 2.4; x.strokeStyle = 'rgba(240,230,200,.55)'; x.stroke();
    x.fillStyle = '#f2e9cf'; x.font = `700 ${Math.round(shh * .52)}px "Noto Sans Bengali"`;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('নির্জনপুর', w / 2, sy0 + shh * .54);
  }, { ax: .5, ay: 1 });
}

// ---------- স্টেশন-ঘড়ি: লোহার খুঁটিতে দুই-মুখো ঘড়ি, কাঁটা প্যারামিটারে ----------
export function clockPost(hm = .075, hh = 11.98, o = {}) {
  const wm = hm * .42;
  return cut(wm, hm, (x, w, h) => {
    const cx = w / 2;
    // খুঁটি
    rr(x, cx - 7, h * .28, 14, h * .72, 4); sh(x, PAL.iron, LW2 + 2);
    // খুঁটির বেস
    x.beginPath(); x.moveTo(cx - 26, h); x.lineTo(cx - 10, h * .9); x.lineTo(cx + 10, h * .9); x.lineTo(cx + 26, h); x.closePath();
    sh(x, PAL.ironS, LW2 + 1);
    // খুঁটির আংটা-বন্ধনী
    for (const py of [h * .45, h * .62]) { rr(x, cx - 10, py, 20, 8, 3); sh(x, PAL.ironS, LW2); }
    // ঘড়ির কাঁধ-হাতা
    x.beginPath(); x.moveTo(cx, h * .3); x.quadraticCurveTo(cx, h * .22, cx, h * .2);
    x.lineWidth = LW2 + 2; x.strokeStyle = INK; x.stroke();
    // ঘড়ির খোল
    const cr = w * .42, cy = h * .145;
    x.beginPath(); x.arc(cx, cy, cr + 8, 0, TAU); sh(x, PAL.iron, LW2 + 2);
    // উপরের টুপি
    x.beginPath(); x.arc(cx, cy - cr - 10, 7, 0, TAU); sh(x, PAL.ironS, LW2);
    // ডায়াল
    x.beginPath(); x.arc(cx, cy, cr, 0, TAU); x.fillStyle = '#f4ecd8'; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    // ঘণ্টার দাগ (১২টা)
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU, big = i % 3 === 0;
      x.beginPath(); x.moveTo(cx + Math.sin(a) * cr * (big ? .74 : .82), cy - Math.cos(a) * cr * (big ? .74 : .82));
      x.lineTo(cx + Math.sin(a) * cr * .92, cy - Math.cos(a) * cr * .92);
      x.lineWidth = big ? 4 : 2.4; x.strokeStyle = INK; x.stroke();
    }
    // কাঁটা — hh ঘণ্টায় (noHands হলে বাদ: আলাদা ঘোরানো কাঁটা বসবে)
    if (o.noHands) { x.beginPath(); x.arc(cx, cy, 4.5, 0, TAU); x.fillStyle = INK; x.fill(); return; }
    const mA = (hh % 1) * TAU, hA = (hh % 12) / 12 * TAU;
    x.beginPath(); x.moveTo(cx - Math.sin(hA) * cr * .12, cy + Math.cos(hA) * cr * .12);
    x.lineTo(cx + Math.sin(hA) * cr * .48, cy - Math.cos(hA) * cr * .48);
    x.lineWidth = 5.5; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke();
    x.beginPath(); x.moveTo(cx - Math.sin(mA) * cr * .14, cy + Math.cos(mA) * cr * .14);
    x.lineTo(cx + Math.sin(mA) * cr * .72, cy - Math.cos(mA) * cr * .72);
    x.lineWidth = 3.5; x.stroke();
    x.beginPath(); x.arc(cx, cy, 4.5, 0, TAU); x.fillStyle = INK; x.fill();
  }, { ax: .5, ay: 1 });
}

// ---------- গ্যাস-বাতি: লোহার খুঁটি, কাচের লণ্ঠন, উষ্ণ আলো ----------
export function lampPost(hm = .085) {
  const wm = hm * .38;
  return cut(wm, hm, (x, w, h) => {
    const cx = w / 2;
    // বেস
    x.beginPath(); x.moveTo(cx - 22, h); x.lineTo(cx - 9, h * .93); x.lineTo(cx + 9, h * .93); x.lineTo(cx + 22, h); x.closePath();
    sh(x, PAL.ironS, LW2 + 1);
    rr(x, cx - 6, h * .18, 12, h * .76, 4); sh(x, PAL.iron, LW2 + 2);
    // মাঝের প্যাঁচ-বন্ধনী
    for (const py of [h * .42, h * .68]) { x.beginPath(); x.arc(cx, py, 9, 0, TAU); sh(x, PAL.ironS, LW2); }
    // বাঁকানো হাতা + ঝুলন্ত লণ্ঠন
    x.beginPath(); x.moveTo(cx, h * .19); x.quadraticCurveTo(cx + w * .3, h * .13, cx + w * .33, h * .20);
    x.lineWidth = LW2 + 2; x.strokeStyle = INK; x.stroke();
    const lx = cx + w * .33, ly = h * .215;
    // লণ্ঠনের টুপি
    x.beginPath(); x.moveTo(lx - 17, ly + 8); x.lineTo(lx, ly - 6); x.lineTo(lx + 17, ly + 8); x.closePath();
    sh(x, PAL.iron, LW2);
    // কাচ — উষ্ণ গ্রেডিয়েন্ট
    const gh = h * .14;
    const g = x.createLinearGradient(0, ly + 8, 0, ly + 8 + gh);
    g.addColorStop(0, '#ffe9b0'); g.addColorStop(.55, PAL.glow); g.addColorStop(1, PAL.glowDim);
    x.beginPath(); x.moveTo(lx - 13, ly + 8); x.lineTo(lx + 13, ly + 8); x.lineTo(lx + 9, ly + 8 + gh); x.lineTo(lx - 9, ly + 8 + gh); x.closePath();
    x.fillStyle = g; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    // শিখা
    x.beginPath(); x.moveTo(lx, ly + 8 + gh * .7);
    x.quadraticCurveTo(lx + 6, ly + 8 + gh * .45, lx, ly + 8 + gh * .25);
    x.quadraticCurveTo(lx - 6, ly + 8 + gh * .45, lx, ly + 8 + gh * .7);
    x.fillStyle = '#fff6da'; x.fill();
    // নিচের টুকটুকি
    x.beginPath(); x.arc(lx, ly + 10 + gh, 5, 0, TAU); sh(x, PAL.iron, LW2 - 1);
  }, { ax: .5, ay: 1 });
}

// ---------- কাঠের বেঞ্চি ----------
export function bench(wm = .06) {
  const hm = wm * .52;
  return cut(wm, hm, (x, w, h) => {
    const R = mulberry(9);
    // পা (ঢালাই লোহা, বাঁকা)
    for (const px of [w * .14, w * .86]) {
      x.beginPath(); x.moveTo(px, h * .52); x.quadraticCurveTo(px - 8, h * .8, px - 12, h);
      x.moveTo(px, h * .52); x.quadraticCurveTo(px + 8, h * .8, px + 12, h);
      x.lineWidth = LW2 + 2; x.strokeStyle = PAL.ironS; x.stroke();
      x.lineWidth = 2; x.strokeStyle = INK;
      x.beginPath(); x.moveTo(px, h * .52); x.quadraticCurveTo(px - 8, h * .8, px - 12, h); x.stroke();
      x.beginPath(); x.moveTo(px, h * .52); x.quadraticCurveTo(px + 8, h * .8, px + 12, h); x.stroke();
    }
    // বসার পাটি — ৩ তক্তা
    for (let i = 0; i < 3; i++) {
      rr(x, w * .03, h * .5 + i * 11, w * .94, 9, 4); sh(x, i % 2 ? '#7d5a3a' : '#8d6845', LW2 - 1);
    }
    // হেলান — ২ তক্তা
    for (let i = 0; i < 2; i++) {
      rr(x, w * .05, h * .1 + i * 15, w * .9, 11, 4); sh(x, i % 2 ? '#7d5a3a' : '#8d6845', LW2 - 1);
    }
    // হেলানের খাড়া ডাণ্ডা
    for (const px of [w * .14, w * .86]) { rr(x, px - 4, h * .08, 8, h * .45, 3); sh(x, PAL.ironS, LW2 - 1); }
    // কাঠের দানা
    for (let i = 0; i < 6; i++) {
      const px = w * (.1 + R() * .8), py = h * .5 + (R() * 3 | 0) * 11 + 4;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + 14 + R() * 10, py); x.lineWidth = 1.6; x.strokeStyle = 'rgba(40,24,14,.5)'; x.stroke();
    }
  }, { ax: .5, ay: 1 });
}

// ---------- রেললাইন: স্লিপার + দুই পাত (উপর থেকে একটু কোণে দেখা স্ট্রিপ) ----------
export function track(wm = .5) {
  const hm = .022;
  return cut(wm, hm, (x, w, h) => {
    const R = mulberry(77);
    // নুড়ি-পাথরের বিছানা
    rr(x, 0, h * .1, w, h * .9, 6); sh(x, '#55504a', LW2 + 2);
    for (let i = 0; i < 90; i++) {
      const px = R() * w, py = h * (.15 + R() * .75);
      x.beginPath(); x.ellipse(px, py, 3 + R() * 3, 2 + R() * 2, R() * TAU, 0, TAU);
      x.fillStyle = R() < .5 ? 'rgba(120,112,100,.7)' : 'rgba(70,64,58,.8)'; x.fill();
    }
    // স্লিপার
    const n = 16;
    for (let i = 0; i < n; i++) {
      const px = (i + .5) / n * w;
      rr(x, px - 9, h * .14, 18, h * .74, 3); sh(x, '#4a3526', LW2);
    }
    // দুই রেলপাত
    for (const py of [h * .3, h * .68]) {
      rr(x, 0, py - 5, w, 10, 2); sh(x, '#8f8a82', LW2);
      x.beginPath(); x.moveTo(0, py - 3); x.lineTo(w, py - 3); x.lineWidth = 2; x.strokeStyle = 'rgba(240,238,230,.6)'; x.stroke();
    }
  }, { ax: .5, ay: 1 });
}

// ---------- দূরের পাহাড়-রেখা (রাত) ----------
export function nightHills(wm, hm, col, seed) {
  return cut(wm, hm, (x, w, h) => {
    const R = mulberry(seed), n = 7, pts = [];
    pts.push([0, h]);
    for (let i = 0; i <= n; i++) pts.push([i / n * w, h * (.2 + R() * .45)]);
    pts.push([w, h]);
    x.beginPath(); x.moveTo(0, h);
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i], [qx, qy] = pts[i - 1];
      x.quadraticCurveTo(qx, qy, (px + qx) / 2, (py + qy) / 2);
    }
    x.lineTo(w, h); x.closePath();
    sh(x, col, LW);
    // গাছের সিলুয়েট-কাঁটা
    for (let i = 0; i < 26; i++) {
      const px = R() * w, py = h * (.3 + R() * .3);
      x.beginPath(); x.moveTo(px, py + 14); x.lineTo(px + 5, py); x.lineTo(px + 10, py + 14);
      x.fillStyle = 'rgba(16,20,30,.55)'; x.fill();
    }
  }, { ax: .5, ay: 1 });
}

// ---------- চাঁদ ----------
export function paperMoon(rm = .03) {
  return cut(rm * 2, rm * 2, (x, w, h) => {
    x.beginPath(); x.arc(w / 2, h / 2, w * .46, 0, TAU); sh(x, '#f3ecd2', LW);
    const R = mulberry(5);
    for (let i = 0; i < 6; i++) {
      const a = R() * TAU, r = w * .1 + R() * w * .2;
      x.beginPath(); x.arc(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 4 + R() * 9, 0, TAU);
      x.fillStyle = 'rgba(180,170,140,.5)'; x.fill();
    }
    crescent(x, () => { x.beginPath(); x.arc(w / 2, h / 2, w * .46, 0, TAU); }, 'rgba(140,130,100,.35)', -10, 8, w * .9);
  }, { ax: .5, ay: .5 });
}

// ---------- সিগনাল-খুঁটি (লাল বাতি → পরে সবুজ করা যাবে) ----------
export function signalPost(hm = .07, on = 'red') {
  const wm = hm * .4;
  return cut(wm, hm, (x, w, h) => {
    const cx = w * .4;
    rr(x, cx - 5, h * .1, 10, h * .9, 3); sh(x, PAL.iron, LW2 + 1);
    x.beginPath(); x.moveTo(cx - 16, h); x.lineTo(cx + 16, h); x.lineTo(cx + 10, h * .93); x.lineTo(cx - 10, h * .93); x.closePath();
    sh(x, PAL.ironS, LW2);
    // ডানা-পাখা (semaphore arm)
    x.save(); x.translate(cx, h * .18); x.rotate(-.12);
    rr(x, 0, -7, w * .52, 14, 4); sh(x, '#b23b35', LW2);
    x.fillStyle = '#f2e9cf'; x.fillRect(w * .36, -7, 9, 14);
    x.restore();
    // বাতি-বাক্স
    rr(x, cx - 11, h * .3, 22, 30, 4); sh(x, PAL.ironS, LW2);
    x.beginPath(); x.arc(cx, h * .3 + 15, 7, 0, TAU);
    x.fillStyle = on === 'red' ? '#e4524a' : '#58c47e'; x.fill();
    x.lineWidth = 2; x.strokeStyle = INK; x.stroke();
  }, { ax: .5, ay: 1 });
}

// ---------- ঘড়ির আলাদা কাঁটা (ঘোরে) — পিভট নিচের প্রান্তে ----------
export function clockHand(lm, wpx = 4) {
  return cut(lm * .14, lm, (x, w, h) => {
    x.beginPath(); x.moveTo(w / 2 - wpx / 2, h); x.lineTo(w / 2 - wpx * .3, 3); x.lineTo(w / 2 + wpx * .3, 3); x.lineTo(w / 2 + wpx / 2, h); x.closePath();
    x.fillStyle = '#241c16'; x.fill();
  }, { ax: .5, ay: 1, border: 3, pad: 8 });
}

// ---------- বেঞ্চিতে পড়ে থাকা পুরোনো ছবি (ছোট প্রপ, শোয়ানো হবে) ----------
export function photoProp(wm = .016) {
  return cut(wm, wm * .76, (x, w, h) => {
    rr(x, 0, 0, w, h, 3); sh(x, '#efe6cf', 4);
    rr(x, w * .09, h * .11, w * .82, h * .72, 2); x.fillStyle = '#b89a6a'; x.fill();
    x.lineWidth = 2; x.strokeStyle = 'rgba(70,50,30,.6)'; x.stroke();
    x.fillStyle = 'rgba(58,42,36,.8)';
    x.beginPath(); x.arc(w * .42, h * .36, w * .07, 0, TAU); x.fill(); rr(x, w * .36, h * .43, w * .13, h * .26, 2); x.fill();
    x.beginPath(); x.arc(w * .58, h * .44, w * .05, 0, TAU); x.fill(); rr(x, w * .545, h * .49, w * .08, h * .17, 2); x.fill();
  }, { ax: .5, ay: .5, border: 8 });
}
