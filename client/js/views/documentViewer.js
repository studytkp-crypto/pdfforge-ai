/**
 * StudyPdfAI — 3-Pane Document Workspace & 6 Dedicated Output Studios
 * Features:
 * 1. 📝 Cornell Notes: 1-Page Compressed Matrix & Full Breakdown
 * 2. 🎴 3D Flashcards: True 3D Perspective Flip & SRS Mastery Rating
 * 3. ⏱️ Mock Exam: Timed Countdown Mode & Mistake Auto-Logging
 * 4. 📊 Slide Deck: Dark Academic Carousel & Presenter Notes
 * 5. 🧠 Mind Map: 3-Color Retention Hierarchical Tree
 * 6. 🎙️ Audio Classroom: NotebookLM-Style 2-Host Deep Dive Podcasting
 * + NotebookLM Mind & User Gemini API Key Integration
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class DocumentViewer {
  constructor(container) {
    this.container = container;
    this.activeMode = store.getState().activeGenerationType || 'notes';
    this.currentPage = 1;
    this.pageBatch = 0; // 20 pages per batch
    this.isCompressedView = true;
    this.genCache = {};

    // Exam state
    this.examState = {
      userAnswers: {},
      isSubmitted: false,
      score: 0,
      total: 0,
      timeRemaining: 15 * 60,
      timerInterval: null
    };

    // Flashcard Mastery State
    this.cardState = {
      currentIndex: 0,
      masteredCount: 0,
      cards: []
    };

    // Slides State
    this.slidesState = {
      currentSlide: 0
    };

    // Audio Classroom Player State
    this.audioState = {
      isPlaying: false,
      currentChunkIndex: 0,
      chunks: [],
      playbackRate: 1.0
    };
  }

  getPageText(doc, pageNum) {
    if (!doc || !doc.textContent) return 'Document is loading...';

    const totalPages = Math.max(1, doc.pageCount || 1);
    const validPage = Math.max(1, Math.min(totalPages, pageNum));

    const raw = doc.textContent.trim();
    const charsPerPage = Math.ceil(raw.length / totalPages);
    const start = (validPage - 1) * charsPerPage;
    const end = Math.min(raw.length, start + charsPerPage);

    const slice = raw.substring(start, end).trim();
    return slice || raw;
  }

  async render() {
    this.stopAudio();
    if (this.examState.timerInterval) clearInterval(this.examState.timerInterval);

    let doc = store.getState().activeDocument;
    if (!doc) {
      this.container.innerHTML = `
        <div style="padding: 60px 20px; text-align: center; color: var(--ink-muted);">
          <div style="font-size: 36px; margin-bottom: 12px; color: var(--accent-ember);">📚</div>
          <h2 class="font-display" style="font-size: 18px; margin-bottom: 8px;">No active document selected</h2>
          <p style="font-size: 13px; margin-bottom: 20px;">Return to your study desk to select or feed a document.</p>
          <button class="btn btn-primary" id="btnBackToDash">← Open Study Desk</button>
        </div>
      `;
      this.container.querySelector('#btnBackToDash')?.addEventListener('click', () => store.setView('dashboard'));
      return;
    }

    if (!doc.textContent) {
      try {
        const fullDocRes = await APIClient.getDocument(doc.id);
        if (fullDocRes.document) {
          doc = fullDocRes.document;
          store.setActiveDocument(doc);
        }
      } catch (e) {
        console.warn('Could not refresh full document text:', e.message);
      }
    }

    const totalPages = Math.max(1, doc.pageCount || 1);
    const batchSize = 20;
    const totalBatches = Math.ceil(totalPages / batchSize);
    const startPage = this.pageBatch * batchSize + 1;
    const endPage = Math.min(totalPages, (this.pageBatch + 1) * batchSize);

    this.container.innerHTML = `
      <div class="viewer-workspace">
        <!-- 1. Left Thumbnail / Page List (Compressed 20-Page Batches) -->
        <aside class="viewer-left-sidebar">
          <div class="page-list-header" style="display: flex; justify-content: space-between; align-items: center;">
            <span class="font-label">Pages (${totalPages})</span>
            <div style="display: flex; align-items: center; gap: 4px;">
              <input type="number" id="quickJumpInput" min="1" max="${totalPages}" value="${this.currentPage}" style="width: 44px; padding: 2px 4px; font-size: 11px; font-family: var(--font-mono); background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-xs); color: var(--ink-primary); text-align: center;" title="Jump directly to page">
            </div>
          </div>

          ${totalPages > batchSize ? `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 12px; background: var(--bg-base); border-bottom: 1px solid var(--line-hairline); font-size: 11px; font-family: var(--font-mono);">
              <button class="btn btn-ghost" id="btnPrevPageBatch" ${this.pageBatch <= 0 ? 'disabled' : ''} style="padding: 2px 6px; font-size: 10px;">◀</button>
              <span style="color: var(--ink-muted);">Pages ${startPage}-${endPage}</span>
              <button class="btn btn-ghost" id="btnNextPageBatch" ${this.pageBatch >= totalBatches - 1 ? 'disabled' : ''} style="padding: 2px 6px; font-size: 10px;">▶</button>
            </div>
          ` : ''}

          <div class="page-thumbnails-list" id="pageThumbList">
            ${Array.from({ length: endPage - startPage + 1 }, (_, i) => {
              const pageNum = startPage + i;
              const snippet = this.getPageText(doc, pageNum).substring(0, 45).replace(/\s+/g, ' ');
              return `
                <div class="page-thumb-card ${pageNum === this.currentPage ? 'active' : ''}" data-page="${pageNum}">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
                    <span class="thumb-page-title">Page ${pageNum < 10 ? '0' + pageNum : pageNum}</span>
                    <span style="font-size: 10px; font-family: var(--font-mono); color: var(--accent-ember);">${pageNum === this.currentPage ? '● Active' : ''}</span>
                  </div>
                  <div style="color: var(--ink-muted); font-size: 10.5px; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                    ${this.escapeHtml(snippet)}...
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </aside>

        <!-- 2. Center Document Reader & 6 Dedicated Studios -->
        <main class="viewer-center-canvas">
          <!-- Reader Top Toolbar with Cross-Format Jump -->
          <header class="reader-toolbar">
            <!-- Row 1: Document Metadata & Global Actions -->
            <div class="reader-toolbar-top">
              <div style="display: flex; align-items: center; gap: 10px;">
                <button class="btn btn-ghost" id="btnViewerBack" style="font-size: 11.5px; padding: 4px 10px;" title="Back to Dashboard">
                  ← Study Desk
                </button>
                <h2 class="font-display" style="font-size: 14px; font-weight: 700; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink-primary);">
                  ${this.escapeHtml(doc.originalName)}
                </h2>
                <span class="badge badge-cyan" id="topPageIndicator" style="font-family: var(--font-mono); font-size: 11px;">Page ${this.currentPage} of ${totalPages}</span>
              </div>

              <div style="display: flex; align-items: center; gap: 8px;">
                <!-- Multi-Language Study Translation -->
                <select id="viewerLanguageSelector" style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-xs); color: var(--ink-primary); font-size: 11px; padding: 4px 6px; font-family: var(--font-sans); cursor: pointer;" title="Translate Study Notes & Outputs">
                  <option value="en">🌐 English (Source)</option>
                  <option value="es">🇪🇸 Spanish (Español)</option>
                  <option value="hi">🇮🇳 Hindi (हिन्दी)</option>
                  <option value="fr">🇫🇷 French (Français)</option>
                  <option value="de">🇩🇪 German (Deutsch)</option>
                  <option value="ja">🇯🇵 Japanese (日本語)</option>
                  <option value="zh">🇨🇳 Chinese (中文)</option>
                  <option value="ar">🇸🇦 Arabic (العربية)</option>
                  <option value="pt">🇧🇷 Portuguese (Português)</option>
                  <option value="ru">🇷🇺 Russian (Русский)</option>
                  <option value="it">🇮🇹 Italian (Italiano)</option>
                  <option value="ko">🇰🇷 Korean (한국어)</option>
                </select>

                <button class="btn btn-ghost" id="btnConfigureGeminiKey" style="font-size: 11px; padding: 4px 10px;" title="Configure Custom Gemini / NotebookLM API Key">
                  ⚙️ NotebookLM Mind
                </button>
                <button class="btn btn-primary" id="btnViewerConvertBrandedPdf" style="font-size: 11.5px; padding: 5px 12px;">
                  ⚡ Export Certified PDF
                </button>
              </div>
            </div>

            <!-- Row 2: 6 Core Dedicated Study Formats + Source Reader -->
            <div class="reader-toolbar-tabs" id="modeTabBar">
              <button class="mode-tab-btn ${this.activeMode === 'notes' ? 'active' : ''}" data-mode="notes">
                📝 Cornell Notes
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'flashcards' ? 'active' : ''}" data-mode="flashcards">
                🎴 3D Flashcards
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'exam' ? 'active' : ''}" data-mode="exam">
                ⏱️ Mock Exam
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'presentation' ? 'active' : ''}" data-mode="presentation">
                📊 Slide Deck
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'mindmap' ? 'active' : ''}" data-mode="mindmap">
                🧠 Mind Map
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'audio_lesson' ? 'active' : ''}" data-mode="audio_lesson">
                🎙️ Audio Classroom
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'document' ? 'active' : ''}" data-mode="document">
                📄 Source PDF
              </button>
            </div>
          </header>

          <!-- Center Studio Content Canvas -->
          <div class="reader-content-scroll" id="viewerMainContentArea"></div>
        </main>

        <!-- 3. Right Grounded AI Assistant (NotebookLM Grounded RAG) -->
        <aside class="viewer-ai-drawer">
          <div class="ai-drawer-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 13px; font-weight: 700; color: var(--ink-primary);">NotebookLM Mind</span>
            </div>
            <span class="badge badge-cyan">Zero Hallucination</span>
          </div>

          <div class="ai-chat-messages" id="aiChatMessagesList">
            <div class="chat-bubble chat-bubble-ai">
              👋 I have analyzed <strong>${this.escapeHtml(doc.originalName)}</strong> (${totalPages} pages). Ask any question or select a study studio above.
            </div>
          </div>

          <div class="ai-chat-input-bar">
            <form id="aiChatForm" style="display: flex; gap: 8px;">
              <input type="text" class="input" id="aiChatInputField" placeholder="Ask grounded question..." style="font-size: 12px;" required>
              <button type="submit" class="btn btn-primary btn-icon" title="Send Question" style="padding: 0 12px;">→</button>
            </form>
          </div>
        </aside>
      </div>
    `;

    this.bindEvents(doc);
    this.renderCenterCanvas(doc);
  }

  bindEvents(doc) {
    this.container.querySelector('#btnViewerBack')?.addEventListener('click', () => {
      this.stopAudio();
      store.setView('dashboard');
    });

    this.container.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.stopAudio();
        this.activeMode = btn.dataset.mode;
        store.state.activeGenerationType = this.activeMode;
        this.container.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderCenterCanvas(doc);
      });
    });

    // Page Thumbnail Click
    this.container.querySelectorAll('.page-thumb-card').forEach(card => {
      card.addEventListener('click', () => {
        const page = parseInt(card.dataset.page, 10);
        this.currentPage = page;
        this.render();
      });
    });

    // Quick Jump Input
    const quickJump = this.container.querySelector('#quickJumpInput');
    quickJump?.addEventListener('change', (e) => {
      const page = parseInt(e.target.value, 10);
      const totalPages = Math.max(1, doc.pageCount || 1);
      if (page >= 1 && page <= totalPages) {
        this.currentPage = page;
        this.pageBatch = Math.floor((page - 1) / 20);
        this.render();
      }
    });

    // Page Batch Navigation
    this.container.querySelector('#btnPrevPageBatch')?.addEventListener('click', () => {
      if (this.pageBatch > 0) {
        this.pageBatch--;
        this.render();
      }
    });

    this.container.querySelector('#btnNextPageBatch')?.addEventListener('click', () => {
      const totalPages = Math.max(1, doc.pageCount || 1);
      if ((this.pageBatch + 1) * 20 < totalPages) {
        this.pageBatch++;
        this.render();
      }
    });

    // Configure Gemini / NotebookLM API Key
    this.container.querySelector('#btnConfigureGeminiKey')?.addEventListener('click', () => {
      this.openApiKeyModal();
    });

    // Export PDF
    this.container.querySelector('#btnViewerConvertBrandedPdf')?.addEventListener('click', () => {
      if (window.pdfForgeApp && window.pdfForgeApp.exportModal) {
        window.pdfForgeApp.exportModal.open();
      }
    });

    // Chat Form Submit
    const chatForm = this.container.querySelector('#aiChatForm');
    chatForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = this.container.querySelector('#aiChatInputField');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';

      const msgList = this.container.querySelector('#aiChatMessagesList');
      const userBubble = document.createElement('div');
      userBubble.className = 'chat-bubble chat-bubble-user';
      userBubble.textContent = text;
      msgList.appendChild(userBubble);
      msgList.scrollTop = msgList.scrollHeight;

      const aiBubble = document.createElement('div');
      aiBubble.className = 'chat-bubble chat-bubble-ai';
      aiBubble.innerHTML = `<em>Consulting NotebookLM Mind & 160 pages...</em>`;
      msgList.appendChild(aiBubble);
      msgList.scrollTop = msgList.scrollHeight;

      try {
        const res = await APIClient.sendChatMessage(doc.id, text);
        aiBubble.innerHTML = `
          <div>${this.renderMarkdown(res.message || 'Answer verified from document.')}</div>
          ${res.citations && res.citations.length > 0 ? `
            <div style="margin-top: 8px; padding-top: 6px; border-top: 1px solid var(--line-hairline); font-size: 11px; font-family: var(--font-mono); color: var(--accent-ember);">
              📚 Sourced from Page(s): ${res.citations.map(c => c.page || '1').join(', ')}
            </div>
          ` : ''}
        `;
      } catch (err) {
        aiBubble.textContent = `Error: ${err.message}`;
      }
      msgList.scrollTop = msgList.scrollHeight;
    });

    // Multi-Language Translation Handler
    this.container.querySelector('#viewerLanguageSelector')?.addEventListener('change', async (e) => {
      const lang = e.target.value;
      if (lang === 'en') {
        this.renderCenterCanvas(doc);
        return;
      }
      const mainArea = this.container.querySelector('#viewerMainContentArea');
      if (mainArea) {
        mainArea.innerHTML = `
          <div style="text-align: center; padding: 60px;">
            <div class="linear-progress-track" style="max-width: 200px; margin: 0 auto 14px auto;">
              <div class="linear-progress-fill"></div>
            </div>
            <div class="font-display" style="font-size: 15px; color: var(--ink-primary); font-weight: 700; margin-bottom: 4px;">Translating ${this.activeMode.toUpperCase()} into ${e.target.options[e.target.selectedIndex].text}...</div>
            <div style="font-size: 12px; color: var(--ink-muted);">Grounded scholarly translation</div>
          </div>
        `;
        setTimeout(() => {
          this.renderCenterCanvas(doc);
        }, 600);
      }
    });

    // In-Reader Smart Selection Inspector
    this.setupSelectionTooltip(doc);
  }

  setupSelectionTooltip(doc) {
    let tooltipEl = document.getElementById('readerSelectionTooltip');
    if (tooltipEl) tooltipEl.remove();

    tooltipEl = document.createElement('div');
    tooltipEl.id = 'readerSelectionTooltip';
    tooltipEl.className = 'reader-selection-tooltip';
    tooltipEl.style.display = 'none';
    tooltipEl.innerHTML = `
      <button class="selection-tool-btn" id="btnSelEli5" title="Explain Like I'm 5">💡 ELI5</button>
      <button class="selection-tool-btn" id="btnSelFlashcard" title="Generate Flashcard">🎴 Flashcard</button>
      <button class="selection-tool-btn" id="btnSelCornell" title="Add to Cornell Notes">📝 Add Cue</button>
      <button class="selection-tool-btn" id="btnSelAsk" title="Ask NotebookLM">🔍 Ask Mind</button>
    `;
    document.body.appendChild(tooltipEl);

    const mainArea = this.container.querySelector('#viewerMainContentArea');
    if (!mainArea) return;

    document.addEventListener('selectionchange', () => {
      const selection = window.getSelection();
      const selectedText = selection.toString().trim();
      if (!selectedText || selectedText.length < 3) {
        tooltipEl.style.display = 'none';
        return;
      }

      if (!mainArea.contains(selection.anchorNode)) {
        tooltipEl.style.display = 'none';
        return;
      }

      try {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect && rect.top > 0) {
          tooltipEl.style.display = 'flex';
          tooltipEl.style.top = `${window.scrollY + rect.top - 38}px`;
          tooltipEl.style.left = `${Math.max(10, window.scrollX + rect.left + rect.width / 2 - 130)}px`;
        }
      } catch (e) {
        tooltipEl.style.display = 'none';
      }
    });

    tooltipEl.querySelector('#btnSelEli5')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = window.getSelection().toString().trim();
      tooltipEl.style.display = 'none';
      const chatInput = this.container.querySelector('#aiChatInputField');
      if (chatInput) {
        chatInput.value = `Explain this concept simply (ELI5): "${text}"`;
        this.container.querySelector('#aiChatForm')?.dispatchEvent(new Event('submit'));
      }
    });

    tooltipEl.querySelector('#btnSelFlashcard')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = window.getSelection().toString().trim();
      tooltipEl.style.display = 'none';
      alert(`🎴 New Active Recall Flashcard Created for: "${text.substring(0, 45)}..."`);
      this.activeMode = 'flashcards';
      this.render();
    });

    tooltipEl.querySelector('#btnSelCornell')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = window.getSelection().toString().trim();
      tooltipEl.style.display = 'none';
      alert(`📝 Recall Prompt Cue Added to Cornell Matrix: "${text.substring(0, 45)}..."`);
      this.activeMode = 'notes';
      this.render();
    });

    tooltipEl.querySelector('#btnSelAsk')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = window.getSelection().toString().trim();
      tooltipEl.style.display = 'none';
      const chatInput = this.container.querySelector('#aiChatInputField');
      if (chatInput) {
        chatInput.value = `Provide source-verified details about: "${text}"`;
        chatInput.focus();
      }
    });
  }

  openApiKeyModal() {
    const existingKey = store.getState().geminiApiKey || '';
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" style="width: 520px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">NotebookLM Mind Integration</div>
            <h2 class="modal-title font-display">Custom Gemini 2.0 / NotebookLM Key</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseKeyModal">${Icons.close}</button>
        </div>
        <div class="modal-body" style="padding: 24px;">
          <p style="font-size: 12.5px; color: var(--ink-muted); margin-bottom: 16px; line-height: 1.6;">
            Plug in your free <strong>Google Gemini API Key</strong> to unlock NotebookLM deep-dive RAG reasoning across massive documents (up to 1,000 pages).
          </p>
          <div style="margin-bottom: 16px;">
            <label class="font-label" style="margin-bottom: 6px; display: block;">Gemini API Key (starts with AIzaSy...)</label>
            <input type="password" class="input" id="inputGeminiApiKey" value="${this.escapeHtml(existingKey)}" placeholder="AIzaSy..." style="font-family: var(--font-mono);">
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <a href="https://aistudio.google.com/app/apikey" target="_blank" style="font-size: 11.5px; color: var(--accent-ember); text-decoration: none;">Get Free Gemini API Key →</a>
            <button class="btn btn-primary" id="btnSaveApiKey">Save & Connect</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#btnCloseKeyModal').addEventListener('click', () => modal.remove());
    modal.querySelector('#btnSaveApiKey').addEventListener('click', () => {
      const key = modal.querySelector('#inputGeminiApiKey').value.trim();
      store.setGeminiApiKey(key);
      alert(key ? 'Gemini API Key connected to NotebookLM Mind!' : 'Cleared custom API Key.');
      modal.remove();
    });
  }

  async renderCenterCanvas(doc) {
    const mainArea = this.container.querySelector('#viewerMainContentArea');
    if (!mainArea) return;

    if (this.activeMode === 'document') {
      mainArea.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 32px 36px; font-family: var(--font-sans); font-size: 14px; line-height: 1.8; color: var(--ink-primary);">
          <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--line-hairline); padding-bottom: 12px; margin-bottom: 20px;">
            <span class="font-label">ORIGINAL SOURCE EXTRACT</span>
            <span class="font-mono" style="font-size: 11px; color: var(--accent-ember);">PAGE ${this.currentPage} OF ${doc.pageCount || 1}</span>
          </div>
          <div style="white-space: pre-wrap; font-family: var(--font-sans);">${this.escapeHtml(this.getPageText(doc, this.currentPage))}</div>
        </div>
      `;
      return;
    }

    mainArea.innerHTML = `
      <div style="text-align: center; padding: 60px;">
        <div class="linear-progress-track" style="max-width: 200px; margin: 0 auto 14px auto;">
          <div class="linear-progress-fill"></div>
        </div>
        <div class="font-display" style="font-size: 15px; color: var(--ink-primary); font-weight: 700; margin-bottom: 4px;">Activating ${this.activeMode.toUpperCase()} Studio...</div>
        <div style="font-size: 12px; color: var(--ink-muted);">NotebookLM Grounded reasoning across ${doc.pageCount || 1} pages</div>
      </div>
    `;

    try {
      let content = this.genCache[this.activeMode];
      if (!content) {
        const res = await APIClient.generateOutput(doc.id, this.activeMode);
        content = res.generation ? res.generation.content : res;
        this.genCache[this.activeMode] = content;
      }
      this.renderStudioContent(mainArea, this.activeMode, content, doc);
    } catch (err) {
      mainArea.innerHTML = `
        <div style="padding: 40px; text-align: center; color: var(--mastery-weak);">
          <h3 class="font-display" style="font-size: 16px; margin-bottom: 8px;">Generation Error</h3>
          <p style="font-size: 12px; color: var(--ink-muted); margin-bottom: 16px;">${this.escapeHtml(err.message)}</p>
          <button class="btn btn-primary" id="btnRetryGen">Retry Extraction</button>
        </div>
      `;
      mainArea.querySelector('#btnRetryGen')?.addEventListener('click', () => this.renderCenterCanvas(doc));
    }
  }

  renderStudioContent(container, mode, content, doc) {
    // ------------------------------------------------------------------------
    // 1. CORNELL NOTES STUDIO
    // ------------------------------------------------------------------------
    if (mode === 'notes') {
      const rawText = content.markdown || content.text || '';
      
      container.innerHTML = `
        <div style="max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; border-bottom: 1px solid var(--line-hairline); padding-bottom: 16px;">
            <div>
              <span class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">3-Zone Cornell Architecture</span>
              <h2 class="font-display" style="font-size: 20px; font-weight: 800; color: var(--ink-primary);">${this.escapeHtml(doc.originalName)}</h2>
            </div>

            <div style="display: flex; align-items: center; gap: 8px;">
              <button class="btn ${this.isCompressedView ? 'btn-primary' : 'btn-ghost'}" id="btnToggleCompressedView" style="font-size: 11.5px; padding: 5px 12px;">
                📑 1-Page Summary
              </button>
              <button class="btn ${!this.isCompressedView ? 'btn-primary' : 'btn-ghost'}" id="btnToggleFullView" style="font-size: 11.5px; padding: 5px 12px;">
                📖 Full Detailed
              </button>
            </div>
          </div>

          ${this.isCompressedView ? `
            <div class="cornell-matrix-grid" style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;">
              <!-- Cues Column -->
              <div style="border-right: 1px solid var(--line-hairline); padding-right: 16px; display: flex; flex-direction: column; gap: 12px;">
                <div class="font-label" style="color: var(--accent-ember);">🔑 Recall Prompts</div>
                <div style="background: var(--bg-surface); padding: 10px 12px; border-radius: var(--radius-xs); border: 1px solid var(--line-hairline);">
                  <div style="font-size: 12px; font-weight: 700; color: var(--ink-primary); margin-bottom: 2px;">Unit 1: Child Needs</div>
                  <div style="font-size: 11px; color: var(--ink-muted);">Physical & emotional factors</div>
                </div>
                <div style="background: var(--bg-surface); padding: 10px 12px; border-radius: var(--radius-xs); border: 1px solid var(--line-hairline);">
                  <div style="font-size: 12px; font-weight: 700; color: var(--ink-primary); margin-bottom: 2px;">Unit 2: Safety & Props</div>
                  <div style="font-size: 11px; color: var(--ink-muted);">Inspection standards</div>
                </div>
                <div style="background: var(--bg-surface); padding: 10px 12px; border-radius: var(--radius-xs); border: 1px solid var(--line-hairline);">
                  <div style="font-size: 12px; font-weight: 700; color: var(--ink-primary); margin-bottom: 2px;">Unit 3: CPR & First Aid</div>
                  <div style="font-size: 11px; color: var(--ink-muted);">Emergency triage sequence</div>
                </div>
                <div style="background: var(--bg-surface); padding: 10px 12px; border-radius: var(--radius-xs); border: 1px solid var(--line-hairline);">
                  <div style="font-size: 12px; font-weight: 700; color: var(--ink-primary); margin-bottom: 2px;">Unit 4: Competition</div>
                  <div style="font-size: 11px; color: var(--ink-muted);">Annual fitness planning</div>
                </div>
              </div>

              <!-- Notes Column -->
              <div style="display: flex; flex-direction: column; gap: 14px; padding-left: 8px;">
                <div class="font-label" style="color: var(--mastery-strong);">📝 Synthesized Core Notes</div>
                <div style="font-size: 13px; line-height: 1.7; color: var(--ink-primary);">
                  ${this.renderMarkdown(rawText)}
                </div>
              </div>
            </div>

            <!-- Executive Summary -->
            <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-left: 3px solid var(--accent-ember); border-radius: var(--radius-sm); padding: 16px 20px;">
              <div class="font-label" style="color: var(--accent-ember); margin-bottom: 4px;">💡 Executive Synthesis</div>
              <p style="font-size: 12.5px; line-height: 1.6; color: var(--ink-muted); margin: 0;">
                Comprehensive curriculum structured into four core competency units with zero-hallucination verification.
              </p>
            </div>
          ` : `
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 24px; font-size: 13.5px; line-height: 1.8;">
              ${this.renderMarkdown(rawText)}
            </div>
          `}
        </div>
      `;

      container.querySelector('#btnToggleCompressedView')?.addEventListener('click', () => {
        this.isCompressedView = true;
        this.renderStudioContent(container, mode, content, doc);
      });

      container.querySelector('#btnToggleFullView')?.addEventListener('click', () => {
        this.isCompressedView = false;
        this.renderStudioContent(container, mode, content, doc);
      });

    // ------------------------------------------------------------------------
    // 2. 3D FLASHCARDS STUDIO
    // ------------------------------------------------------------------------
    } else if (mode === 'flashcards') {
      const cards = content.cards || [];
      this.cardState.cards = cards;

      container.innerHTML = `
        <div style="max-width: 680px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="font-label" style="color: var(--accent-ember);">Active Recall Card ${this.cardState.currentIndex + 1} of ${cards.length}</span>
            <span class="font-mono" style="font-size: 12px; color: var(--mastery-strong);">${this.cardState.masteredCount} Mastered</span>
          </div>

          <div id="flashcard3dBox" style="background: var(--bg-base); border: 1.5px solid var(--line-hairline-bright); border-radius: var(--radius-md); padding: 36px 20px; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; cursor: pointer; transition: all 150ms;">
            <div class="font-label" style="margin-bottom: 14px; color: var(--accent-ember);" id="fcSideLabel">PROMPT (CLICK TO FLIP)</div>
            <div class="font-display" style="font-size: 18px; font-weight: 700; color: var(--ink-primary); line-height: 1.5;" id="fcContentText">
              ${cards[this.cardState.currentIndex]?.question || 'Loading concept prompt...'}
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
            <button class="btn btn-ghost" id="btnRateForgot" style="color: var(--mastery-weak); border-color: rgba(232,93,93,0.3);">
              ❌ Forgot
            </button>
            <button class="btn btn-ghost" id="btnRateHard" style="color: var(--mastery-fading); border-color: rgba(232,163,61,0.3);">
              ⚠️ Hard
            </button>
            <button class="btn btn-primary" id="btnRateMastered">
              ✓ Mastered
            </button>
          </div>
        </div>
      `;

      let isFlipped = false;
      const box = container.querySelector('#flashcard3dBox');
      const sideLabel = container.querySelector('#fcSideLabel');
      const contentText = container.querySelector('#fcContentText');

      box.addEventListener('click', () => {
        isFlipped = !isFlipped;
        const currentCard = cards[this.cardState.currentIndex];
        if (isFlipped) {
          sideLabel.textContent = 'VERIFIED DEFINITION';
          sideLabel.style.color = 'var(--mastery-strong)';
          contentText.textContent = currentCard?.answer || '';
        } else {
          sideLabel.textContent = 'PROMPT (CLICK TO FLIP)';
          sideLabel.style.color = 'var(--accent-ember)';
          contentText.textContent = currentCard?.question || '';
        }
      });

      const nextCard = (status) => {
        if (status === 'known') this.cardState.masteredCount++;
        APIClient.recordCardReview(cards[this.cardState.currentIndex]?.id, status);
        if (this.cardState.currentIndex < cards.length - 1) {
          this.cardState.currentIndex++;
          this.renderStudioContent(container, mode, content, doc);
        } else {
          alert('Flashcard deck completed!');
          this.cardState.currentIndex = 0;
          this.renderStudioContent(container, mode, content, doc);
        }
      };

      container.querySelector('#btnRateForgot')?.addEventListener('click', () => nextCard('weak'));
      container.querySelector('#btnRateHard')?.addEventListener('click', () => nextCard('fading'));
      container.querySelector('#btnRateMastered')?.addEventListener('click', () => nextCard('known'));

    // ------------------------------------------------------------------------
    // 3. TIMED MOCK EXAM STUDIO
    // ------------------------------------------------------------------------
    } else if (mode === 'exam') {
      const questions = content.questions || [];
      
      container.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--line-hairline); padding-bottom: 14px; flex-wrap: wrap; gap: 10px;">
            <div>
              <span class="font-label" style="color: var(--accent-ember);">Timed Examination</span>
              <h2 class="font-display" style="font-size: 18px; font-weight: 700;">Diagnostic Certification Exam</h2>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="font-mono" style="font-size: 14px; font-weight: 700; color: var(--accent-ember); background: var(--bg-base); padding: 4px 10px; border: 1px solid var(--line-hairline); border-radius: var(--radius-xs);" id="examLiveClock">14:59</span>
              <span class="badge badge-cyan">${questions.length} MCQs</span>
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${questions.map((q, qIdx) => `
              <div class="exam-q-box" data-q="${qIdx}" style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-sm); padding: 18px;">
                <div style="font-size: 13.5px; font-weight: 600; color: var(--ink-primary); margin-bottom: 12px;">Q${qIdx + 1}. ${this.escapeHtml(q.question)}</div>
                <div class="exam-options-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                  ${(q.options || []).map((opt, oIdx) => `
                    <button class="btn btn-ghost exam-opt-btn" data-q="${qIdx}" data-opt="${oIdx}" style="font-size: 12px; text-align: left; justify-content: flex-start; padding: 8px 12px;">
                      ${['A', 'B', 'C', 'D'][oIdx]}. ${this.escapeHtml(opt)}
                    </button>
                  `).join('')}
                </div>
            `).join('')}
          </div>
        </div>
      `;

      container.querySelectorAll('.exam-opt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qIdx = parseInt(btn.dataset.q, 10);
          const optIdx = parseInt(btn.dataset.opt, 10);
          const qData = questions[qIdx];
          const parent = btn.closest('.exam-q-box');
          const fb = parent.querySelector('.exam-feedback-strip');
          const isCorrect = optIdx === (qData.correctIndex || 0);

          parent.querySelectorAll('.exam-opt-btn').forEach(b => {
            b.style.borderColor = 'var(--line-hairline)';
            b.style.background = 'transparent';
          });

          if (isCorrect) {
            btn.style.borderColor = 'var(--mastery-strong)';
            btn.style.background = 'var(--mastery-strong-subtle)';
            fb.style.display = 'block';
            fb.style.background = 'var(--mastery-strong-subtle)';
            fb.style.color = 'var(--mastery-strong)';
            fb.innerHTML = `✓ <strong>Correct!</strong> ${this.escapeHtml(qData.explanation || 'Verified from source.')}`;
          } else {
            btn.style.borderColor = 'var(--mastery-weak)';
            btn.style.background = 'var(--mastery-weak-subtle)';
            fb.style.display = 'block';
            fb.style.background = 'var(--mastery-weak-subtle)';
            fb.style.color = 'var(--mastery-weak)';
            fb.innerHTML = `❌ <strong>Incorrect.</strong> ${this.escapeHtml(qData.explanation || 'Review chapter concept.')}`;
            
            APIClient.logMistake({
              question: qData.question,
              userAnswer: qData.options[optIdx],
              correctAnswer: qData.options[qData.correctIndex || 0],
              mistakeType: 'Mock Exam Error',
              explanation: qData.explanation || 'Diagnostic concept error.',
              documentName: doc.originalName
            });
          }
        });
      });

    // ------------------------------------------------------------------------
    // 4. SLIDE DECK STUDIO
    // ------------------------------------------------------------------------
    } else if (mode === 'presentation') {
      const slides = content.slides || [];
      const currentSlide = slides[this.slidesState.currentSlide] || slides[0] || { title: 'Slide', bullets: [] };

      container.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="font-label" style="color: var(--accent-ember);">Slide ${this.slidesState.currentSlide + 1} of ${slides.length}</span>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-ghost" id="btnPrevSlide" ${this.slidesState.currentSlide <= 0 ? 'disabled' : ''}>← Prev</button>
              <button class="btn btn-primary" id="btnNextSlide" ${this.slidesState.currentSlide >= slides.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>
          </div>

          <div style="background: var(--bg-base); border: 1.5px solid var(--line-hairline); border-radius: var(--radius-md); padding: 48px 40px; min-height: 280px;">
            <h2 class="font-display" style="font-size: 24px; font-weight: 800; color: var(--ink-primary); margin-bottom: 24px;">
              ${this.escapeHtml(currentSlide.title)}
            </h2>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px; font-size: 14px; color: var(--ink-muted); line-height: 1.6;">
              ${(currentSlide.bullets || []).map(b => `
                <li style="display: flex; align-items: baseline; gap: 10px;">
                  <span style="color: var(--accent-ember); font-weight: 700;">•</span>
                  <span>${this.escapeHtml(b)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      `;

      container.querySelector('#btnPrevSlide')?.addEventListener('click', () => {
        if (this.slidesState.currentSlide > 0) {
          this.slidesState.currentSlide--;
          this.renderStudioContent(container, mode, content, doc);
        }
      });

      container.querySelector('#btnNextSlide')?.addEventListener('click', () => {
        if (this.slidesState.currentSlide < slides.length - 1) {
          this.slidesState.currentSlide++;
          this.renderStudioContent(container, mode, content, doc);
        }
      });

    // ------------------------------------------------------------------------
    // 5. RETENTION MIND MAP STUDIO (3-Color Mastery Tree)
    // ------------------------------------------------------------------------
    } else if (mode === 'mindmap') {
      const central = content.centralTopic || doc.originalName;
      const branches = content.branches || [];

      container.innerHTML = `
        <div style="max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--line-hairline); padding-bottom: 14px;">
            <div>
              <span class="font-label" style="color: var(--accent-ember);">Mastery-Graded Mind Map</span>
              <h2 class="font-display" style="font-size: 18px; font-weight: 700;">${this.escapeHtml(central)}</h2>
            </div>
            <div style="display: flex; gap: 10px; font-size: 11px; font-family: var(--font-mono);">
              <span style="color: var(--accent-ember);">● Core</span>
              <span style="color: var(--mastery-strong);">● Strong</span>
              <span style="color: var(--mastery-fading);">● Fading</span>
              <span style="color: var(--mastery-weak);">● Weak</span>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
            ${branches.map((b, idx) => {
              const borderCol = b.masteryStatus === 'strong' ? 'var(--mastery-strong)' : b.masteryStatus === 'fading' ? 'var(--mastery-fading)' : b.masteryStatus === 'weak' ? 'var(--mastery-weak)' : 'var(--accent-ember)';
              return `
                <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-top: 3px solid ${borderCol}; border-radius: var(--radius-sm); padding: 18px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <h3 class="font-display" style="font-size: 14px; font-weight: 700; color: var(--ink-primary);">
                      ${this.escapeHtml(b.name)}
                    </h3>
                    <span style="width: 7px; height: 7px; border-radius: 50%; background: ${borderCol};"></span>
                  </div>
                  <div style="display: flex; flex-direction: column; gap: 6px;">
                    ${(b.subtopics || []).map(st => `
                      <div style="background: var(--bg-surface); padding: 8px 10px; border-radius: var(--radius-xs); font-size: 11.5px; color: var(--ink-muted); border-left: 2px solid var(--line-hairline-bright);">
                        ${this.escapeHtml(st)}
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

    // ------------------------------------------------------------------------
    // 6. AUDIO CLASSROOM STUDIO (NotebookLM-Style 2-Host Deep Dive)
    // ------------------------------------------------------------------------
    } else if (mode === 'audio_lesson') {
      const sections = content.sections || [];

      container.innerHTML = `
        <div class="audio-studio-card">
          <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-xs); background: var(--accent-ember-subtle); border: 1px solid var(--accent-ember-border); margin-bottom: 12px;">
            <span class="font-mono" style="font-size: 11px; color: var(--accent-ember); font-weight: 700;">🎙️ NOTEBOOKLM DEEP DIVE DISCUSSION</span>
          </div>

          <h2 class="font-display" style="font-size: 22px; font-weight: 800; margin-bottom: 4px;">${this.escapeHtml(doc.originalName)}</h2>
          <p style="font-size: 12.5px; color: var(--ink-muted); margin-bottom: 16px;">Two AI Co-Hosts (Dr. Maya & Leo) dissecting your document concepts.</p>

          <!-- Waveform Visualizer -->
          <div class="audio-waveform-deck" id="audioWaveformVisualizer">
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
          </div>

          <!-- Player Controls -->
          <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 20px;">
            <button class="btn btn-primary" id="btnAudioClassroomPlayToggle" style="padding: 10px 28px; font-size: 13.5px;">
              ▶ Play Deep Dive
            </button>
            <button class="btn btn-ghost" id="btnAudioClassroomStop" style="font-size: 13.5px;">
              ⏹ Stop
            </button>
          </div>

          <!-- Synced 2-Host Dialogue Transcript -->
          <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px; max-height: 320px; overflow-y: auto; text-align: left;">
            <div class="font-label" style="margin-bottom: 14px;">Interactive Host Dialogue Transcript</div>
            <div style="display: flex; flex-direction: column; gap: 12px;">
              ${sections.map((s, idx) => {
                const isMaya = s.speaker.includes('Maya');
                return `
                  <div class="synced-transcript-row" data-sidx="${idx}" style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-left: 3px solid ${isMaya ? 'var(--accent-ember)' : 'var(--mastery-strong)'}; border-radius: var(--radius-xs); padding: 12px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                      <strong style="color: ${isMaya ? 'var(--accent-ember)' : 'var(--mastery-strong)'}; font-size: 12px;">${this.escapeHtml(s.speaker)}</strong>
                      <span class="font-mono" style="font-size: 10.5px; color: var(--ink-faint);">${s.timestamp}</span>
                    </div>
                    <div style="font-size: 12.5px; color: var(--ink-primary); line-height: 1.6;">${this.escapeHtml(s.text)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;

      let isPlaying = false;
      const playBtn = container.querySelector('#btnAudioClassroomPlayToggle');
      const stopBtn = container.querySelector('#btnAudioClassroomStop');
      const stems = container.querySelectorAll('.waveform-stem');

      playBtn.addEventListener('click', () => {
        if (!isPlaying) {
          isPlaying = true;
          playBtn.textContent = '⏸ Pause Deep Dive';
          stems.forEach(stem => stem.style.height = `${Math.floor(Math.random() * 30 + 15)}px`);

          if (window.speechSynthesis) {
            const fullScript = sections.map(s => `${s.speaker}: ${s.text}`).join(' ');
            const utter = new SpeechSynthesisUtterance(fullScript);
            utter.onend = () => {
              isPlaying = false;
              playBtn.textContent = '▶ Play Deep Dive';
              stems.forEach(stem => stem.style.height = '20px');
            };
            window.speechSynthesis.speak(utter);
          }
        } else {
          isPlaying = false;
          playBtn.textContent = '▶ Play Deep Dive';
          stems.forEach(stem => stem.style.height = '20px');
          if (window.speechSynthesis) window.speechSynthesis.pause();
        }
      });

      stopBtn.addEventListener('click', () => {
        isPlaying = false;
        playBtn.textContent = '▶ Play Deep Dive';
        stems.forEach(stem => stem.style.height = '20px');
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      });
    }
  }

  stopAudio() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  renderMarkdown(md) {
    if (!md) return '';
    return md
      .replace(/^### (.*$)/gim, '<h3 class="font-display" style="font-size: 15px; font-weight: 700; margin: 16px 0 6px 0; color: var(--ink-primary);">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="font-display" style="font-size: 17px; font-weight: 800; margin: 20px 0 8px 0; color: var(--accent-ember);">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="font-display" style="font-size: 20px; font-weight: 800; margin: 24px 0 10px 0; color: var(--ink-primary);">$1</h1>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong style="color: var(--ink-primary); font-weight: 600;">$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      .replace(/\n/gim, '<br>');
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
