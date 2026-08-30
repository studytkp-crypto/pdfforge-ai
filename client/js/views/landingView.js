/**
 * StudyPdfAI — Universal 'Any File to PDF' Converter Interface
 * Remake: Streamlined, dedicated document-to-PDF conversion engine.
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class ConverterView {
  constructor(container) {
    this.container = container;
    this.currentHtml = null;
    this.currentDocId = null;
    this.currentTitle = 'Knowledge Document';
    this.selectedFile = null;
    this.activeTab = 'file'; // 'file' | 'text'
    this.selectedTemplate = 'academic';
    this.selectedPaperSize = 'A4';
    this.selectedAccent = '#0284c7';
    this.showSeal = true;
    this.showPageNumbers = true;
  }

  render() {
    this.container.innerHTML = `
      <div class="converter-app-container">
        <!-- Top Navigation -->
        <header class="converter-navbar">
          <div class="nav-brand-section">
            <div class="nav-logo-icon">
              ${Icons.document}
            </div>
            <div class="nav-brand-title">
              <span class="brand-name">StudyPdfAI</span>
              <span class="brand-tag">Any File to PDF</span>
            </div>
          </div>

          <div class="nav-actions-section">
            <span class="status-pill">
              <span class="status-dot"></span> 600MB Engine Ready
            </span>
            <button class="btn btn-ghost btn-sm" id="btnThemeToggle" title="Toggle Dark/Light Mode">
              🌓 Theme
            </button>
          </div>
        </header>

        <!-- Main Workspace -->
        <main class="converter-workspace">
          
          <!-- Left: Input & Customization Panel -->
          <section class="converter-panel input-panel">
            <div class="panel-header">
              <h2>📄 Convert to Publication PDF</h2>
              <p class="panel-subtitle">Transform Word, Images, PDF, Markdown, CSV, Code, or Text into certified PDFs.</p>
            </div>

            <!-- Input Tabs -->
            <div class="converter-tabs">
              <button class="conv-tab active" data-tab="file" id="tabModeFile">
                📁 Upload Any File
              </button>
              <button class="conv-tab" data-tab="text" id="tabModeText">
                ✍️ Type / Paste Text & Code
              </button>
            </div>

            <form id="converterForm" class="converter-form">
              
              <!-- Tab 1: File Dropzone -->
              <div id="sectionFileDrop" class="tab-pane active">
                <div class="dropzone" id="fileDropzone">
                  <input type="file" id="filePicker" class="file-input-hidden" accept=".pdf,.docx,.doc,.txt,.md,.markdown,.csv,.tsv,.json,.js,.ts,.py,.java,.cpp,.c,.html,.css,.sql,.sh,.yml,.yaml,.png,.jpg,.jpeg,.webp,.svg,.gif,.bmp">
                  <div class="dropzone-content">
                    <div class="dropzone-icon">${Icons.upload}</div>
                    <div class="dropzone-title">Drag & Drop <strong>ANY file</strong> here, or <span class="text-primary">browse</span></div>
                    <div class="dropzone-sub">Supports DOCX, PDF, Images (PNG/JPG), TXT, Markdown, CSV, Code (up to 600MB)</div>
                  </div>
                </div>
                <div id="selectedFileInfo" class="selected-file-badge" style="display: none;">
                  <div class="file-meta">
                    <span class="file-name-txt" id="selectedFileName">filename.docx</span>
                    <span class="file-size-txt" id="selectedFileSize">0 KB</span>
                  </div>
                  <button type="button" class="btn-clear-file" id="btnClearFile" title="Remove file">✕</button>
                </div>
              </div>

              <!-- Tab 2: Direct Text / Code Editor -->
              <div id="sectionTextEditor" class="tab-pane" style="display: none;">
                <div class="text-editor-wrapper">
                  <textarea id="textEditorInput" class="code-textarea" placeholder="Paste study notes, article, markdown (# Headings, - Lists), code snippets, or CSV tables here..." rows="8"></textarea>
                  <div class="editor-quick-templates">
                    <span style="font-size: 11px; color: var(--text-secondary);">Quick Samples:</span>
                    <button type="button" class="btn-sample-chip" id="btnSampleStudyGuide">🎓 Study Notes</button>
                    <button type="button" class="btn-sample-chip" id="btnSampleReport">💼 Executive Brief</button>
                    <button type="button" class="btn-sample-chip" id="btnSampleCode">💻 Code Snippet</button>
                  </div>
                </div>
              </div>

              <!-- Title & Author Row -->
              <div class="form-group-row">
                <div class="form-group flex-1">
                  <label>Document Title</label>
                  <input type="text" id="inputDocTitle" class="input-field" placeholder="e.g. Master Study Guide">
                </div>
                <div class="form-group flex-1">
                  <label>Author / Source</label>
                  <input type="text" id="inputDocAuthor" class="input-field" placeholder="e.g. Academic Research Team">
                </div>
              </div>

              <!-- Style Template Grid -->
              <div class="form-group">
                <label>Publication Style Template</label>
                <div class="template-grid">
                  <div class="template-card active" data-template="academic">
                    <div class="tmpl-icon">🎓</div>
                    <div class="tmpl-info">
                      <div class="tmpl-name">Academic & Study Guide</div>
                      <div class="tmpl-desc">Cornell notes, takeaways, definitions & badges</div>
                    </div>
                  </div>
                  <div class="template-card" data-template="executive">
                    <div class="tmpl-icon">💼</div>
                    <div class="tmpl-info">
                      <div class="tmpl-name">Executive Report</div>
                      <div class="tmpl-desc">Corporate header, verified doc ID & metadata grid</div>
                    </div>
                  </div>
                  <div class="template-card" data-template="minimal">
                    <div class="tmpl-icon">📄</div>
                    <div class="tmpl-info">
                      <div class="tmpl-name">Minimalist Clean</div>
                      <div class="tmpl-desc">High-readability typography & clean margins</div>
                    </div>
                  </div>
                  <div class="template-card" data-template="developer">
                    <div class="tmpl-icon">💻</div>
                    <div class="tmpl-info">
                      <div class="tmpl-name">Developer Sheet</div>
                      <div class="tmpl-desc">Monospace typography & syntax highlight blocks</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Customization Row: Paper, Accent & Toggles -->
              <div class="customization-row">
                <div class="form-group">
                  <label>Paper Format</label>
                  <select id="selectPaperSize" class="input-field select-field">
                    <option value="A4" selected>A4 (Standard 210 x 297 mm)</option>
                    <option value="Letter">US Letter (8.5 x 11 in)</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Accent Palette</label>
                  <div class="color-picker-row">
                    <button type="button" class="color-dot active" data-color="#0284c7" style="background: #0284c7;" title="Ocean Blue"></button>
                    <button type="button" class="color-dot" data-color="#10b981" style="background: #10b981;" title="Emerald Green"></button>
                    <button type="button" class="color-dot" data-color="#6366f1" style="background: #6366f1;" title="Indigo"></button>
                    <button type="button" class="color-dot" data-color="#f59e0b" style="background: #f59e0b;" title="Amber"></button>
                    <button type="button" class="color-dot" data-color="#ef4444" style="background: #ef4444;" title="Crimson"></button>
                    <button type="button" class="color-dot" data-color="#334155" style="background: #334155;" title="Dark Slate"></button>
                  </div>
                </div>

                <div class="form-group-toggles">
                  <label class="checkbox-label">
                    <input type="checkbox" id="checkShowSeal" checked>
                    <span>Verification Seal</span>
                  </label>
                  <label class="checkbox-label">
                    <input type="checkbox" id="checkShowPageNums" checked>
                    <span>Page Numbers</span>
                  </label>
                </div>
              </div>

              <!-- Action Convert Button -->
              <button type="submit" class="btn-convert-primary" id="btnSubmitConvert">
                <span class="btn-txt">⚡ Generate Publication PDF</span>
              </button>
            </form>
          </section>

          <!-- Right: Real-Time Preview & PDF Print Actions -->
          <section class="converter-panel preview-panel">
            <div class="preview-topbar">
              <div class="preview-status">
                <span class="badge-ready" id="previewBadge">Ready for Conversion</span>
                <span class="preview-meta-txt" id="previewDocId"></span>
              </div>

              <div class="preview-action-buttons" id="previewActions" style="display: none;">
                <button class="btn-action-primary" id="btnPrintPdf" title="Open Browser Print & Save as PDF">
                  🖨️ Save as PDF
                </button>
                <button class="btn-action-secondary" id="btnDownloadHtml" title="Download Standalone Document HTML">
                  📥 HTML
                </button>
                <button class="btn-action-secondary" id="btnFullscreen" title="View Document Fullscreen">
                  ⛶ Fullscreen
                </button>
              </div>
            </div>

            <!-- Interactive Document Preview Iframe -->
            <div class="preview-stage" id="previewStage">
              <div class="empty-stage-placeholder" id="emptyPreviewPlaceholder">
                <div class="placeholder-graphic">${Icons.document}</div>
                <h3>Interactive PDF Live Preview</h3>
                <p>Upload any file or type notes on the left to see your formatted publication-grade PDF live here.</p>
                <div class="supported-formats-pills">
                  <span>.DOCX</span> <span>.PDF</span> <span>.PNG / .JPG</span> <span>.TXT</span> <span>.MD</span> <span>.CSV</span> <span>.JSON</span> <span>.JS / .PY</span>
                </div>
              </div>
              <iframe id="pdfPreviewIframe" class="preview-iframe" style="display: none;"></iframe>
            </div>
          </section>

        </main>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    // Theme toggle
    const themeBtn = this.container.querySelector('#btnThemeToggle');
    themeBtn?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('studypdf_theme', next);
    });

    // Tab Switching
    const tabFile = this.container.querySelector('#tabModeFile');
    const tabText = this.container.querySelector('#tabModeText');
    const secFile = this.container.querySelector('#sectionFileDrop');
    const secText = this.container.querySelector('#sectionTextEditor');

    tabFile?.addEventListener('click', () => {
      this.activeTab = 'file';
      tabFile.classList.add('active');
      tabText.classList.remove('active');
      secFile.style.display = 'block';
      secText.style.display = 'none';
    });

    tabText?.addEventListener('click', () => {
      this.activeTab = 'text';
      tabText.classList.add('active');
      tabFile.classList.remove('active');
      secFile.style.display = 'none';
      secText.style.display = 'block';
    });

    // File Dropzone Handling
    const dropzone = this.container.querySelector('#fileDropzone');
    const filePicker = this.container.querySelector('#filePicker');
    const fileInfo = this.container.querySelector('#selectedFileInfo');
    const fileNameTxt = this.container.querySelector('#selectedFileName');
    const fileSizeTxt = this.container.querySelector('#selectedFileSize');
    const clearBtn = this.container.querySelector('#btnClearFile');
    const titleInput = this.container.querySelector('#inputDocTitle');

    dropzone?.addEventListener('click', () => filePicker.click());

    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });

    dropzone?.addEventListener('dragleave', () => {
      dropzone.classList.remove('drag-over');
    });

    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.handleFileSelected(e.dataTransfer.files[0], fileInfo, fileNameTxt, fileSizeTxt, titleInput);
      }
    });

    filePicker?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        this.handleFileSelected(e.target.files[0], fileInfo, fileNameTxt, fileSizeTxt, titleInput);
      }
    });

    clearBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.selectedFile = null;
      filePicker.value = '';
      fileInfo.style.display = 'none';
      dropzone.style.display = 'block';
    });

    // Template Cards Selection
    const templateCards = this.container.querySelectorAll('.template-card');
    templateCards.forEach(card => {
      card.addEventListener('click', () => {
        templateCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        this.selectedTemplate = card.getAttribute('data-template');
        if (this.currentHtml) {
          this.triggerConversion();
        }
      });
    });

    // Accent Color Palette Selection
    const colorDots = this.container.querySelectorAll('.color-dot');
    colorDots.forEach(dot => {
      dot.addEventListener('click', () => {
        colorDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        this.selectedAccent = dot.getAttribute('data-color');
        if (this.currentHtml) {
          this.triggerConversion();
        }
      });
    });

    // Paper Size Change
    const selectPaper = this.container.querySelector('#selectPaperSize');
    selectPaper?.addEventListener('change', (e) => {
      this.selectedPaperSize = e.target.value;
      if (this.currentHtml) {
        this.triggerConversion();
      }
    });

    // Quick Sample Buttons
    const textEditor = this.container.querySelector('#textEditorInput');
    this.container.querySelector('#btnSampleStudyGuide')?.addEventListener('click', () => {
      titleInput.value = 'Quantum Physics & Relativity Master Study Guide';
      textEditor.value = sampleStudyGuideText;
    });
    this.container.querySelector('#btnSampleReport')?.addEventListener('click', () => {
      titleInput.value = 'Q3 Engineering Architecture & Cloud Performance Report';
      textEditor.value = sampleReportText;
    });
    this.container.querySelector('#btnSampleCode')?.addEventListener('click', () => {
      titleInput.value = 'Distributed System Cache Architecture';
      textEditor.value = sampleCodeText;
    });

    // Form Submit Conversion
    const form = this.container.querySelector('#converterForm');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.triggerConversion();
    });

    // Action Buttons
    this.container.querySelector('#btnPrintPdf')?.addEventListener('click', () => {
      this.printCurrentPdf();
    });

    this.container.querySelector('#btnDownloadHtml')?.addEventListener('click', () => {
      this.downloadCurrentHtml();
    });

    this.container.querySelector('#btnFullscreen')?.addEventListener('click', () => {
      this.openFullscreen();
    });
  }

  handleFileSelected(file, fileInfo, fileNameTxt, fileSizeTxt, titleInput) {
    this.selectedFile = file;
    fileNameTxt.textContent = file.name;
    fileSizeTxt.textContent = this.formatFileSize(file.size);
    fileInfo.style.display = 'flex';
    
    if (!titleInput.value || titleInput.value.trim() === '') {
      const nameWithoutExt = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      titleInput.value = nameWithoutExt.replace(/[-_]/g, ' ');
    }
  }

  formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  async triggerConversion() {
    const submitBtn = this.container.querySelector('#btnSubmitConvert');
    const titleInput = this.container.querySelector('#inputDocTitle');
    const authorInput = this.container.querySelector('#inputDocAuthor');
    const textEditor = this.container.querySelector('#textEditorInput');
    const checkSeal = this.container.querySelector('#checkShowSeal');
    const checkPageNums = this.container.querySelector('#checkShowPageNums');

    const iframe = this.container.querySelector('#pdfPreviewIframe');
    const placeholder = this.container.querySelector('#emptyPreviewPlaceholder');
    const previewBadge = this.container.querySelector('#previewBadge');
    const previewDocId = this.container.querySelector('#previewDocId');
    const previewActions = this.container.querySelector('#previewActions');

    const title = titleInput.value.trim() || (this.selectedFile ? this.selectedFile.name : 'Knowledge Document');
    const author = authorInput.value.trim() || 'Author';
    const textContent = textEditor.value.trim();

    if (this.activeTab === 'file' && !this.selectedFile && !textContent) {
      alert('Please select a file or enter text to convert.');
      return;
    }

    if (this.activeTab === 'text' && !textContent) {
      alert('Please enter or paste text content to convert.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Generating PDF...';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('template', this.selectedTemplate);
    formData.append('paperSize', this.selectedPaperSize);
    formData.append('accentColor', this.selectedAccent);
    formData.append('showSeal', checkSeal.checked);
    formData.append('showPageNumbers', checkPageNums.checked);

    if (this.activeTab === 'file' && this.selectedFile) {
      formData.append('file', this.selectedFile);
    }
    if (textContent) {
      formData.append('content', textContent);
    }

    try {
      const res = await APIClient.request('/convert/to-branded-pdf', {
        method: 'POST',
        body: formData
      });

      this.currentHtml = res.brandedHtml;
      this.currentDocId = res.documentId;
      this.currentTitle = res.title;

      // Update Preview Frame
      placeholder.style.display = 'none';
      iframe.style.display = 'block';
      iframe.srcdoc = res.brandedHtml;

      previewBadge.textContent = '✓ Document Ready (' + this.selectedPaperSize + ')';
      previewBadge.className = 'badge-ready success';
      previewDocId.textContent = 'ID: ' + res.documentId;
      previewActions.style.display = 'flex';

    } catch (err) {
      alert('Conversion Error: ' + err.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span class="btn-txt">⚡ Generate Publication PDF</span>';
    }
  }

  printCurrentPdf() {
    if (!this.currentHtml) return;
    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.write(this.currentHtml);
      printWin.document.close();
      printWin.focus();
      setTimeout(() => printWin.print(), 350);
    } else {
      const iframe = this.container.querySelector('#pdfPreviewIframe');
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.print();
      }
    }
  }

  downloadCurrentHtml() {
    if (!this.currentHtml) return;
    const blob = new Blob([this.currentHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (this.currentTitle.replace(/[^a-zA-Z0-9_-]/g, '_') || 'document') + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  openFullscreen() {
    if (!this.currentHtml) return;
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(this.currentHtml);
      win.document.close();
    }
  }
}

export const LandingView = ConverterView;

// Sample Templates
const sampleStudyGuideText = `# Section 1: Introduction to Special Relativity

Definition: Special relativity is a physical theory regarding the relationship between space and time published by Albert Einstein in 1905.

Key Takeaway: The speed of light in a vacuum is universal, constant, and independent of the motion of the light source or observer (c = 3 x 10^8 m/s).

## Core Principles & Postulates
- The laws of physics are invariant (identical) in all inertial frames of reference.
- The speed of light in vacuum is identical for all observers regardless of velocity.
- Mass and energy are equivalent via E = mc^2.

Warning: Classical Newtonian mechanics breaks down completely when velocities approach the speed of light.

# Section 2: Relativistic Time Dilation & Length Contraction

Definition: Time dilation describes how time moves slower for an object moving relative to an observer at rest.

| Velocity (% of c) | Lorentz Factor (γ) | Time Dilation Factor |
| 10% | 1.005 | +0.5% |
| 50% | 1.155 | +15.5% |
| 90% | 2.294 | +129.4% |
| 99% | 7.089 | +608.9% |

Takeaway: High-speed space flight causes significant relativistic time differences between astronauts and Earth observers.`;

const sampleReportText = `# Executive Summary: Enterprise Architecture Overhaul

Definition: High-availability distributed architecture ensures zero downtime across cloud clusters with redundant failover zones.

Key Takeaway: Moving from monolithic infrastructure to containerized microservices achieved a 99.99% uptime SLA and lowered compute costs by 34%.

# Section 1: Core System Benchmarks

| Metric | Legacy System | Remade Architecture | Improvement |
| API Response Time (p99) | 840 ms | 42 ms | 20x Faster |
| Peak Concurrent Requests | 1,200 req/s | 65,000 req/s | 54x Increase |
| Cloud Hosting Cost | $12,400/mo | $8,180/mo | -34% Savings |

Takeaway: The new caching architecture and optimized payload processing eliminated database bottlenecks.`;

const sampleCodeText = `# Distributed Cache Management Service

Definition: A multi-tier cache prevents database overload by storing hot in-memory keys in Redis and local memory.

```javascript
import Redis from 'ioredis';

export class CacheEngine {
  constructor() {
    this.redis = new Redis(process.env.REDIS_URL);
    this.localCache = new Map();
  }

  async get(key) {
    if (this.localCache.has(key)) {
      return this.localCache.get(key);
    }
    const val = await this.redis.get(key);
    if (val) this.localCache.set(key, JSON.parse(val));
    return val ? JSON.parse(val) : null;
  }
}
```

Key Takeaway: Two-layer in-memory caching ensures sub-millisecond latency for hot queries.`;
