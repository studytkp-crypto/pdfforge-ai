import { e as createComponent, r as renderTemplate, m as maybeRenderHead, k as renderComponent, l as renderSlot, n as renderHead, g as addAttribute, h as createAstro, u as unescapeHTML } from './astro/server_DQr1IOHH.mjs';
import 'piccolore';
/* empty css                               */
import 'clsx';

var __freeze$4 = Object.freeze;
var __defProp$4 = Object.defineProperty;
var __template$4 = (cooked, raw) => __freeze$4(__defProp$4(cooked, "raw", { value: __freeze$4(cooked.slice()) }));
var _a$4;
const $$AnalogAudioPlayer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$4 || (_a$4 = __template$4(["<!-- Procedural Analog Horror / Cyber Ambient Synth HUD Player -->", `<div id="analogAudioContainer" class="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/50 bg-black/95 px-3.5 py-2 text-xs font-mono backdrop-blur-md shadow-lg shadow-emerald-950/70 transition hover:border-emerald-400"> <button id="btnToggleAudio" type="button" class="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition" title="Toggle Analog Horror Ambient Audio (Low Vol)"> <div id="audioWaveVisualizer" class="flex items-end gap-0.5 h-3.5 w-4 opacity-50"> <span class="w-0.5 bg-emerald-400 h-1.5 rounded-full transition-all duration-150"></span> <span class="w-0.5 bg-emerald-400 h-3 rounded-full transition-all duration-150"></span> <span class="w-0.5 bg-emerald-400 h-2 rounded-full transition-all duration-150"></span> <span class="w-0.5 bg-emerald-400 h-1 rounded-full transition-all duration-150"></span> </div> <span id="audioStatusText" class="font-bold tracking-wider text-[11px]">\u{1F4FC} AUDIO: MUTED</span> </button> <span class="text-[10px] text-emerald-500 font-bold border-l border-emerald-900/80 pl-2">7XDARK // 303</span> </div> <script>
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;
  let droneOsc1 = null;
  let droneOsc2 = null;
  let noiseNode = null;
  let chimeInterval = null;

  const btnToggle = document.getElementById('btnToggleAudio');
  const statusText = document.getElementById('audioStatusText');
  const visualizer = document.getElementById('audioWaveVisualizer');

  function initAudioEngine() {
    if (audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    // Master Gain (Low volume default ~12%)
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // 1. Low Frequency Analog Horror Sub-Bass Drone (45Hz)
    droneOsc1 = audioCtx.createOscillator();
    droneOsc1.type = 'sawtooth';
    droneOsc1.frequency.setValueAtTime(45, audioCtx.currentTime);

    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.setValueAtTime(0.18, audioCtx.currentTime);
    lfoGain.gain.setValueAtTime(1.5, audioCtx.currentTime);
    lfo.connect(droneOsc1.frequency);
    lfo.start();

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(140, audioCtx.currentTime);
    droneOsc1.connect(filter);
    filter.connect(masterGain);
    droneOsc1.start();

    // 2. Second Dissonant Dark Pad (67.5 Hz fifth)
    droneOsc2 = audioCtx.createOscillator();
    droneOsc2.type = 'triangle';
    droneOsc2.frequency.setValueAtTime(67.5, audioCtx.currentTime);
    const filter2 = audioCtx.createBiquadFilter();
    filter2.type = 'lowpass';
    filter2.frequency.setValueAtTime(180, audioCtx.currentTime);
    const gain2 = audioCtx.createGain();
    gain2.gain.setValueAtTime(0.6, audioCtx.currentTime);
    droneOsc2.connect(filter2);
    filter2.connect(gain2);
    gain2.connect(masterGain);
    droneOsc2.start();

    // 3. Vintage Tape Hiss & Vinyl Static Crackle Buffer
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.015;
    }
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1200, audioCtx.currentTime);
    noiseFilter.Q.setValueAtTime(1.2, audioCtx.currentTime);

    noiseNode.connect(noiseFilter);
    noiseFilter.connect(masterGain);
    noiseNode.start();

    // 4. Random Analog Horror Dissonant Chimes
    chimeInterval = setInterval(() => {
      if (!isPlaying || !audioCtx || audioCtx.state !== 'running') return;
      try {
        const freqs = [220, 233.08, 311.13, 440, 466.16];
        const randomFreq = freqs[Math.floor(Math.random() * freqs.length)];
        const chime = audioCtx.createOscillator();
        const chimeGain = audioCtx.createGain();
        chime.type = 'sine';
        chime.frequency.setValueAtTime(randomFreq, audioCtx.currentTime);

        chimeGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.5);

        chime.connect(chimeGain);
        chimeGain.connect(masterGain);
        chime.start();
        chime.stop(audioCtx.currentTime + 5.0);
      } catch (e) {}
    }, 6000);
  }

  function startAudio() {
    initAudioEngine();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isPlaying = true;
    if (statusText) statusText.textContent = '\u{1F50A} ANALOG: ACTIVE';
    if (visualizer) {
      visualizer.classList.remove('opacity-50');
      visualizer.classList.add('animate-pulse');
    }
  }

  function stopAudio() {
    if (audioCtx) {
      audioCtx.suspend();
    }
    isPlaying = false;
    if (statusText) statusText.textContent = '\u{1F4FC} AUDIO: MUTED';
    if (visualizer) {
      visualizer.classList.add('opacity-50');
      visualizer.classList.remove('animate-pulse');
    }
  }

  btnToggle?.addEventListener('click', () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  });

  const triggerAutoPlay = () => {
    if (!isPlaying && !audioCtx) {
      startAudio();
    }
    window.removeEventListener('click', triggerAutoPlay);
    window.removeEventListener('keydown', triggerAutoPlay);
  };
  window.addEventListener('click', triggerAutoPlay, { once: true });
  window.addEventListener('keydown', triggerAutoPlay, { once: true });
<\/script>`])), maybeRenderHead());
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/AnalogAudioPlayer.astro", void 0);

