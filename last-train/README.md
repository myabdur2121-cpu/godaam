# শেষ ট্রেন (The Last Train) — কাগজের ফিল্ম

২-মিনিট পেপারক্রাফট-সিনেমাটিক শর্ট (নিজস্ব হাতে-কাটা আর্ট-রিগ + lemo-opuscar `paper-popup` ইঞ্জিন-প্যাটার্ন)।
**স্ট্যাটাস: পাইপলাইন টেস্ট-পাস (2026-12-15), ভালো CPU/GPU-ওয়ালা PC পেলে ব্যবহারযোগ্য।**

- কী লাগে: Node 20+, `playwright-core` + chromium-headless-shell, three@0.170, ffmpeg
- সোর্স: sandbox workspace `/home/user/last-train/` (art-station/art-chars/art-train/train/cast/cards/main + foley120.py)
- ভিত্তি-ইঞ্জিন: https://github.com/lemomo-ai/lemo-opuscar → styles/paper-popup
- চালানো: `STILLS_DIR=out node render.mjs stills 6 38 82` · `FPS=24 node render.mjs video 2`
- **Colab T4 GPU (১৭× দ্রুত):** `apt-get install libnvidia-gl-<driver>` →
  `__EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/10_nvidia.json LEMO_ANGLE=gl-egl`
- ফাঁদ: প্রতি-ফ্রেম ক্যানভাস-রিড্র + GPU-Canvas2D = context lost (সাদা ফ্রেম) → `--disable-accelerated-2d-canvas`;
  `video` মোডে `story.js`-এ `const DUR = <sec>;` লাগে; ছোট প্রপে finishCut border 6–10
