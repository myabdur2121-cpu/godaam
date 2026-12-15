# শেষ ট্রেন (The Last Train) — কাগজের ফিল্ম

২-মিনিটের পেপারক্রাফট-স্টাইল সিনেমাটিক শর্ট। সব প্রপ/চরিত্র Canvas2D path-ডাটায় হাতে-কাটা —
কোনো রেডিমেড আর্ট নেই। ইঞ্জিন-প্লাম্বিং (কাগজ-ফিনিশ, মেশ, পোস্ট-এফেক্ট) নেওয়া
[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)-এর `paper-popup` স্টাইল থেকে।

## গল্প
নির্জন স্টেশন, ২০ বছর বন্ধ লাইন। রাত ১২টায় ট্রেন আসে — যাত্রী নেই, শুধু জানালার পাশে
একটি ছোট্ট মেয়ে। সে বৃদ্ধ স্টেশনমাস্টারকে একটি পুরোনো ছবি দেয়। ছবির মেয়েটি তাঁর
হারিয়ে-যাওয়া মেয়ে। "বাবা, এবার বাড়ি চলো।" — সকালে স্টেশনের দরজা খোলা, মাস্টার নেই;
বেঞ্চিতে পড়ে শুধু ছবিটা।

## ফাইল-কাঠামো
| ফাইল | কী |
|---|---|
| `art-station.js` | স্টেশন-সেট: ঘর, প্ল্যাটফর্ম, ঘড়ি (+আলাদা ঘোরানো কাঁটা), বাতি, বেঞ্চি, লাইন, পাহাড়, চাঁদ, সিগনাল, ছবি-প্রপ |
| `art-chars.js` | চরিত্র-রিগ: বৃদ্ধ মাস্টার (মুখ-রিগ: ভুরু/চোখ/গোঁফ/৬-মুখ, কাঁপুনি, লণ্ঠন, পিঠ-দৃশ্য) + ছোট্ট মেয়ে |
| `art-train.js` | বাষ্প-ইঞ্জিন, টেন্ডার, বগি (জানালায় ছায়ামূর্তি), স্লাইড-দরজা, স্পোক-চাকা, রড, ধোঁয়া, বিম |
| `train.js` | ট্রেন-রিগ: দূরত্ব-চালিত চাকা/রড, ধোঁয়া-চেইন, হেডলাইট, emissive |
| `cast.js` | চরিত্র-ফ্যাক্টরি (প্রতি পোজে রিড্র + finishCut কাগজ-বর্ডার) |
| `cards.js` | টাইটেল/সংলাপ/সেপিয়া-ছবি-ইনসার্ট/এন্ড-কার্ড |
| `main.js` | ১০-বিট টাইমলাইন (০–১২০ সে), ভোর-রূপান্তর, ক্যামেরা |
| `foley120.py` | কোডে-বানানো শব্দ: ঝিঁঝি, ঘণ্টা, হুইসেল, চাগ-ছন্দ, ব্রেক, দরজা, কাগজ-পা, পাখি |
| `render.mjs` | হেডলেস Chromium রেন্ডারার (stills / video) |

## চালাতে (ভালো PC বা Colab T4)
```bash
npm init -y && npm install playwright-core three@0.170
npx playwright-core install chromium-headless-shell
npx playwright-core install-deps chromium        # root লাগবে
# স্টিল চেক:
STILLS_DIR=out/s node render.mjs stills 6 38 82 112
# ভিডিও (CPU হলে LEMO_ANGLE=swiftshader):
FPS=24 node render.mjs video 2
# শব্দ + মাক্স:
python3 foley120.py
ffmpeg -f concat -safe 0 -i list.txt -c copy video.mp4
ffmpeg -i video.mp4 -i /tmp/foley120.wav -c:v copy -c:a aac final.mp4
```

### Colab T4-তে GPU-WebGL (১৭× দ্রুত)
```bash
apt-get install -y libnvidia-gl-580          # ড্রাইভার-ভার্সন মিলিয়ে
__EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json \
  LEMO_ANGLE=gl-egl FPS=24 node render.mjs video 2
```

### শেখা দুর্ঘটনা (আবার যেন না হয়)
- প্রতি-ফ্রেম ক্যানভাস-রিড্র + GPU-accelerated Canvas2D = GPU মেমরি জমে **context lost (সাদা ফ্রেম)**।
  ওষুধ: `--disable-accelerated-2d-canvas` (render.mjs-এ দেওয়া আছে)।
- `render.mjs video` PATH-এ `ffmpeg` চায়; `story.js`-এ `const DUR = 120;` লাগে।
- ছোট কাটা-প্রপে `finishCut`-এর সাদা বর্ডার শেপ গিলে ফেলে — border 6–10 রাখো।

## কৃতজ্ঞতা
- স্টাইল/ইঞ্জিন-প্যাটার্ন: lemomo-ai/lemo-opuscar (paper-popup) — lib/paper/book/cutmesh/post ফাইল ওদের ইঞ্জিন থেকে।
- ফন্ট: Noto Sans Bengali (OFL)।