var __freeze$3 = Object.freeze;
var __defProp$3 = Object.defineProperty;
var __template$3 = (cooked, raw) => __freeze$3(__defProp$3(cooked, "raw", { value: __freeze$3(cooked.slice()) }));
var _a$3;
const $$Astro$1 = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Any File to PDF // GLITCH 303 by 7xdark \u2013 Free Online PDF Converter",
    description = "Convert any supported file to PDF online for free. Word, JPG, PNG, Excel, PowerPoint, images and documents by 7xdark ./ GLITCH 303.",
    canonical = "https://studypdfai.onrender.com/"
  } = Astro2.props;
  return renderTemplate(_a$3 || (_a$3 = __template$3(['<html lang="en" data-theme="hacker" class="dark"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="format-detection" content="telephone=no"><title>', '</title><meta name="title"', '><meta name="description"', '><meta name="keywords" content="7xdark, glitch 303, PDF Converter, Online PDF Converter, Free PDF Converter, File to PDF Converter, Convert File to PDF, Convert Any File to PDF, Word to PDF, JPG to PDF, PNG to PDF, Excel to PDF, PowerPoint to PDF"><meta name="author" content="7xdark ./ GLITCH 303"><meta name="robots" content="index, follow, max-image-preview:large"><meta name="google-site-verification" content="KZR9DTU36KbtCIXb124Rb4PJbHhSYzv4zfy9JIbsq1c"><link rel="canonical"', '><meta name="theme-color" content="#030708"><!-- Open Graph --><meta property="og:type" content="website"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:url"', '><meta property="og:site_name" content="StudyPdfAI // GLITCH 303 by 7xdark"><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"', '><meta name="twitter:description"', '><!-- Fonts --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800;900&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">', "</head> <body> ", " ", " <script>\n    const savedTheme = localStorage.getItem('studypdf_theme') || 'hacker';\n    document.documentElement.setAttribute('data-theme', savedTheme);\n    document.documentElement.classList.toggle('dark', savedTheme !== 'light' && savedTheme !== 'sepia');\n  <\/script> </body> </html>"])), title, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonical, "href"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonical, "content"), addAttribute(title, "content"), addAttribute(description, "content"), renderHead(), renderSlot($$result, $$slots["default"]), renderComponent($$result, "AnalogAudioPlayer", $$AnalogAudioPlayer, {}));
}, "C:/Users/123/Desktop/old memory/pdfforge/src/layouts/Layout.astro", void 0);

