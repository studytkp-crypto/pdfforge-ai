import { e as createComponent, r as renderTemplate, m as maybeRenderHead, k as renderComponent } from '../chunks/astro/server_DQr1IOHH.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Navbar, b as $$Converter, c as $$SeoContentGuide, d as $$FaqSection, e as $$Footer } from '../chunks/Footer_DEn-8ju5.mjs';
import 'clsx';
export { renderers } from '../renderers.mjs';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$HeroCinematic = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", `<section class="relative overflow-hidden pt-10 pb-8 lg:pt-14 lg:pb-10 text-center font-mono"> <div class="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"> <div class="h-[320px] w-[650px] rounded-full bg-gradient-to-tr from-emerald-500/25 via-cyan-500/20 to-red-500/15 blur-[95px]"></div> </div> <div class="mx-auto max-w-5xl px-4 sm:px-6"> <div class="inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-black/80 px-4 py-1.5 text-xs font-bold text-emerald-400 backdrop-blur-md mb-5 shadow-lg shadow-emerald-500/10"> <span class="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span> <span>[+] SYSTEM INITIALIZED // 7XDARK ./ GLITCH 303</span> </div> <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight"> <span id="scrambleText" class="text-emerald-400 glitch-text cursor-pointer" data-original="TRANSFORM ANY FILE">TRANSFORM ANY FILE</span> <span class="block mt-1 bg-gradient-to-r from-emerald-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
INTO PUBLICATION PDF
</span> </h1> <div class="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-black/90 px-4 py-2 text-xs font-mono text-emerald-300 shadow-inner"> <span class="text-red-400 font-bold">></span> <span id="terminalTickerText" class="tracking-wide">ROOT ACCESS GRANTED: 600MB ENGINE ONLINE</span> <span class="animate-pulse text-emerald-400 font-black">_</span> </div> <p class="mt-4 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed font-mono">
Convert Word documents, slides, images, markdown, source code, and CSV tables into certified, publication-grade A4 PDFs with instant interactive preview.
</p> <div class="mt-6 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-4 max-w-3xl mx-auto font-mono"> <div class="rounded-xl border border-emerald-500/30 bg-black/80 p-3 sm:p-3.5 backdrop-blur-sm hover:border-emerald-400 transition"> <div class="text-lg sm:text-xl font-black text-emerald-400">600 MB</div> <div class="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mt-0.5">[ MAX CAPACITY ]</div> </div> <div class="rounded-xl border border-emerald-500/30 bg-black/80 p-3 sm:p-3.5 backdrop-blur-sm hover:border-emerald-400 transition"> <div class="text-lg sm:text-xl font-black text-cyan-400">4 STYLES</div> <div class="text-[10px] font-bold text-cyan-600 uppercase tracking-wider mt-0.5">[ ARCHITECTURE ]</div> </div> <div class="rounded-xl border border-emerald-500/30 bg-black/80 p-3 sm:p-3.5 backdrop-blur-sm hover:border-emerald-400 transition"> <div class="text-lg sm:text-xl font-black text-emerald-400">INSTANT</div> <div class="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mt-0.5">[ A4 LIVE STAGE ]</div> </div> <div class="rounded-xl border border-red-500/30 bg-black/80 p-3 sm:p-3.5 backdrop-blur-sm hover:border-red-400 transition"> <div class="text-lg sm:text-xl font-black text-red-400">7XDARK</div> <div class="text-[10px] font-bold text-red-500 uppercase tracking-wider mt-0.5">[ GLITCH 303 ]</div> </div> </div> </div> </section> <script>
  const scrambleEl = document.getElementById('scrambleText');
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*<>[]{}";
  
  function triggerScramble() {
    if (!scrambleEl) return;
    const targetText = scrambleEl.getAttribute('data-original') || "TRANSFORM ANY FILE";
    let iteration = 0;
    const interval = setInterval(() => {
      scrambleEl.innerText = targetText
        .split("")
        .map((letter, index) => {
          if (index < iteration) {
            return targetText[index];
          }
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join("");

      if (iteration >= targetText.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 30);
  }

  scrambleEl?.addEventListener('mouseover', triggerScramble);
  setTimeout(triggerScramble, 400);

  const tickerEl = document.getElementById('terminalTickerText');
  const tickerLogs = [
    "ROOT ACCESS GRANTED: 600MB ENGINE ONLINE",
    "PROTOCOL 7XDARK ./ GLITCH 303 INITIALIZED",
    "ANY-FILE-TO-PDF KERNEL LOADED [100% FREE]",
    "ANALOG AUDIO HARMONICS RUNNING (LOW VOL)",
    "ALL ENCRYPTION PIPELINES SECURED & CERTIFIED"
  ];
  let logIdx = 0;
  setInterval(() => {
    if (!tickerEl) return;
    logIdx = (logIdx + 1) % tickerLogs.length;
    tickerEl.textContent = tickerLogs[logIdx];
  }, 4000);
<\/script>`])), maybeRenderHead());
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/HeroCinematic.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$FormatShowcase = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", `<section id="formats" class="mx-auto max-w-[1600px] px-6 lg:px-8 py-12"> <div class="text-center mb-8"> <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
Supported Formats & One-Click Live Demos
</h2> <p class="mt-2 text-sm text-slate-400 max-w-xl mx-auto">
Click any format badge below to immediately load a realistic sample into the converter!
</p> </div> <div class="grid grid-cols-2 sm:grid-cols-4 gap-4"> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-sky-500 hover:bg-sky-500/5 hover:-translate-y-1 shadow-lg" data-sample="docx"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4C4}</span> <span class="rounded bg-sky-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">.DOCX / .DOC</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-sky-400 transition">Word Documents</h3> <p class="mt-1 text-xs text-slate-400">Formatted articles, memos & academic papers</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-emerald-500 hover:bg-emerald-500/5 hover:-translate-y-1 shadow-lg" data-sample="image"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F5BC}\uFE0F</span> <span class="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">PNG / JPG / WEBP</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-emerald-400 transition">Visual Graphics & Slides</h3> <p class="mt-1 text-xs text-slate-400">Lecture captures, diagrams & infographics</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-indigo-500 hover:bg-indigo-500/5 hover:-translate-y-1 shadow-lg" data-sample="code"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4BB}</span> <span class="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-300">.PY / .JS / .TS</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-indigo-400 transition">Developer Code Sheets</h3> <p class="mt-1 text-xs text-slate-400">Syntax highlighting & architecture docs</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-amber-500 hover:bg-amber-500/5 hover:-translate-y-1 shadow-lg" data-sample="csv"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4CA}</span> <span class="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">.CSV / .TSV / JSON</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-amber-400 transition">Data Sheets & Tables</h3> <p class="mt-1 text-xs text-slate-400">Clean financial & scientific styled tables</p> </div> </div> </section> <script>
  document.querySelectorAll('.format-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.sample;
      const titleInput = document.getElementById('docTitleInput');
      const textInput = document.getElementById('rawTextInput');
      const tabText = document.getElementById('tabTextMode');
      if (tabText) tabText.click();

      if (type === 'docx') {
        if (titleInput) titleInput.value = 'Modern Deep Learning Architecture Synthesis';
        if (textInput) textInput.value = '# Modern Deep Learning Architecture Synthesis\\n\\nDefinition: Transformer attention models process tokens in parallel through multi-head self-attention matrices.\\n\\nKey Takeaway: Scaling parameters with residual normalization accelerates gradient convergence across deep neural networks.\\n\\n| Architecture | Attention Heads | Parameters | Benchmark Accuracy |\\n| GPT-Standard | 32 | 1.5B | 91.4% |\\n| LLaMA-Style | 64 | 7.0B | 96.8% |\\n| Vision-Transformer | 16 | 300M | 88.5% |';
      } else if (type === 'code') {
        if (titleInput) titleInput.value = 'High-Concurrency Redis Distributed Lock';
        if (textInput) textInput.value = '# Distributed Lock Implementation\\n\\nDefinition: Redlock algorithm guarantees mutual exclusion across independent distributed Redis nodes.\\n\\n\`\`\`typescript\\nimport { Redis } from "ioredis";\\n\\nexport class DistributedLock {\\n  constructor(private readonly client: Redis) {}\\n\\n  async acquire(key: string, ttlMs = 5000): Promise<boolean> {\\n    const res = await this.client.set(key, "locked", "PX", ttlMs, "NX");\\n    return res === "OK";\\n  }\\n}\\n\`\`\`\\n\\nKey Takeaway: Guarantees zero race conditions during parallel checkout events.';
      } else if (type === 'csv') {
        if (titleInput) titleInput.value = 'Q3 Infrastructure Cost & Performance Report';
        if (textInput) textInput.value = '# Infrastructure Efficiency Audit\\n\\nDefinition: Unit cloud economics track compute cost per thousand served API transactions.\\n\\n| Cluster Node | Region | Daily Traffic (req) | Cost (USD) | Availability |\\n| Production-US | us-east-1 | 14,250,000 | $142.50 | 99.99% |\\n| Production-EU | eu-central-1 | 8,900,000 | $89.00 | 99.98% |\\n| Edge-Worker-APAC | ap-southeast-1 | 6,100,000 | $34.20 | 100.00% |\\n\\nKey Takeaway: Edge caching lowered monthly database queries by 48%.';
      } else if (type === 'image') {
        if (titleInput) titleInput.value = 'Physics & Quantum Dynamics Slide Capture';
        if (textInput) textInput.value = '# Visual Lecture Summary\\n\\nDefinition: Wave mechanics describe physical systems using time-dependent probability density equations.\\n\\nKey Takeaway: Drag and drop your lecture screenshots directly into the dropzone to generate publication-grade PDF slides!';
      }

      document.querySelector('.converter-workspace')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
<\/script>`], ["", `<section id="formats" class="mx-auto max-w-[1600px] px-6 lg:px-8 py-12"> <div class="text-center mb-8"> <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
Supported Formats & One-Click Live Demos
</h2> <p class="mt-2 text-sm text-slate-400 max-w-xl mx-auto">
Click any format badge below to immediately load a realistic sample into the converter!
</p> </div> <div class="grid grid-cols-2 sm:grid-cols-4 gap-4"> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-sky-500 hover:bg-sky-500/5 hover:-translate-y-1 shadow-lg" data-sample="docx"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4C4}</span> <span class="rounded bg-sky-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-300">.DOCX / .DOC</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-sky-400 transition">Word Documents</h3> <p class="mt-1 text-xs text-slate-400">Formatted articles, memos & academic papers</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-emerald-500 hover:bg-emerald-500/5 hover:-translate-y-1 shadow-lg" data-sample="image"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F5BC}\uFE0F</span> <span class="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">PNG / JPG / WEBP</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-emerald-400 transition">Visual Graphics & Slides</h3> <p class="mt-1 text-xs text-slate-400">Lecture captures, diagrams & infographics</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-indigo-500 hover:bg-indigo-500/5 hover:-translate-y-1 shadow-lg" data-sample="code"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4BB}</span> <span class="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-300">.PY / .JS / .TS</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-indigo-400 transition">Developer Code Sheets</h3> <p class="mt-1 text-xs text-slate-400">Syntax highlighting & architecture docs</p> </div> <div class="format-card group cursor-pointer rounded-xl border border-slate-800 bg-slate-900/60 p-4 transition hover:border-amber-500 hover:bg-amber-500/5 hover:-translate-y-1 shadow-lg" data-sample="csv"> <div class="flex items-center justify-between mb-2"> <span class="text-2xl">\u{1F4CA}</span> <span class="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">.CSV / .TSV / JSON</span> </div> <h3 class="text-sm font-bold text-white group-hover:text-amber-400 transition">Data Sheets & Tables</h3> <p class="mt-1 text-xs text-slate-400">Clean financial & scientific styled tables</p> </div> </div> </section> <script>
  document.querySelectorAll('.format-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.sample;
      const titleInput = document.getElementById('docTitleInput');
      const textInput = document.getElementById('rawTextInput');
      const tabText = document.getElementById('tabTextMode');
      if (tabText) tabText.click();

      if (type === 'docx') {
        if (titleInput) titleInput.value = 'Modern Deep Learning Architecture Synthesis';
        if (textInput) textInput.value = '# Modern Deep Learning Architecture Synthesis\\\\n\\\\nDefinition: Transformer attention models process tokens in parallel through multi-head self-attention matrices.\\\\n\\\\nKey Takeaway: Scaling parameters with residual normalization accelerates gradient convergence across deep neural networks.\\\\n\\\\n| Architecture | Attention Heads | Parameters | Benchmark Accuracy |\\\\n| GPT-Standard | 32 | 1.5B | 91.4% |\\\\n| LLaMA-Style | 64 | 7.0B | 96.8% |\\\\n| Vision-Transformer | 16 | 300M | 88.5% |';
      } else if (type === 'code') {
        if (titleInput) titleInput.value = 'High-Concurrency Redis Distributed Lock';
        if (textInput) textInput.value = '# Distributed Lock Implementation\\\\n\\\\nDefinition: Redlock algorithm guarantees mutual exclusion across independent distributed Redis nodes.\\\\n\\\\n\\\`\\\`\\\`typescript\\\\nimport { Redis } from "ioredis";\\\\n\\\\nexport class DistributedLock {\\\\n  constructor(private readonly client: Redis) {}\\\\n\\\\n  async acquire(key: string, ttlMs = 5000): Promise<boolean> {\\\\n    const res = await this.client.set(key, "locked", "PX", ttlMs, "NX");\\\\n    return res === "OK";\\\\n  }\\\\n}\\\\n\\\`\\\`\\\`\\\\n\\\\nKey Takeaway: Guarantees zero race conditions during parallel checkout events.';
      } else if (type === 'csv') {
        if (titleInput) titleInput.value = 'Q3 Infrastructure Cost & Performance Report';
        if (textInput) textInput.value = '# Infrastructure Efficiency Audit\\\\n\\\\nDefinition: Unit cloud economics track compute cost per thousand served API transactions.\\\\n\\\\n| Cluster Node | Region | Daily Traffic (req) | Cost (USD) | Availability |\\\\n| Production-US | us-east-1 | 14,250,000 | $142.50 | 99.99% |\\\\n| Production-EU | eu-central-1 | 8,900,000 | $89.00 | 99.98% |\\\\n| Edge-Worker-APAC | ap-southeast-1 | 6,100,000 | $34.20 | 100.00% |\\\\n\\\\nKey Takeaway: Edge caching lowered monthly database queries by 48%.';
      } else if (type === 'image') {
        if (titleInput) titleInput.value = 'Physics & Quantum Dynamics Slide Capture';
        if (textInput) textInput.value = '# Visual Lecture Summary\\\\n\\\\nDefinition: Wave mechanics describe physical systems using time-dependent probability density equations.\\\\n\\\\nKey Takeaway: Drag and drop your lecture screenshots directly into the dropzone to generate publication-grade PDF slides!';
      }

      document.querySelector('.converter-workspace')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
<\/script>`])), maybeRenderHead());
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/FormatShowcase.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Navbar", $$Navbar, {})} ${renderComponent($$result2, "HeroCinematic", $$HeroCinematic, {})} ${renderComponent($$result2, "Converter", $$Converter, {})} ${renderComponent($$result2, "FormatShowcase", $$FormatShowcase, {})} ${renderComponent($$result2, "SeoContentGuide", $$SeoContentGuide, {})} ${renderComponent($$result2, "FaqSection", $$FaqSection, {})} ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "C:/Users/123/Desktop/old memory/pdfforge/src/pages/index.astro", void 0);

const $$file = "C:/Users/123/Desktop/old memory/pdfforge/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
