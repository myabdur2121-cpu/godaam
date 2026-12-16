# 3d-pipeline — Blender-ছাড়া পূর্ণ 3D চেইন (CPU-only, শূন্য GPU)

> **দ্রষ্টব্য (2026-12-16):** 3D এখন মালিকের সক্রিয় কাজের ক্ষেত্র ঘোষিত — লেন-সদরদপ্তর brain `project/workflow/tools/main-tools/lanes/3d/`। এই এন্ট্রি = রেসিপি-আর্কাইভ।

**স্ট্যাটাস: ৪ ধাপই টেস্ট-পাস, এক পাইপে প্রমাণিত (2026-12-16, sandbox 2-core CPU, 2GB RAM)**
মালিক-রায়: "অস্থির পাইপলাইন" — স্পেশাল সংরক্ষণ।

## চেইন
```
কথা/বর্ণনা ──Sculta──▶ মডেল (GLB) ──Hullyeah──▶ ক্লিন+hull+UV ──┬─Jolteon──▶ রেন্ডার (PNG)
                                                                  └─BoneDry──▶ রিগ+অ্যানিমেশন (GLB) ──Jolteon──▶ রেন্ডার
```
মাপা সময় (মগ-টেস্ট): মডেল **1.1s** → ক্লিন **12.7s** → path-trace 640×480/32spp **1.9s**; বাইপেড রিগ+হাঁটা-ক্লিপ **0.18s**। সব CPU।

## ধাপে-ধাপে রেসিপি (প্রমাণিত কমান্ড)

### ① মডেল — Sculta (28.9k★, GPL-3.0) — npx, ইনস্টলই লাগে না
```bash
echo 'cyl(r=0.4,h=0.8) | shell(0.05) | union(torus(R=0.28,r=0.06) | rot(90,0,0) | move(0.46,0,0))' > mug.pipe
npx -y sculta-3d eval --strict --json -o mug.glb mug.pipe     # Node 22+
```

### ② ক্লিন — Hullyeah (dual MIT/Apache-2.0 — বাণিজ্যিক-ওকে) — প্রি-বিল্ট 1.3MB
```bash
curl -sL https://github.com/wrong-nebula/hullyeah/releases/download/v0.4.0/hullyeah-v0.4.0-linux-x86_64.tar.gz | tar xz
./hullyeah-v0.4.0-linux-x86_64/hullyeah eval --strict --json --in mug.glb --out mug_ready.glb --render check.png \
  -e '| weld(eps=1e-4) | fix_normals() | fill_holes() | voxel_remesh(res=96) | decimate(tris=1200) | uv_pack() | decompose(max_hulls=4) | assert(watertight)'
```
**ফাঁদ:** মেশ-ইনপুট `--in` দিয়ে (positional=স্ক্রিপ্ট ভাবে); টারবলের `hullyeah-mcp` বাইনারিটা CLI না (নিঃশব্দে exit); `--help` চুপ — রিলিজ-README-ই ডক।
**কেন জরুরি:** Sculta-র GLB দেখতে ঠিক, আসলে ভাঙা থাকে (মগ=৭ কম্পোনেন্ট/৪০০ boundary-edge ছিল) — `inspect --json` আগে চালাও।

### ③ রেন্ডার — Jolteon (MIT) — রিলিজ নেই, ২৭-সেকেন্ডের বিল্ড
```bash
curl -LsSf https://sh.rustup.rs | sh -s -- -y --profile minimal && source ~/.cargo/env
git clone --depth 1 https://github.com/wrong-nebula/jolteon.git && cd jolteon
cargo build --release --bin jolteon            # zero-dep → ~27s
target/release/jolteon render ../mug_ready.glb --mode pt --spp 64 --res 1280x720 --out shot.png
```
মোড: `realtime` (0.1s) / `fast` / `pt`। **যাচাই-ওরাকল বিল্ট-ইন** — আউটপুটে noise/framing/light রিপোর্ট; `strict_failures` এলে spp বাড়াও। **ফাঁদ:** npm-এর 'jolteon' প্যাকেজ খালি প্লেসহোল্ডার — ধোঁকা।

### ④ রিগ+অ্যানিমেশন — BoneDry (MIT) — প্রি-বিল্ট 1.2MB
```bash
curl -sL https://github.com/wrong-nebula/bonedry/releases/download/v0.2.0/bonedry-linux-x86_64.tar.gz | tar xz
./bonedry eval --strict --json --out walk.glb --out walk.png biped_walk.bd   # রেপোর examples/
```
নিজস্ব .bd ভাষা: `biped_rig(...) | animate(...) | walk_cycle(...) | lint(...)` — GLB-তে আসল অ্যানিমেশন-চ্যানেল+skin যায়; Jolteon ওই GLB সরাসরি রেন্ডার করে (প্রমাণিত)।

### (ঐচ্ছিক ⑤) ক্যারেক্টার-ভারী কাজে Blender-দরজা — blendrelay-mcp (104★, MIT)
Blender 4.5+ লাগে; ২৪ MCP-টুল (checkpoint/restore, viewport-চোখ)। হেডলেস রেসিপি: brain `tools/helper-tools/blendrelay-mcp/`। বিকল্প: mcp-for-blender (পরিণত-সরল)।

## প্রমাণ (workspace)
`3dstack-jolteon-mug.png` (path-traced মগ) · `3dstack-hullyeah-clean.png` (৪-ভিউ+hull+UV) · `3dstack-bonedry-walk.png` (হাঁটা-শিট) · `blendrelay-viewport.png`

## নোট
- উৎস-পেজ: nibacode.github.io/slash/undo ("3D without Blender" রিল) — ৬ দাবির ৬টাই আমাদের টেস্টে টিকেছে।
- ঝুঁকি: wrong-nebula ত্রয়ী খুব নবীন (2026-12-03/04 জন্ম); Sculta-র স্টার-বৃদ্ধি সন্দেহ-নোট বহাল। টুল-প্রতি গভীর নোট: brain `project/workflow/tools/helper-tools/{sculta,hullyeah,jolteon,bonedry,blendrelay-mcp}/`