var __freeze$2 = Object.freeze;
var __defProp$2 = Object.defineProperty;
var __template$2 = (cooked, raw) => __freeze$2(__defProp$2(cooked, "raw", { value: __freeze$2(cooked.slice()) }));
var _a$2;
const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a$2 || (_a$2 = __template$2(["", `<header class="astro-navbar border-b border-emerald-500/30 bg-black/90 backdrop-blur-md"> <a href="/" class="brand-wrapper"> <div class="brand-icon">
\u26A1
</div> <div class="brand-text"> <div class="flex items-center gap-2"> <span class="brand-title font-mono font-black text-emerald-400">StudyPdfAI</span> <span class="rounded border border-red-500/50 bg-red-500/10 px-1.5 py-0.5 text-[9px] font-mono font-bold text-red-400 animate-pulse">GLITCH 303</span> </div> <span class="brand-subtitle text-[10px] font-mono font-bold text-cyan-400 tracking-wider">
MADE BY 7XDARK // CYBER PDF ENGINE
</span> </div> </a> <div class="nav-actions"> <div class="astro-badge hidden sm:inline-flex border-emerald-500/40 bg-emerald-500/10 text-emerald-400"> <span class="status-dot bg-emerald-400"></span> <span class="font-mono text-xs">ROOT 600MB ENGINE</span> </div> <!-- Multi-Theme Dropdown --> <div class="relative inline-block text-left" id="themeDropdownWrapper"> <button class="theme-toggle-btn border-emerald-500/40 bg-black/80 text-emerald-400 hover:border-emerald-400" id="btnThemeDropdown" type="button" title="Select Theme"> <span id="currentThemeIcon">\u26A1</span> <span id="currentThemeLabel" class="font-mono text-xs">Hacker 303</span> <span class="text-[10px] opacity-70">\u25BC</span> </button> <div id="themeMenu" style="display: none; position: absolute; right: 0; top: calc(100% + 8px); background: #071012; border: 1px solid rgba(0, 255, 102, 0.4); border-radius: 8px; box-shadow: 0 10px 30px rgba(0, 255, 102, 0.25); min-width: 175px; z-index: 1000; padding: 6px;"> <button type="button" class="theme-opt-btn" data-set-theme="hacker" style="display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: transparent; border: none; color: #00ff66; font-size: 12.5px; font-weight: 700; cursor: pointer; border-radius: 6px; text-align: left; font-family: monospace;"> <span>\u26A1</span> <span>Hacker (GLITCH 303)</span> </button> <button type="button" class="theme-opt-btn" data-set-theme="midnight" style="display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: transparent; border: none; color: #38bdf8; font-size: 12.5px; font-weight: 600; cursor: pointer; border-radius: 6px; text-align: left; font-family: monospace;"> <span>\u{1F30C}</span> <span>Midnight Cyber</span> </button> <button type="button" class="theme-opt-btn" data-set-theme="synthwave" style="display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: transparent; border: none; color: #c084fc; font-size: 12.5px; font-weight: 600; cursor: pointer; border-radius: 6px; text-align: left; font-family: monospace;"> <span>\u{1F52E}</span> <span>Synthwave</span> </button> <button type="button" class="theme-opt-btn" data-set-theme="emerald" style="display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: transparent; border: none; color: #34d399; font-size: 12.5px; font-weight: 600; cursor: pointer; border-radius: 6px; text-align: left; font-family: monospace;"> <span>\u{1F332}</span> <span>Nordic Forest</span> </button> <button type="button" class="theme-opt-btn" data-set-theme="light" style="display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; background: transparent; border: none; color: #f8fafc; font-size: 12.5px; font-weight: 600; cursor: pointer; border-radius: 6px; text-align: left; font-family: monospace;"> <span>\u2600\uFE0F</span> <span>Clean Light</span> </button> </div> </div> </div> </header> <script>
  const btnDropdown = document.getElementById('btnThemeDropdown');
  const themeMenu = document.getElementById('themeMenu');
  const currentIcon = document.getElementById('currentThemeIcon');
  const currentLabel = document.getElementById('currentThemeLabel');

  const themeIcons = {
    hacker: '\u26A1',
    glitch303: '\u26A1',
    midnight: '\u{1F30C}',
    light: '\u2600\uFE0F',
    emerald: '\u{1F332}',
    synthwave: '\u{1F52E}',
    sepia: '\u2615'
  };

  const themeNames = {
    hacker: 'Hacker 303',
    glitch303: 'Hacker 303',
    midnight: 'Midnight',
    light: 'Daybreak',
    emerald: 'Forest',
    synthwave: 'Synthwave',
    sepia: 'Sepia'
  };

  function applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    document.documentElement.classList.toggle('dark', themeName !== 'light' && themeName !== 'sepia');
    localStorage.setItem('studypdf_theme', themeName);
    if (currentIcon) currentIcon.textContent = themeIcons[themeName] || '\u26A1';
    if (currentLabel) currentLabel.textContent = themeNames[themeName] || 'Hacker 303';
    if (themeMenu) themeMenu.style.display = 'none';
  }

  const initialTheme = localStorage.getItem('studypdf_theme') || 'hacker';
  applyTheme(initialTheme);

  btnDropdown?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (themeMenu) {
      themeMenu.style.display = themeMenu.style.display === 'block' ? 'none' : 'block';
    }
  });

  document.querySelectorAll('.theme-opt-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const theme = btn.getAttribute('data-set-theme');
      if (theme) applyTheme(theme);
    });
  });

  document.addEventListener('click', () => {
    if (themeMenu) themeMenu.style.display = 'none';
  });
<\/script>`])), maybeRenderHead());
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/Navbar.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(raw || cooked.slice()) }));
var _a$1;
const $$Astro = createAstro();
const $$Converter = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Converter;
  const {
    defaultAccept = ".pdf,.docx,.doc,.txt,.md,.markdown,.csv,.tsv,.json,.js,.ts,.py,.java,.cpp,.c,.html,.css,.sql,.sh,.yml,.yaml,.png,.jpg,.jpeg,.webp,.svg,.gif,.bmp",
    defaultCategory = "ANY file"
  } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<main class="converter-workspace"> <!-- Left Column: Input & Customization Panel --> <section class="panel-card"> <h1 class="panel-title">\u{1F4C4} Convert to Publication PDF</h1> <p class="panel-desc">Transform Word, Images, PDF, Markdown, CSV, Code, or Text into certified PDFs.</p> <!-- Tabs --> <div class="converter-tabs"> <button class="tab-btn active" id="tabFileMode" type="button">\u{1F4C1} Upload ', '</button> <button class="tab-btn" id="tabTextMode" type="button">\u270D\uFE0F Type / Paste Notes & Code</button> </div> <form id="astroConverterForm"> <!-- Section 1: File Dropzone --> <div id="paneFileDrop"> <div class="dropzone" id="fileDropzone"> <input type="file" id="fileInput" style="display: none;"', '> <div class="dropzone-icon">\u{1F4E5}</div> <div class="dropzone-title">Drag & Drop <strong>', '</strong> here, or <span style="color: var(--accent-primary);">browse</span></div> <div class="dropzone-subtitle">Convert ', ` into certified publication A4 PDF (up to 600MB)</div> </div> <div id="fileSelectedBadge" class="file-badge" style="display: none;"> <div> <span class="file-badge-name" id="fileNameTxt">document.docx</span> <span class="file-badge-size" id="fileSizeTxt">0 KB</span> </div> <button type="button" class="btn-remove-file" id="btnRemoveFile" title="Remove file">\u2715</button> </div> </div> <!-- Section 2: Direct Editor --> <div id="paneTextEditor" style="display: none;"> <textarea id="rawTextInput" class="code-editor-area" placeholder="Paste study notes, article, markdown (# Headings, - Lists), code snippets, or CSV tables here..."></textarea> <div class="sample-buttons-row"> <span style="font-size: 11px; color: var(--text-muted);">Quick Samples:</span> <button type="button" class="btn-sample" id="btnSampleStudy">\u{1F393} Study Notes</button> <button type="button" class="btn-sample" id="btnSampleReport">\u{1F4BC} Executive Brief</button> <button type="button" class="btn-sample" id="btnSampleCode">\u{1F4BB} Code Snippet</button> </div> </div> <!-- Title & Author Row --> <div class="form-row"> <div class="form-group"> <label class="form-label">Document Title</label> <input type="text" id="docTitleInput" class="form-input" placeholder="e.g. Master Study Guide"> </div> <div class="form-group"> <label class="form-label">Author / Organization</label> <input type="text" id="docAuthorInput" class="form-input" placeholder="e.g. Academic Research Team"> </div> </div> <!-- Template Grid --> <div class="form-group"> <label class="form-label">Publication Style Template</label> <div class="template-grid"> <div class="template-card active" data-template="academic"> <div class="template-card-icon">\u{1F393}</div> <div> <div class="template-card-name">Academic & Study Guide</div> <div class="template-card-desc">Cornell notes, takeaways, definitions & badges</div> </div> </div> <div class="template-card" data-template="executive"> <div class="template-card-icon">\u{1F4BC}</div> <div> <div class="template-card-name">Executive Report</div> <div class="template-card-desc">Corporate header, verified doc ID & metadata grid</div> </div> </div> <div class="template-card" data-template="minimal"> <div class="template-card-icon">\u{1F4C4}</div> <div> <div class="template-card-name">Minimalist Clean</div> <div class="template-card-desc">High-readability typography & clean margins</div> </div> </div> <div class="template-card" data-template="developer"> <div class="template-card-icon">\u{1F4BB}</div> <div> <div class="template-card-name">Developer Sheet</div> <div class="template-card-desc">Monospace typography & syntax highlight blocks</div> </div> </div> </div> </div> <!-- Format & Palette Row --> <div class="form-row"> <div class="form-group"> <label class="form-label">Paper Format</label> <select id="paperSizeSelect" class="form-select"> <option value="A4" selected>A4 (Standard 210 x 297 mm)</option> <option value="Letter">US Letter (8.5 x 11 in)</option> </select> </div> <div class="form-group"> <label class="form-label">Accent Palette</label> <div class="color-picker"> <button type="button" class="color-dot active" data-color="#0284c7" style="background: #0284c7;" title="Ocean Blue"></button> <button type="button" class="color-dot" data-color="#10b981" style="background: #10b981;" title="Emerald Green"></button> <button type="button" class="color-dot" data-color="#6366f1" style="background: #6366f1;" title="Indigo"></button> <button type="button" class="color-dot" data-color="#f59e0b" style="background: #f59e0b;" title="Amber"></button> <button type="button" class="color-dot" data-color="#ef4444" style="background: #ef4444;" title="Crimson"></button> <button type="button" class="color-dot" data-color="#334155" style="background: #334155;" title="Dark Slate"></button> </div> </div> </div> <div class="toggles-row"> <label class="checkbox-label"> <input type="checkbox" id="sealCheckbox" checked> <span>Verification Seal</span> </label> <label class="checkbox-label"> <input type="checkbox" id="pageNumsCheckbox" checked> <span>Page Numbers</span> </label> </div> <button type="submit" class="btn-convert-submit" id="btnSubmitConvert"> <span>\u26A1 Generate Publication PDF</span> </button> </form> </section> <!-- Right Column: Live A4 Interactive Preview --> <section class="panel-card"> <div class="preview-header"> <span class="preview-status-badge" id="previewStatus">Ready for Conversion</span> <div class="preview-actions" id="previewActionButtons" style="display: none;"> <button type="button" class="btn-preview-action primary" id="btnPrintPdf">\u{1F5A8}\uFE0F Save as PDF</button> <button type="button" class="btn-preview-action" id="btnDownloadHtml">\u{1F4E5} HTML</button> <button type="button" class="btn-preview-action" id="btnFullscreen">\u26F6 Fullscreen</button> </div> </div> <div class="preview-stage"> <div class="empty-preview-state" id="emptyPreviewBox"> <div class="empty-preview-icon">\u{1F4C4}</div> <div class="empty-preview-title">Interactive PDF Live Preview</div> <p class="empty-preview-desc">Upload any file or enter notes on the left to see your publication-grade PDF live here.</p> <div class="format-tags-row"> <span class="format-tag">.DOCX</span> <span class="format-tag">.PDF</span> <span class="format-tag">.PNG / .JPG</span> <span class="format-tag">.TXT</span> <span class="format-tag">.MD</span> <span class="format-tag">.CSV</span> <span class="format-tag">.JSON</span> <span class="format-tag">.JS / .PY</span> </div> </div> <iframe id="pdfPreviewFrame" class="preview-iframe" style="display: none;"></iframe> </div> </section> </main> <script>
  // Client conversion controller
  let selectedFile = null;
  let activeTab = 'file';
  let selectedTemplate = 'academic';
  let selectedColor = '#0284c7';
  let currentHtml = null;
  let currentDocTitle = 'Knowledge Document';

  const tabFile = document.getElementById('tabFileMode');
  const tabText = document.getElementById('tabTextMode');
  const paneFile = document.getElementById('paneFileDrop');
  const paneText = document.getElementById('paneTextEditor');
  const dropzone = document.getElementById('fileDropzone');
  const fileInput = document.getElementById('fileInput');
  const fileBadge = document.getElementById('fileSelectedBadge');
  const fileNameTxt = document.getElementById('fileNameTxt');
  const fileSizeTxt = document.getElementById('fileSizeTxt');
  const btnRemoveFile = document.getElementById('btnRemoveFile');
  const docTitleInput = document.getElementById('docTitleInput');
  const docAuthorInput = document.getElementById('docAuthorInput');
  const rawTextInput = document.getElementById('rawTextInput');
  const paperSelect = document.getElementById('paperSizeSelect');
  const sealCheckbox = document.getElementById('sealCheckbox');
  const pageNumsCheckbox = document.getElementById('pageNumsCheckbox');
  const btnSubmit = document.getElementById('btnSubmitConvert');

  const previewFrame = document.getElementById('pdfPreviewFrame');
  const emptyPreviewBox = document.getElementById('emptyPreviewBox');
  const previewStatus = document.getElementById('previewStatus');
  const previewActionButtons = document.getElementById('previewActionButtons');

  // Tab switches
  tabFile?.addEventListener('click', () => {
    activeTab = 'file';
    tabFile.classList.add('active');
    tabText.classList.remove('active');
    paneFile.style.display = 'block';
    paneText.style.display = 'none';
  });

  tabText?.addEventListener('click', () => {
    activeTab = 'text';
    tabText.classList.add('active');
    tabFile.classList.remove('active');
    paneFile.style.display = 'none';
    paneText.style.display = 'block';
  });

  // Dropzone
  dropzone?.addEventListener('click', () => fileInput.click());
  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('drag-over');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag-over');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  });
  fileInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  });

  function handleFile(file) {
    selectedFile = file;
    fileNameTxt.textContent = file.name;
    fileSizeTxt.textContent = file.size < 1048576 ? (file.size / 1024).toFixed(1) + ' KB' : (file.size / 1048576).toFixed(1) + ' MB';
    fileBadge.style.display = 'flex';
    if (!docTitleInput.value.trim()) {
      const nameNoExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      docTitleInput.value = nameNoExt.replace(/[-_]/g, ' ');
    }
  }

  btnRemoveFile?.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedFile = null;
    fileInput.value = '';
    fileBadge.style.display = 'none';
  });

  // Template select
  const tmplCards = document.querySelectorAll('.template-card');
  tmplCards.forEach(card => {
    card.addEventListener('click', () => {
      tmplCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedTemplate = card.dataset.template;
      if (currentHtml) triggerConvert();
    });
  });

  // Colors
  const colorDots = document.querySelectorAll('.color-dot');
  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      selectedColor = dot.dataset.color;
      if (currentHtml) triggerConvert();
    });
  });

  paperSelect?.addEventListener('change', () => {
    if (currentHtml) triggerConvert();
  });

  // Samples
  document.getElementById('btnSampleStudy')?.addEventListener('click', () => {
    docTitleInput.value = 'Quantum Mechanics Master Study Guide';
    rawTextInput.value = '# Section 1: Wave-Particle Postulates\\n\\nDefinition: Light exhibits wave-particle duality governed by Planck constant.\\n\\nKey Takeaway: The de Broglie wavelength links momentum with quantum wave properties.\\n\\n| Postulate | Formulation | Status |\\n| Superposition | Psi = sum(c_n * psi_n) | Verified |\\n| Collapse | P = |c_n|^2 | Verified |';
  });

  document.getElementById('btnSampleReport')?.addEventListener('click', () => {
    docTitleInput.value = 'Q3 Infrastructure Architecture Review';
    rawTextInput.value = '# Executive Summary\\n\\nDefinition: Multi-region zero downtime failover eliminates system outages.\\n\\nKey Takeaway: Moving to containerized microservices achieved 99.99% uptime and 34% cost savings.\\n\\n| Cluster | Nodes | Latency |\\n| US-East | 64 | 22 ms |\\n| EU-Central | 32 | 18 ms |';
  });

  document.getElementById('btnSampleCode')?.addEventListener('click', () => {
    docTitleInput.value = 'Distributed Redis Cache Architecture';
    rawTextInput.value = '# Cache Engine Architecture\\n\\nDefinition: Two-layer in-memory cache accelerates hot SQL queries.\\n\\n\`\`\`javascript\\nimport Redis from "ioredis";\\nconst redis = new Redis(process.env.REDIS_URL);\\nconst cached = await redis.get("key");\\n\`\`\`\\n\\nKey Takeaway: Sub-millisecond latency for hot records.';
  });

  // Form submit
  document.getElementById('astroConverterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await triggerConvert();
  });

  async function triggerConvert() {
    const title = docTitleInput.value.trim() || (selectedFile ? selectedFile.name : 'Knowledge Document');
    const author = docAuthorInput.value.trim() || 'Author';
    const textContent = rawTextInput.value.trim();

    if (activeTab === 'file' && !selectedFile && !textContent) {
      alert('Please select a file or enter text to convert.');
      return;
    }
    if (activeTab === 'text' && !textContent) {
      alert('Please enter or paste text content to convert.');
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.innerHTML = '<span>\u26A1 Generating PDF...</span>';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('template', selectedTemplate);
    formData.append('paperSize', paperSelect.value);
    formData.append('accentColor', selectedColor);
    formData.append('showSeal', sealCheckbox.checked);
    formData.append('showPageNumbers', pageNumsCheckbox.checked);

    if (activeTab === 'file' && selectedFile) {
      formData.append('file', selectedFile);
    }
    if (textContent) {
      formData.append('content', textContent);
    }

    try {
      const res = await fetch('/api/convert', {
        method: 'POST',
        body: formData
      });

      const contentType = res.headers.get('content-type') || '';
      let data;
      if (contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const rawText = await res.text();
        throw new Error(rawText || 'Server error HTTP ' + res.status);
      }

      if (!res.ok) throw new Error(data?.error || 'Conversion failed (HTTP ' + res.status + ')');

      currentHtml = data.brandedHtml;
      currentDocTitle = data.title || title;

      emptyPreviewBox.style.display = 'none';
      previewFrame.style.display = 'block';
      previewFrame.srcdoc = data.brandedHtml;

      previewStatus.textContent = '\u2713 Document Ready (' + paperSelect.value + ')';
      previewStatus.className = 'preview-status-badge success';
      previewActionButtons.style.display = 'flex';

      // Auto scroll to preview on mobile devices
      if (window.innerWidth <= 800) {
        setTimeout(() => {
          document.querySelector('.preview-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    } catch (err) {
      alert('Conversion Error: ' + err.message);
    } finally {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = '<span>\u26A1 Generate Publication PDF</span>';
    }
  }

  // Print & Download
  document.getElementById('btnPrintPdf')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(currentHtml);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => printWin.print(), 350);
    }
  });

  document.getElementById('btnDownloadHtml')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const blob = new Blob([currentHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (currentDocTitle.replace(/[^a-zA-Z0-9_-]/g, '_') || 'document') + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  document.getElementById('btnFullscreen')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(currentHtml);
      win.document.close();
    }
  });
