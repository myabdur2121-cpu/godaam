# VoiceStudio — লোকাল ভয়েস-ক্লোনিং স্টুডিও 🥈 মিডিল-ক্লাস

`debpalash/VoiceStudio` · 128.6k★ · কোড AGPL-3.0 · Electron GUI + Python ব্যাকএন্ড (হেডলেস চলে)

## কী
সম্পূর্ণ লোকাল ElevenLabs-বিকল্প: ভয়েস-ক্লোনিং, ভয়েস-ডিজাইন (কথায় গলা বানানো), ভিডিও-ডাবিং,
ডিক্টেশন, ট্রান্সক্রিপশন, অডিওবুক। ৩৫টা ইঞ্জিন, মডেল চাহিদামতো নামে। OpenAI-স্টাইল +
ElevenLabs-সামঞ্জস্যপূর্ণ API (port 3900, loopback-এ auth লাগে না)।

## আমাদের টেস্ট (2026-12-16, Colab T4): PASS — দুই ধাপই
- **সেটআপ:** uv sync ১০১সে + OmniVoice মডেল (2.4GB) ৭১সে = ~৩ মিনিট। হেডলেস: `uv run uvicorn backend.main:app --port 3900`
- **বেস-ভয়েস বাংলা:** চলে; প্রথম ক্লিপ ৭১সে (লোড+কম্পাইল), তারপর **১–৪ সে/ক্লিপ**। মালিকের রায়: "ডিফল্ট খারাপ না, বেশ ভালো"
- **ক্লোন বাংলা:** ১২-সে রেফারেন্স + ট্রান্সক্রিপ্ট → multipart `/generate` (ref_audio+ref_text) → ২–৫ সে/ক্লিপ। মালিকের রায়: "মোটামুটি খারাপ না"
- প্রমাণ: sandbox `/home/user/voicestudio-test/` (voicestudio-bangla-demo.mp3, clone-vs-original.mp3)

## ⚠️ কেন মিডিল-ক্লাস: লাইসেন্স-কাঁটা
ডিফল্ট ইঞ্জিনের (OmniVoice) মডেল-ওজন **CC-BY-NC = অবাণিজ্যিক-only** (+Higgs Audio 2, Meta Llama শর্ত)।
**মনিটাইজড চ্যানেলে এই আউটপুট ব্যবহার নিষেধ।** API-তে লাইসেন্স গ্রহণ করতে হয়
(`/models/licenses/acceptance/<repo>` → fingerprint → `/models/licenses/accept`)।
খোলা প্রশ্ন (পরে যাচাই): ৩৫ ইঞ্জিনের কোনটার ওজন Apache/MIT + বাংলা + ক্লোনিং — তিনটা মিললে চ্যানেল-বৈধ পথ।

## রেসিপি-নোট (ঠেকে শেখা)
- ক্লোন-রেফারেন্স: **৩–১০সে sweet spot**; ≤২০সে + ট্রান্সক্রিপ্ট সেরা; ৭৫সে+ প্রত্যাখ্যাত। ট্রান্সক্রিপ্ট না দিলে ASR-মডেল লাগে — হালকা পথ: টুকরো কেটে Gemini দিয়ে ট্রান্সক্রিপ্ট
- প্রথম `/v1/audio/speech` 403 দিলে = মডেল-লাইসেন্স গ্রহণ বাকি (এরর-বডিতেই লেখা থাকে)
- T4-নোট ওদের ডকেই আছে: `docs/hardware-notes-tesla-t4.md`; প্রথম রিকোয়েস্ট-টাইমআউট ফাঁদ → আগে `/models/install`
- `/generate`-র মজার নব: **emotion, emo_text, instruct** (আবেগ-নির্দেশ!), speed, seed — অন্বেষণ বাকি
- analytics বন্ধ: `OMNIVOICE_ANALYTICS_DISABLED=1`
