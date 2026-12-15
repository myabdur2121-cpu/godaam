# VideoLingo — এক-ক্লিক AI সাবটাইটেল+ডাবিং টিম

`Huanshere/VideoLingo` · 19.6k★ · Apache-2.0 · Python/Streamlit · docs: https://docs.videolingo.io

## কী
পুরো "ভিডিও-অনুবাদ কারখানা" এক UI-তে: YouTube ডাউনলোড (yt-dlp) → ওয়ার্ড-লেভেল ASR+অ্যালাইনমেন্ট
(Qwen3-ASR + ForcedAligner) → NLP+AI সাবটাইটেল-কাটা → টার্মিনোলজি-সচেতন অনুবাদ (reflection+rewrite)
→ Netflix-ধাঁচের লাইন-লিমিট → ঐচ্ছিক **ডাবিং** (GPT-SoVITS ভয়েস-ক্লোন / OpenAI / Edge-TTS)।
pause/resume/টাস্ক-কন্ট্রোল, প্রগ্রেস-রিজিউমসহ।

## চালাতে কী লাগে
- `git clone … && uv run start.py` (Windows-এ OneKeyStart.bat) — ব্রাউজারে Streamlit UI
- **LLM API url+key+model লাগবে** (sidebar-এ বসাতে হয়) — ফ্রি লেনে: Gemini-কি / CF Workers AI চলার কথা
- ASR মডেল নামে GB-খানেক; ডাবিং-ক্লোনে GPU ভালো (Docker ইমেজ CUDA 12.8); Edge-TTS হলে CPU-ই যথেষ্ট
- Apple Silicon-এ MLX, Intel Mac-এ CPU-ASR

## টেস্ট-স্ট্যাটাস (সৎ ঘোষণা)
**2026-12-15: শুধু আসলত্ব-যাচাই — ফাংশনাল টেস্ট চালানো হয়নি।** কারণ: GB-খানেক ASR-মডেল ডাউনলোড + Streamlit
UI + API-কি — sandbox-এ ভারী। চালানোর দিন প্রথমে ছোট ১-মিনিট ক্লিপে পুরো চেইন (sub → অনুবাদ → Edge-TTS ডাব)
একবার ঘুরিয়ে তবে আসল কাজ।

## কবে লাগবে
চ্যানেলের ভিডিও বাংলা⇄ইংরেজি/অন্য ভাষায় নেওয়া, বিদেশি ভিডিওর বাংলা সাব/ডাব, নিজের ফিল্মের
বহুভাষী সংস্করণ — "ভিডিও সীমানা পার করানোর" যেকোনো কাজ। ভালো PC/Colab-GPU পেলে পূর্ণ শক্তি।
