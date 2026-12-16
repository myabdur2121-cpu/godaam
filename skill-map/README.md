# skill-map — কোন কাজের আগে কোন স্কিল পড়ব

নিয়ম: নিচের ধরনের কাজ শুরুর **আগে** সংশ্লিষ্ট স্কিলটা পড়ে নেওয়া (raw URL বা `npx skills use <repo>@<skill>`)।
স্মৃতির ভরসায় না — এই টেবিলের ভরসায়। আগাম মুখস্থ না, দরকারের মুহূর্তে পড়া।

| কাজের ধরন | আগে পড়ব | কোথা থেকে |
|---|---|---|
| ওয়েব-UI / সাইট / ল্যান্ডিং-পেজ | taste-skill (আর্ট-ডিরেকশন) + ui-ux-pro-max (194 রুল, 80 স্টাইল) | `Leonxlnx/taste-skill` · `nextlevelbuilder/ui-ux-pro-max-skill` |
| — ওয়েব-কাজ শেষে | impeccable detect (63-রুল স্লপ-চেক, 3সে) | `npx -y impeccable detect .` |
| docx / pptx / xlsx / pdf ডেলিভারেবল | anthropics-এর সংশ্লিষ্ট স্কিল (docx/pptx/xlsx/pdf) | `anthropics/skills` → skills/<নাম>/SKILL.md |
| ক্যানভাস/ভিজ্যুয়াল ডিজাইন, থিম | canvas-design, theme-factory, frontend-design | `anthropics/skills` |
| ফিল্ম/গেম/অ্যাপের শব্দ | earshot (make/build/listen) | godaam/earshot — `pip install "earshot @ git+…"` |
| বড় কোড-প্রজেক্ট: ডিবাগ/প্ল্যান/রিভিউ | debugging, planning, code-review, TDD (যেটা খাটে) + karpathy-নিয়ম | `addyosmani/agent-skills` · `multica-ai/andrej-karpathy-skills` |
| ওয়েব-অ্যাপ টেস্ট | webapp-testing | `anthropics/skills` |
| নতুন/অচেনা ধরনের কাজ | আগে `npx skills find <query>` — তৈরি প্লেবুক আছে কিনা | skills.sh সূচি |

পড়ার দুই পথ:
1. `curl -s https://raw.githubusercontent.com/<repo>/main/skills/<নাম>/SKILL.md`
2. `npx -y skills use <repo>@<skill>` (এজেন্ট-ছাড়া চালালে প্রম্প্ট-টেক্সট ছাপে)

পটভূমি: স্কিল = বিশেষজ্ঞের চোলাই-করা নিয়ম-কার্ড; এজেন্টের ডিফল্ট-রুচির ঘাটতি (Inter-ফন্ট/বেগুনি-গ্রেডিয়েন্ট রোগ)
এগুলোই সারায়। ২ লাখ+ স্টার = দরকারটা প্রমাণিত (owner-এর রায়, 2026-12-15); কোন রেপো নেব তা ঠিক করে নিজের টেস্ট।
