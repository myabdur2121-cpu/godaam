# Craft Anything — reverse-engineering + AI-পুনর্নির্মাণ ইঞ্জিন

**রেপো:** `storytold/craft-anything` · 53.1k★ · MIT/Apache-2.0 · pure Rust · early alpha
**রায় (2026-12-16):** inspection-ইঞ্জিন টেস্ট-পাস ✅ · rebuild-অংশ অপরীক্ষিত (Claude Code সাইন-ইন লাগে)

## এক লাইনে — ও একটা সংশোধন
⚠️ অ্যাসেট-জেনারেশন টুল **না**। এটা: যেকোনো সাইট/অ্যাপ/গেম/বাইনারি *কীভাবে বানানো* বিশ্লেষণ করে (৩৩৪ CLI/MCP টুল, inspection-এ AI লাগে না), তারপর কোডিং-এজেন্ট দিয়ে নিজের সংস্করণ বানায় (Study→Build→Check→Ready)। "অ্যাসেট-জেন" = opt-in fal.ai পেইড key — ফ্রি-নীতিতে বাদ।

## রেসিপি (প্রমাণিত — বিল্ড লাগে না)
```bash
curl -sL -o ca.tar.gz "https://github.com/storytold/craft-anything/releases/download/v0.7.0/craft-anything-0.7.0-linux-x86_64.tar.gz"
tar xzf ca.tar.gz    # bin/craft-anything-cli
craft-anything-cli doctor     # সব বাইরের ইঞ্জিন optional
craft-anything-cli mcp        # MCP সার্ভার (৩১ টুল)
# CLI স্টেটলেস: প্রতি কমান্ডে টার্গেট-পাথ; ভেতরে-পড়তে --deep (ডিফল্ট clean-room refuse করে)
```

## টেস্ট-প্রমাণ (sandbox CPU)
- `/bin/ls --deep` → ৪১৪ ফাংশন **46ms**; `main`-এর আসল pseudo-C (built-in Rust lifter, Ghidra ছাড়া)
- jquery-3.7.1.min.js → `js-app-map` static graph, coverage=complete
- প্রতিটা ফল = evidence record (confidence/limitations সৎ লেখা)

## কবে লাগবে
- কোনো অ্যাপ/সাইটের গঠন বোঝা: HAR→OpenAPI, minified JS→পাঠযোগ্য সোর্স, Electron-ম্যাপ, ELF decompile — AI ছাড়াই
- "এই সাইটের মতো বানাও" — তখন Claude Code জুড়তে হবে
- ফাঁদ: early alpha; ওয়েব লাইভ-স্টাডিতে Chromium; নিজের/অনুমতির সফটওয়্যারে ব্যবহার

বিস্তারিত বেঞ্চমার্ক: brain `project/workflow/tools/helper-tools/craft-anything/` · ক্যাটালগ #39