<\/script>`], ["", '<main class="converter-workspace"> <!-- Left Column: Input & Customization Panel --> <section class="panel-card"> <h1 class="panel-title">\u{1F4C4} Convert to Publication PDF</h1> <p class="panel-desc">Transform Word, Images, PDF, Markdown, CSV, Code, or Text into certified PDFs.</p> <!-- Tabs --> <div class="converter-tabs"> <button class="tab-btn active" id="tabFileMode" type="button">\u{1F4C1} Upload ', '</button> <button class="tab-btn" id="tabTextMode" type="button">\u270D\uFE0F Type / Paste Notes & Code</button> </div> <form id="astroConverterForm"> <!-- Section 1: File Dropzone --> <div id="paneFileDrop"> <div class="dropzone" id="fileDropzone"> <input type="file" id="fileInput" style="display: none;"', '> <div class="dropzone-icon">\u{1F4E5}</div> <div class="dropzone-title">Drag & Drop <strong>', '</strong> here, or <span style="color: var(--accent-primary);">browse</span></div> <div class="dropzone-subtitle">Convert ', ` into certified publication A4 PDF (up to 600MB)</div> </div> <div id="fileSelectedBadge" class="file-badge" style="display: none;"> <div> <span class="file-badge-name" id="fileNameTxt">document.docx</span> <span class="file-badge-size" id="fileSizeTxt">0 KB</span> </div> <button type="button" class="btn-remove-file" id="btnRemoveFile" title="Remove file">\u2715</button> </div> </div> <!-- Section 2: Direct Editor --> <div id="paneTextEditor" style="display: none;"> <textarea id="rawTextInput" class="code-editor-area" placeholder="Paste study notes, article, markdown (# Headings, - Lists), code snippets, or CSV tables here..."></textarea> <div class="sample-buttons-row"> <span style="font-size: 11px; color: var(--text-muted);">Quick Samples:</span> <button type="button" class="btn-sample" id="btnSampleStudy">\u{1F393} Study Notes</button> <button type="button" class="btn-sample" id="btnSampleReport">\u{1F4BC} Executive Brief</button> <button type="button" class="btn-sample" id="btnSampleCode">\u{1F4BB} Code Snippet</button> </div> </div> <!-- Title & Author Row --> <div class="form-row"> <div class="form-group"> <label class="form-label">Document Title</label> <input type="text" id="docTitleInput" class="form-input" placeholder="e.g. Master Study Guide"> </div> <div class="form-group"> <label class="form-label">Author / Organization</label> <input type="text" id="docAuthorInput" class="form-input" placeholder="e.g. Academic Research Team"> </div> </div> <!-- Template Grid --> <div class="form-group"> <label class="form-label">Publication Style Template</label> <div class="template-grid"> <div class="template-card active" data-template="academic"> <div class="template-card-icon">\u{1F393}</div> <div> <div class="template-card-name">Academic & Study Guide</div> <div class="template-card-desc">Cornell notes, takeaways, definitions & badges</div> </div> </div> <div class="template-card" data-template="executive"> <div class="template-card-icon">\u{1F4BC}</div> <div> <div class="template-card-name">Executive Report</div> <div class="template-card-desc">Corporate header, verified doc ID & metadata grid</div> </div> </div> <div class="template-card" data-template="minimal"> <div class="template-card-icon">\u{1F4C4}</div> <div> <div class="template-card-name">Minimalist Clean</div> <div class="template-card-desc">High-readability typography & clean margins</div> </div> </div> <div class="template-card" data-template="developer"> <div class="template-card-icon">\u{1F4BB}</div> <div> <div class="template-card-name">Developer Sheet</div> <div class="template-card-desc">Monospace typography & syntax highlight blocks</div> </div> </div> </div> </div> <!-- Format & Palette Row --> <div class="form-row"> <div class="form-group"> <label class="form-label">Paper Format</label> <select id="paperSizeSelect" class="form-select"> <option value="A4" selected>A4 (Standard 210 x 297 mm)</option> <option value="Letter">US Letter (8.5 x 11 in)</option> </select> </div> <div class="form-group"> <label class="form-label">Accent Palette</label> <div class="color-picker"> <button type="button" class="color-dot active" data-color="#0284c7" style="background: #0284c7;" title="Ocean Blue"></button> <button type="button" class="color-dot" data-color="#10b981" style="background: #10b981;" title="Emerald Green"></button> <button type="button" class="color-dot" data-color="#6366f1" style="background: #6366f1;" title="Indigo"></button> <button type="button" class="color-dot" data-color="#f59e0b" style="background: #f59e0b;" title="Amber"></button> <button type="button" class="color-dot" data-color="#ef4444" style="background: #ef4444;" title="Crimson"></button> <button type="button" class="color-dot" data-color="#334155" style="background: #334155;" title="Dark Slate"></button> </div> </div> </div> <div class="toggles-row"> <label class="checkbox-label"> <input type="checkbox" id="sealCheckbox" checked> <span>Verification Seal</span> </label> <label class="checkbox-label"> <input type="checkbox" id="pageNumsCheckbox" checked> <span>Page Numbers</span> </label> </div> <button type="submit" class="btn-convert-submit" id="btnSubmitConvert"> <span>\u26A1 Generate Publication PDF</span> </button> </form> </section> <!-- Right Column: Live A4 Interactive Preview --> <section class="panel-card"> <div class="preview-header"> <span class="preview-status-badge" id="previewStatus">Ready for Conversion</span> <div class="preview-actions" id="previewActionButtons" style="display: none;"> <button type="button" class="btn-preview-action primary" id="btnPrintPdf">\u{1F5A8}\uFE0F Save as PDF</button> <button type="button" class="btn-preview-action" id="btnDownloadHtml">\u{1F4E5} HTML</button> <button type="button" class="btn-preview-action" id="btnFullscreen">\u26F6 Fullscreen</button> </div> </div> <div class="preview-stage"> <div class="empty-preview-state" id="emptyPreviewBox"> <div class="empty-preview-icon">\u{1F4C4}</div> <div class="empty-preview-title">Interactive PDF Live Preview</div> <p class="empty-preview-desc">Upload any file or enter notes on the left to see your publication-grade PDF live here.</p> <div class="format-tags-row"> <span class="format-tag">.DOCX</span> <span class="format-tag">.PDF</span> <span class="format-tag">.PNG / .JPG</span> <span class="format-tag">.TXT</span> <span class="format-tag">.MD</span> <span class="format-tag">.CSV</span> <span class="format-tag">.JSON</span> <span class="format-tag">.JS / .PY</span> </div> </div> <iframe id="pdfPreviewFrame" class="preview-iframe" style="display: none;"></iframe> </div> </section> </main> <script>
  // Client conversion controller
  let selectedFile = null;
  let activeTab = 'file';
  let selectedTemplate = 'academic';
  let selectedColor = '#0284c7';
  let currentHtml = null;
  let currentDocTitle = 'Knowledge Document';

  const tabFile = document.getElementById('tabFileMode');
  const tabText = document.getElementById('tabTextMode');
  const paneFile = document.getElementById('paneFileDrop');
  const paneText = document.getElementById('paneTextEditor');
  const dropzone = document.getElementById('fileDropzone');
  const fileInput = document.getElementById('fileInput');
  const fileBadge = document.getElementById('fileSelectedBadge');
  const fileNameTxt = document.getElementById('fileNameTxt');
  const fileSizeTxt = document.getElementById('fileSizeTxt');
  const btnRemoveFile = document.getElementById('btnRemoveFile');
  const docTitleInput = document.getElementById('docTitleInput');
  const docAuthorInput = document.getElementById('docAuthorInput');
  const rawTextInput = document.getElementById('rawTextInput');
  const paperSelect = document.getElementById('paperSizeSelect');
  const sealCheckbox = document.getElementById('sealCheckbox');
  const pageNumsCheckbox = document.getElementById('pageNumsCheckbox');
  const btnSubmit = document.getElementById('btnSubmitConvert');

  const previewFrame = document.getElementById('pdfPreviewFrame');
  const emptyPreviewBox = document.getElementById('emptyPreviewBox');
  const previewStatus = document.getElementById('previewStatus');
  const previewActionButtons = document.getElementById('previewActionButtons');

  // Tab switches
  tabFile?.addEventListener('click', () => {
    activeTab = 'file';
    tabFile.classList.add('active');
    tabText.classList.remove('active');
    paneFile.style.display = 'block';
    paneText.style.display = 'none';
  });

  tabText?.addEventListener('click', () => {
    activeTab = 'text';
    tabText.classList.add('active');
    tabFile.classList.remove('active');
    paneFile.style.display = 'none';
    paneText.style.display = 'block';
  });

  // Dropzone
  dropzone?.addEventListener('click', () => fileInput.click());
  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('drag-over');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('drag-over');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  });
  fileInput?.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  });

  function handleFile(file) {
    selectedFile = file;
    fileNameTxt.textContent = file.name;
    fileSizeTxt.textContent = file.size < 1048576 ? (file.size / 1024).toFixed(1) + ' KB' : (file.size / 1048576).toFixed(1) + ' MB';
    fileBadge.style.display = 'flex';
    if (!docTitleInput.value.trim()) {
      const nameNoExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      docTitleInput.value = nameNoExt.replace(/[-_]/g, ' ');
    }
  }

  btnRemoveFile?.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedFile = null;
    fileInput.value = '';
    fileBadge.style.display = 'none';
  });

  // Template select
  const tmplCards = document.querySelectorAll('.template-card');
  tmplCards.forEach(card => {
    card.addEventListener('click', () => {
      tmplCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedTemplate = card.dataset.template;
      if (currentHtml) triggerConvert();
    });
  });

  // Colors
  const colorDots = document.querySelectorAll('.color-dot');
  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      selectedColor = dot.dataset.color;
      if (currentHtml) triggerConvert();
    });
  });

  paperSelect?.addEventListener('change', () => {
    if (currentHtml) triggerConvert();
  });

  // Samples
  document.getElementById('btnSampleStudy')?.addEventListener('click', () => {
    docTitleInput.value = 'Quantum Mechanics Master Study Guide';
    rawTextInput.value = '# Section 1: Wave-Particle Postulates\\\\n\\\\nDefinition: Light exhibits wave-particle duality governed by Planck constant.\\\\n\\\\nKey Takeaway: The de Broglie wavelength links momentum with quantum wave properties.\\\\n\\\\n| Postulate | Formulation | Status |\\\\n| Superposition | Psi = sum(c_n * psi_n) | Verified |\\\\n| Collapse | P = |c_n|^2 | Verified |';
  });

  document.getElementById('btnSampleReport')?.addEventListener('click', () => {
    docTitleInput.value = 'Q3 Infrastructure Architecture Review';
    rawTextInput.value = '# Executive Summary\\\\n\\\\nDefinition: Multi-region zero downtime failover eliminates system outages.\\\\n\\\\nKey Takeaway: Moving to containerized microservices achieved 99.99% uptime and 34% cost savings.\\\\n\\\\n| Cluster | Nodes | Latency |\\\\n| US-East | 64 | 22 ms |\\\\n| EU-Central | 32 | 18 ms |';
  });

  document.getElementById('btnSampleCode')?.addEventListener('click', () => {
    docTitleInput.value = 'Distributed Redis Cache Architecture';
    rawTextInput.value = '# Cache Engine Architecture\\\\n\\\\nDefinition: Two-layer in-memory cache accelerates hot SQL queries.\\\\n\\\\n\\\`\\\`\\\`javascript\\\\nimport Redis from "ioredis";\\\\nconst redis = new Redis(process.env.REDIS_URL);\\\\nconst cached = await redis.get("key");\\\\n\\\`\\\`\\\`\\\\n\\\\nKey Takeaway: Sub-millisecond latency for hot records.';
  });

  // Form submit
  document.getElementById('astroConverterForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await triggerConvert();
  });

  async function triggerConvert() {
    const title = docTitleInput.value.trim() || (selectedFile ? selectedFile.name : 'Knowledge Document');
    const author = docAuthorInput.value.trim() || 'Author';
    const textContent = rawTextInput.value.trim();

    if (activeTab === 'file' && !selectedFile && !textContent) {
      alert('Please select a file or enter text to convert.');
      return;
    }
    if (activeTab === 'text' && !textContent) {
      alert('Please enter or paste text content to convert.');
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.innerHTML = '<span>\u26A1 Generating PDF...</span>';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('template', selectedTemplate);
    formData.append('paperSize', paperSelect.value);
    formData.append('accentColor', selectedColor);
    formData.append('showSeal', sealCheckbox.checked);
    formData.append('showPageNumbers', pageNumsCheckbox.checked);

    if (activeTab === 'file' && selectedFile) {
      formData.append('file', selectedFile);
    }
    if (textContent) {
      formData.append('content', textContent);
    }

    try {
      const res = await fetch('/api/convert', {
        method: 'POST',
        body: formData
      });

      const contentType = res.headers.get('content-type') || '';
      let data;
      if (contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const rawText = await res.text();
        throw new Error(rawText || 'Server error HTTP ' + res.status);
      }

      if (!res.ok) throw new Error(data?.error || 'Conversion failed (HTTP ' + res.status + ')');

      currentHtml = data.brandedHtml;
      currentDocTitle = data.title || title;

      emptyPreviewBox.style.display = 'none';
      previewFrame.style.display = 'block';
      previewFrame.srcdoc = data.brandedHtml;

      previewStatus.textContent = '\u2713 Document Ready (' + paperSelect.value + ')';
      previewStatus.className = 'preview-status-badge success';
      previewActionButtons.style.display = 'flex';

      // Auto scroll to preview on mobile devices
      if (window.innerWidth <= 800) {
        setTimeout(() => {
          document.querySelector('.preview-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    } catch (err) {
      alert('Conversion Error: ' + err.message);
    } finally {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = '<span>\u26A1 Generate Publication PDF</span>';
    }
  }

  // Print & Download
  document.getElementById('btnPrintPdf')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(currentHtml);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => printWin.print(), 350);
    }
  });

  document.getElementById('btnDownloadHtml')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const blob = new Blob([currentHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (currentDocTitle.replace(/[^a-zA-Z0-9_-]/g, '_') || 'document') + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  document.getElementById('btnFullscreen')?.addEventListener('click', () => {
    if (!currentHtml) return;
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(currentHtml);
      win.document.close();
    }
  });
<\/script>`])), maybeRenderHead(), defaultCategory !== "ANY file" ? defaultCategory : "Any File", addAttribute(defaultAccept, "accept"), defaultCategory === "ANY file" ? "ANY file" : defaultCategory + " files", defaultCategory);
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/Converter.astro", void 0);

const $$SeoContentGuide = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="mx-auto max-w-[1600px] px-6 lg:px-8 py-16"> <div class="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-8 sm:p-12 shadow-2xl backdrop-blur-sm"> <!-- Title & Intro --> <div class="max-w-4xl"> <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-bold text-sky-400 mb-4"> <span>📖 Complete Online PDF Guide</span> </div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
Any File to PDF – Free Online File to PDF Converter
</h2> <p class="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
Converting files into PDF should not require complicated software or technical knowledge. <strong>Any File to PDF</strong> is an online file conversion tool designed to make it simple to convert documents, images, presentations, spreadsheets, and other supported files into PDF format.
</p> <p class="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
Whether you need to convert a Word document, JPG image, PNG file, Excel spreadsheet, PowerPoint presentation, text document, or another supported file, our <strong>file to PDF converter</strong> provides a simple way to create PDF files online.
</p> </div> <div class="my-10 border-t border-slate-800"></div> <!-- 3-Step Workflow --> <div> <h3 class="text-xl sm:text-2xl font-bold text-white mb-6">
⚡ How to Convert a File to PDF in 3 Simple Steps
</h3> <div class="grid grid-cols-1 md:grid-cols-3 gap-6"> <div class="rounded-2xl border border-slate-800 bg-slate-950/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 font-black text-lg mb-4">
1
</div> <h4 class="text-base font-bold text-white">1. Upload Your File</h4> <p class="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
Select the file you want to convert and upload it through the converter dropzone. Supports Word, JPG, PNG, Excel, PowerPoint, code, and text files up to 600MB.
</p> </div> <div class="rounded-2xl border border-slate-800 bg-slate-950/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 font-black text-lg mb-4">
2
</div> <h4 class="text-base font-bold text-white">2. Convert & Style</h4> <p class="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
Select your preferred publication template (Academic, Executive, Minimalist, Developer) and click Generate PDF to process the document instantly.
</p> </div> <div class="rounded-2xl border border-slate-800 bg-slate-950/60 p-6"> <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 font-black text-lg mb-4">
3
</div> <h4 class="text-base font-bold text-white">3. Download & Print</h4> <p class="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
Preview the generated PDF in real-time in your browser and click Save as PDF or Download HTML to store and distribute your certified document.
</p> </div> </div> </div> <div class="my-10 border-t border-slate-800"></div> <!-- Supported File Formats Grid --> <div> <h3 class="text-xl sm:text-2xl font-bold text-white mb-6">
📁 Convert Different Files to PDF
</h3> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-sky-400 flex items-center gap-2"> <span>📄</span> Word to PDF (DOC & DOCX)
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert Word documents such as DOC and DOCX files into PDF. Useful for assignments, reports, applications, resumes, and official documents that require preserved layouts.
</p> </div> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-emerald-400 flex items-center gap-2"> <span>🖼️</span> JPG & JPEG to PDF
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert JPG and JPEG images into PDF documents. Perfect for photographs, screenshots, lecture slides, scanned book pages, and multi-page image albums.
</p> </div> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-indigo-400 flex items-center gap-2"> <span>🖼️</span> PNG to PDF
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert PNG images into high-resolution documents while maintaining graphic sharpness, diagrams, and transparent illustrations.
</p> </div> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-amber-400 flex items-center gap-2"> <span>📊</span> Excel & CSV to PDF
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert Excel spreadsheets (XLS, XLSX) and CSV tables into beautifully styled PDF tables with headers, borders, and clean row fills.
</p> </div> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-purple-400 flex items-center gap-2"> <span>💻</span> PowerPoint (PPT & PPTX) to PDF
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert PowerPoint presentations and slide notes into standardized PDF documents for easy distribution, study review, or printing.
</p> </div> <div class="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5"> <h4 class="text-sm font-bold text-rose-400 flex items-center gap-2"> <span>📝</span> Text & Code to PDF
</h4> <p class="mt-2 text-xs text-slate-400 leading-relaxed">
Convert TXT, Markdown, and source code files (.py, .js, .ts, .cpp, .html) into structured PDFs with monospace syntax highlighting blocks.
</p> </div> </div> </div> <div class="my-10 border-t border-slate-800"></div> <!-- Why Convert to PDF --> <div class="grid grid-cols-1 lg:grid-cols-2 gap-8"> <div> <h3 class="text-lg sm:text-xl font-bold text-white mb-3">
🎓 Why Convert Files to PDF?
</h3> <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3">
PDF is one of the most widely used document formats because it preserves the exact appearance, fonts, and layout of your content across all devices and operating systems.
</p> <ul class="space-y-2 text-xs sm:text-sm text-slate-300"> <li class="flex items-center gap-2"><span class="text-sky-400">✓</span> Submit school assignments and academic papers without font errors</li> <li class="flex items-center gap-2"><span class="text-sky-400">✓</span> Share official business proposals, resumes, and executive briefs</li> <li class="flex items-center gap-2"><span class="text-sky-400">✓</span> Print documents with exact pixel-perfect A4 or US Letter page margins</li> <li class="flex items-center gap-2"><span class="text-sky-400">✓</span> Archive research data, spreadsheets, and lecture slide captures</li> </ul> </div> <div> <h3 class="text-lg sm:text-xl font-bold text-white mb-3">
🛡️ Free Online PDF Conversion Without Software
</h3> <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3">
Traditional file conversion often requires bulky desktop software or paid subscriptions. Our web-based tool gives you instant access through any modern browser:
</p> <ul class="space-y-2 text-xs sm:text-sm text-slate-300"> <li class="flex items-center gap-2"><span class="text-emerald-400">✓</span> 100% Free with zero registration or watermarks</li> <li class="flex items-center gap-2"><span class="text-emerald-400">✓</span> Ultra-large file uploads supported up to 600 MB</li> <li class="flex items-center gap-2"><span class="text-emerald-400">✓</span> In-browser real-time A4 interactive preview</li> <li class="flex items-center gap-2"><span class="text-emerald-400">✓</span> Private in-memory processing with automatic file cleanup</li> </ul> </div> </div> </div> </section>`;
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/SeoContentGuide.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$FaqSection = createComponent(($$result, $$props, $$slots) => {
  const faqs = [
    {
      question: "How do I convert any file to PDF online for free?",
      answer: "You can convert any file format (Word DOCX/DOC, Images JPG/PNG/WEBP, Excel/CSV, PowerPoint, Markdown, Code, or Text) to PDF online for free using StudyPdfAI. Simply drag and drop your file into the converter, select your preferred publication template (Academic, Executive, Minimalist, or Developer), and click <strong>Generate Publication PDF</strong> to view and download your instant printable A4 PDF."
    },
    {
      question: "How to convert Word (DOC / DOCX) to PDF without losing formatting?",
      answer: "To convert Word documents to PDF, upload your .docx or .doc file into our universal converter. Our intelligent document parser preserves headings, lists, tables, callout blocks, and structural hierarchy while applying publication-grade CSS typography for crisp A4 printing without layout distortion."
    },
    {
      question: "How to convert JPG, JPEG, PNG, and WEBP images to PDF?",
      answer: "Drag and drop your images, lecture screenshot captures, diagrams, or photos into the converter. StudyPdfAI automatically converts high-resolution images into structured figure cards, centers them for standard A4 or US Letter printing, and embeds them into a certified publication document with custom captions."
    },
    {
      question: "Can I convert Excel (XLS / XLSX) and CSV spreadsheets to PDF?",
      answer: "Yes! Upload your .csv, .tsv, or tabular data to automatically format complex rows and columns into clean, styled publication tables with bold headers, alternating row fills, and responsive cell formatting suitable for executive reports."
    },
    {
      question: "How to convert PowerPoint (PPT / PPTX) slides and lecture notes to PDF?",
      answer: "Upload your PowerPoint slides, presentation notes, or exported frame graphics. The engine automatically formats the visual slides alongside Cornell-style study notes, key takeaways, and definition callouts."
    },
    {
      question: "Is this online PDF converter completely free without registration or watermarks?",
      answer: "Yes, StudyPdfAI is 100% free with no registration required, no credit cards, and zero watermarks. You can generate unlimited certified PDFs, preview them in real time in your browser, and print or export them instantly."
    },
    {
      question: "What is the maximum file size supported by StudyPdfAI?",
      answer: "StudyPdfAI supports ultra-large files up to <strong>600 MB</strong> per upload, making it the ideal free online PDF converter for massive academic textbooks, high-resolution graphic scans, extensive research datasets, and developer repositories."
    },
    {
      question: "Is my document data secure and private?",
      answer: "All document processing and conversions are performed securely in memory with end-to-end TLS encryption. Your files are automatically purged after conversion and are never shared or used for public training."
    }
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer.replace(/<[^>]*>?/gm, "")
      }
    }))
  };
  return renderTemplate(_a || (_a = __template(['<!-- JSON-LD SEO Structured Data for Google Rich Snippets --><script type="application/ld+json">', "<\/script> ", '<section id="faq" class="mx-auto max-w-[1600px] px-6 lg:px-8 py-16"> <div class="text-center mb-12"> <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-bold text-sky-400 mb-3"> <span>\u2753 Frequently Asked Questions</span> </div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">\nFree Online PDF Converter FAQs\n</h2> <p class="mt-3 text-sm text-slate-400 max-w-2xl mx-auto">\nConvert any file to PDF online for free. Convert Word, JPG, PNG, Excel, PowerPoint, images, and documents to PDF quickly without registration.\n</p> </div> <div class="max-w-4xl mx-auto flex flex-col gap-4"> ', " </div> </section> <script>\n  document.querySelectorAll('.faq-toggle').forEach(button => {\n    button.addEventListener('click', () => {\n      const item = button.closest('.faq-item');\n      const content = item.querySelector('.faq-content');\n      const icon = item.querySelector('.faq-icon');\n      const isOpen = content.style.display === 'block';\n\n      // Close all other FAQs\n      document.querySelectorAll('.faq-content').forEach(c => c.style.display = 'none');\n      document.querySelectorAll('.faq-icon').forEach(i => { i.textContent = '+'; i.style.transform = 'rotate(0deg)'; });\n      document.querySelectorAll('.faq-item').forEach(it => it.classList.remove('border-sky-500/50', 'bg-sky-500/5'));\n\n      if (!isOpen) {\n        content.style.display = 'block';\n        icon.textContent = '\u2212';\n        icon.style.transform = 'rotate(180deg)';\n        item.classList.add('border-sky-500/50', 'bg-sky-500/5');\n      }\n    });\n  });\n<\/script>"])), unescapeHTML(JSON.stringify(faqJsonLd)), maybeRenderHead(), faqs.map((faq, index) => renderTemplate`<div class="faq-item rounded-xl border border-slate-800 bg-slate-900/60 transition overflow-hidden shadow-md"> <button type="button" class="faq-toggle flex w-full items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-white hover:text-sky-400 transition" aria-expanded="false"> <span class="flex items-center gap-3"> <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-xs font-mono font-bold text-sky-400"> ${index + 1} </span> <span>${faq.question}</span> </span> <span class="faq-icon ml-4 shrink-0 text-slate-400 text-lg transition-transform duration-200">
+
</span> </button> <div class="faq-content hidden px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/50"> <p>${unescapeHTML(faq.answer)}</p> </div> </div>`));
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/FaqSection.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer class="border-t border-emerald-500/30 bg-black py-10 px-6 text-center text-xs font-mono text-emerald-500"> <div class="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4"> <div class="flex items-center gap-2 font-bold text-emerald-400"> <span class="text-lg">⚡</span> <span>StudyPdfAI</span> <span class="rounded border border-red-500/40 bg-red-500/10 px-2 py-0.5 text-[10px] font-bold text-red-400">GLITCH 303</span> <span class="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">BY 7XDARK</span> </div> <div class="text-slate-400 text-[11px]">
SYSTEM ARCHITECTURE & PROTOCOLS DESIGNED BY <strong class="text-emerald-400 font-bold">7XDARK ./ GLITCH 303</strong> • 600MB ENGINE READY
</div> <div class="text-emerald-600 text-[11px]">
© 2026 7XDARK // GLITCH 303. ALL RIGHTS RESERVED.
</div> </div> </footer>`;
}, "C:/Users/123/Desktop/old memory/pdfforge/src/components/Footer.astro", void 0);

export { $$Layout as $, $$Navbar as a, $$Converter as b, $$SeoContentGuide as c, $$FaqSection as d, $$Footer as e };
