# impeccable — এজেন্টের ডিজাইন-স্কিলপ্যাক + স্লপ-ডিটেক্টর

`pbakaus/impeccable` · 126.9k★ · Apache-2.0 (ফ্রি, অ্যাকাউন্ট লাগে না) · লেখক: Paul Bakaus (jQuery UI)

- কী: ২৪ ডিজাইন-কমান্ড (`critique`=স্কোর-করা UX-রিভিউ, `audit`=P0–P3 রিপোর্ট, `bolder/quieter/polish/harden`...),
  **৬৩-নিয়মের ডিটারমিনিস্টিক স্লপ-ডিটেক্টর** (LLM/API-কি ছাড়া), ব্রাউজারে live-ভ্যারিয়েন্ট মোড
- **আমাদের টেস্ট (2026-12-15): PASS** — `npx -y impeccable detect .` sandbox-এ ৩ সেকেন্ডে চলল;
  WCAG-কনট্রাস্ট ফেল ×২, Inter-ক্লিশে, বেগুনি AI-গ্রেডিয়েন্ট — সব ধরেছে
- কবে লাগবে: ওয়েবসাইট/ল্যান্ডিং-পেজ/HTML-টুল বানানোর দিন — বানানো UI-তে detect চালিয়ে স্লপ ধরা
- ইনস্টল (প্রজেক্ট-রুটে): `npx impeccable install` · ডক: https://impeccable.style/docs
- নোট: স্কিল-সিস্টেমটা Claude Code/Codex-ধাঁচের CLI-র জন্য; আমাদের পরিবেশে detect-CLI + প্লেবুক-পড়া যথেষ্ট
