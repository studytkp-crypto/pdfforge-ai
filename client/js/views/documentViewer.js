/**
 * StudyPdfAI — 3-Pane Document Workspace & 6 Dedicated Output Studios
 * Positioning: "One document. Every study format."
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class DocumentViewer {
  constructor(container) {
    this.container = container;
    this.activeMode = store.getState().activeGenerationType || 'notes';
    this.currentPage = 1;
    this.genCache = {};

    // Exam state
    this.examState = {
      userAnswers: {},
      isSubmitted: false,
      score: 0,
      total: 0,
      timeRemaining: 45 * 60,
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
      currentSlide: 0,
      isFullscreen: false
    };

    // Audio Player State
    this.audioState = {
      isPlaying: false,
      isPaused: false,
      currentChunkIndex: 0,
      chunks: [],
      utterance: null,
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
        <div style="padding: 40px; text-align: center; color: var(--text-tertiary);">
          No active document selected. <button class="btn btn-primary" id="btnBackToDash">Back to Dashboard</button>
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

    this.container.innerHTML = `
      <div class="viewer-workspace">
        <!-- 1. Left Thumbnail / Page List with Real Text Snippets -->
        <aside class="viewer-left-sidebar">
          <div class="page-list-header">
            <span>Pages (${totalPages})</span>
          </div>
          <div class="page-thumbnails-list" id="pageThumbList">
            ${Array.from({ length: totalPages }, (_, i) => {
              const pageNum = i + 1;
              const snippet = this.getPageText(doc, pageNum).substring(0, 50).replace(/\s+/g, ' ');
              return `
                <div class="page-thumb-card ${pageNum === this.currentPage ? 'active' : ''}" data-page="${pageNum}">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
                    <span class="thumb-page-title" style="font-weight: 700;">Page 0${pageNum}</span>
                    <span style="font-size: 10px; color: var(--text-tertiary);">${pageNum === this.currentPage ? '• Active' : ''}</span>
                  </div>
                  <div style="color: var(--text-secondary); font-size: 10px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                    ${this.escapeHtml(snippet)}...
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </aside>

        <!-- 2. Center Document Reader & Dedicated Format Studios -->
        <main class="viewer-center-canvas">
          <!-- Reader Top Toolbar with Persistent Cross-Format Jump -->
          <header class="reader-toolbar">
            <!-- Row 1: Document Metadata & Global Actions -->
            <div class="reader-toolbar-top">
              <div style="display: flex; align-items: center; gap: 10px;">
                <button class="btn btn-ghost" id="btnViewerBack" style="font-size: 11.5px; padding: 4px 10px;" title="Back to Dashboard">
                  ← Dashboard
                </button>
                <h2 style="font-size: var(--text-sm); font-weight: 700; max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  ${this.escapeHtml(doc.originalName)}
                </h2>
                <span class="badge badge-cyan" id="topPageIndicator">Page ${this.currentPage} of ${totalPages}</span>
              </div>

              <div style="display: flex; align-items: center; gap: 8px;">
                <button class="btn btn-primary" id="btnViewerConvertBrandedPdf" style="font-size: 11.5px; padding: 5px 12px;">
                  ⚡ Export Certified PDF
                </button>
                <button class="btn btn-ghost btn-icon" id="btnViewerExport" title="Export & Share">
                  ${Icons.download}
                </button>
              </div>
            </div>

            <!-- Row 2: 6 Core Dedicated Study Formats + Reader Switcher -->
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
                🎙️ Audio Lecture
              </button>
              <button class="mode-tab-btn ${this.activeMode === 'document' ? 'active' : ''}" data-mode="document">
                📄 Source PDF
              </button>
            </div>
          </header>

          <!-- Center Studio Content Canvas -->
          <div class="reader-content-scroll" id="viewerMainContentArea"></div>
        </main>

        <!-- 3. Right Grounded AI Assistant Side-Drawer -->
        <aside class="viewer-ai-drawer">
          <div class="ai-drawer-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              ${Icons.sparkles}
              <span style="font-size: var(--text-sm); font-weight: 700;">StudyPdfAI Assistant</span>
            </div>
            <span class="badge badge-cyan">Grounded RAG</span>
          </div>

          <div class="ai-chat-messages" id="aiChatMessagesList">
            <div class="chat-bubble chat-bubble-ai">
              👋 I have analyzed <strong>${this.escapeHtml(doc.originalName)}</strong> (${totalPages} pages). Ask any conceptual question or pick from the 6 format tabs above.
            </div>
          </div>

          <div class="ai-chat-input-bar">
            <form id="aiChatForm" style="display: flex; gap: 8px;">
              <input type="text" class="input" id="aiChatInputField" placeholder="Ask grounded question..." style="font-size: var(--text-xs);" required>
              <button type="submit" class="btn btn-primary btn-icon" title="Send Question">→</button>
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

    this.container.querySelectorAll('.page-thumb-card').forEach(thumb => {
      thumb.addEventListener('click', () => {
        this.stopAudio();
        this.currentPage = parseInt(thumb.dataset.page, 10);
        this.activeMode = 'document';
        store.state.activeGenerationType = 'document';

        this.container.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
        this.container.querySelector('[data-mode="document"]')?.classList.add('active');

        this.container.querySelectorAll('.page-thumb-card').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');

        this.renderCenterCanvas(doc);
      });
    });

    const chatForm = this.container.querySelector('#aiChatForm');
    chatForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = this.container.querySelector('#aiChatInputField');
      const question = input.value.trim();
      if (!question) return;

      input.value = '';
      this.appendChatMessage('user', question);

      const loadingBubble = this.appendChatMessage('ai', '⚡ Grounding response in document citations...');

      try {
        const res = await APIClient.askQuestion(doc.id, question);
        loadingBubble.innerHTML = `
          <div>${this.escapeHtml(res.message)}</div>
          ${res.citations && res.citations.length > 0 ? `
            <div style="margin-top: 8px;">
              <div style="font-size: 10px; color: var(--text-tertiary); font-weight: 700; text-transform: uppercase;">Sources:</div>
              ${res.citations.map(c => `<span class="citation-chip">Page ${c.page}: ${this.escapeHtml(c.excerpt)}</span>`).join('')}
            </div>
          ` : ''}
        `;
      } catch (err) {
        loadingBubble.textContent = `AI response error: ${err.message}`;
      }
    });

    this.container.querySelector('#btnViewerConvertBrandedPdf')?.addEventListener('click', () => {
      const cached = this.genCache[this.activeMode];
      let exportText = this.getPageText(doc, this.currentPage);
      if (cached) {
        if (cached.markdown) exportText = cached.markdown;
        else if (cached.detailedSummary) exportText = `${cached.tldr}\n\n${cached.detailedSummary}`;
        else if (typeof cached === 'string') exportText = cached;
      }
      window.pdfForgeApp.pdfConverterModal.open(
        `${doc.originalName} — ${this.activeMode.toUpperCase()}`,
        exportText
      );
    });

    this.container.querySelector('#btnViewerExport')?.addEventListener('click', () => {
      window.pdfForgeApp.exportModal.open(doc, this.activeMode);
    });
  }

  appendChatMessage(role, text) {
    const list = this.container.querySelector('#aiChatMessagesList');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble chat-bubble-${role}`;
    bubble.textContent = text;
    list.appendChild(bubble);
    list.scrollTop = list.scrollHeight;
    return bubble;
  }

  async renderCenterCanvas(doc) {
    const area = this.container.querySelector('#viewerMainContentArea');
    if (!area) return;

    const totalPages = Math.max(1, doc.pageCount || 1);
    const pageBadge = this.container.querySelector('#topPageIndicator');
    if (pageBadge) pageBadge.textContent = `Page ${this.currentPage} of ${totalPages}`;

    if (this.activeMode === 'document') {
      const pageText = this.getPageText(doc, this.currentPage);

      area.innerHTML = `
        <div class="reader-document-paper">
          <div style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="badge badge-cyan">Page ${this.currentPage} of ${totalPages}</span>
              <span style="font-size: 11px; color: var(--text-tertiary);">${this.escapeHtml(doc.originalName)}</span>
            </div>
            <button class="btn btn-ghost" style="font-size: 11px; padding: 4px 8px;" id="btnAskPageAi">
              ${Icons.sparkles} Ask AI about Page ${this.currentPage}
            </button>
          </div>

          <div class="reader-page-text-body">
            ${this.escapeHtml(pageText)}
          </div>

          <div class="reader-pagination-bar">
            <button class="reader-pagination-btn" id="btnPrevPage" ${this.currentPage <= 1 ? 'disabled' : ''}>
              ← Previous (Page ${this.currentPage > 1 ? this.currentPage - 1 : 1})
            </button>
            <div style="font-size: 12px; font-weight: 700; color: var(--text-secondary);">
              Page ${this.currentPage} / ${totalPages}
            </div>
            <button class="reader-pagination-btn primary" id="btnNextPage" ${this.currentPage >= totalPages ? 'disabled' : ''}>
              Next (Page ${this.currentPage < totalPages ? this.currentPage + 1 : totalPages}) →
            </button>
          </div>
        </div>
      `;

      area.querySelector('#btnPrevPage')?.addEventListener('click', () => {
        if (this.currentPage > 1) {
          this.currentPage--;
          this.updatePageSelection(doc);
        }
      });

      area.querySelector('#btnNextPage')?.addEventListener('click', () => {
        if (this.currentPage < totalPages) {
          this.currentPage++;
          this.updatePageSelection(doc);
        }
      });

      area.querySelector('#btnAskPageAi')?.addEventListener('click', () => {
        const input = this.container.querySelector('#aiChatInputField');
        if (input) {
          input.value = `Explain and summarize the key concepts on Page ${this.currentPage}.`;
          input.focus();
        }
      });

      return;
    }

    if (this.genCache[this.activeMode]) {
      this.renderSpecificGeneratorUI(area, this.activeMode, this.genCache[this.activeMode], doc);
      return;
    }

    // Dynamic Rich Loading State per format
    let loadingIcon = '📝';
    let loadingTitle = 'Synthesizing Cornell Notes Architecture...';
    if (this.activeMode === 'flashcards') { loadingIcon = '🎴'; loadingTitle = 'Forging 3D Interactive Flashcards with Mastery Rings...'; }
    else if (this.activeMode === 'exam') { loadingIcon = '⏱️'; loadingTitle = 'Constructing Timed Mock Exam with Review Engine...'; }
    else if (this.activeMode === 'presentation') { loadingIcon = '📊'; loadingTitle = 'Compiling Slide Presentation & Slide Rails...'; }
    else if (this.activeMode === 'mindmap') { loadingIcon = '🧠'; loadingTitle = 'Generating Hierarchical Node-Link Mind Map Canvas...'; }
    else if (this.activeMode === 'audio_lesson') { loadingIcon = '🎙️'; loadingTitle = 'Synthesizing Audio Lecture & Waveform Frequencies...'; }

    area.innerHTML = `
      <div style="padding: 60px 20px; text-align: center;">
        <div style="font-size: 36px; margin-bottom: 12px; animation: pulseAudioWave 1.2s infinite ease-in-out;">${loadingIcon}</div>
        <div style="font-size: var(--text-md); font-weight: 800; color: var(--accent-cyan); margin-bottom: 6px;">${loadingTitle}</div>
        <div style="font-size: var(--text-xs); color: var(--text-secondary);">One document. Every study format.</div>
      </div>
    `;

    try {
      const genRes = await APIClient.generateContent(doc.id, this.activeMode);
      const outputContent = genRes.generation?.content || genRes.content;
      this.genCache[this.activeMode] = outputContent;
      this.renderSpecificGeneratorUI(area, this.activeMode, outputContent, doc);
    } catch (err) {
      console.warn('[Viewer] Primary generation error:', err.message);
      area.innerHTML = `
        <div style="padding: 40px; text-align: center;">
          <div style="font-size: 24px; margin-bottom: 8px; color: var(--accent-rose);">⚠️</div>
          <div style="font-size: var(--text-sm); font-weight: 700; color: var(--accent-rose); margin-bottom: 6px;">Generation Encountered an Error</div>
          <div style="font-size: var(--text-xs); color: var(--text-secondary); max-width: 480px; margin: 0 auto 16px auto;">${this.escapeHtml(err.message)}</div>
          <button class="btn btn-primary" id="btnRetryGen" style="font-size: var(--text-xs);">⚡ Retry Generation</button>
        </div>
      `;
      area.querySelector('#btnRetryGen')?.addEventListener('click', () => {
        delete this.genCache[this.activeMode];
        this.renderCenterCanvas(doc);
      });
    }
  }

  updatePageSelection(doc) {
    this.container.querySelectorAll('.page-thumb-card').forEach(t => {
      const p = parseInt(t.dataset.page, 10);
      t.classList.toggle('active', p === this.currentPage);
    });
    this.renderCenterCanvas(doc);
  }

  // --- Render All Dedicated Output Studios ---
  renderSpecificGeneratorUI(container, mode, content, doc) {
    if (!content) {
      container.innerHTML = `<div style="padding: 30px; text-align: center; color: var(--text-tertiary);">No output content available.</div>`;
      return;
    }

    // 1. CORNELL NOTES 3-ZONE LAYOUT
    if (mode === 'notes') {
      const lines = (content.markdown || '').split('\n');
      const cues = [];
      const notes = [];
      let summary = 'Document core concepts structured via Cornell note-taking methodology.';

      lines.forEach(line => {
        if (line.startsWith('#') || line.startsWith('**') || line.includes(':')) {
          cues.push(line.replace(/^[#*]+\s*/, '').replace(/\*+/g, ''));
        }
        notes.push(line);
      });

      container.innerHTML = `
        <div class="cornell-notes-container">
          <div class="cornell-header-bar">
            <div>
              <span class="badge badge-cyan" style="margin-bottom: 6px;">Cornell Note-Taking Architecture</span>
              <h2 style="font-size: var(--text-xl); font-weight: 800;">${this.escapeHtml(doc.originalName)}</h2>
            </div>
            <button class="btn btn-primary" id="btnPrintCornell" style="font-size: var(--text-xs);">
              📄 Print / Save Cornell Sheet
            </button>
          </div>

          <!-- 3-Zone Grid Layout -->
          <div class="cornell-grid-layout">
            <!-- Left Cue Column -->
            <div class="cornell-cue-column">
              <div style="font-size: 11px; font-weight: 800; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.05em;">
                🔑 Cues & Recall Prompts
              </div>
              ${cues.slice(0, 6).map(c => `
                <div class="cornell-cue-item">
                  ${this.escapeHtml(c.substring(0, 45))}
                </div>
              `).join('')}
            </div>

            <!-- Right Note-Taking Column -->
            <div class="cornell-notes-column">
              <div style="font-size: 11px; font-weight: 800; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">
                📝 Core Notes & Conceptual Synthesis
              </div>
              <div>${this.renderMarkdown(content.markdown || '')}</div>
            </div>
          </div>

          <!-- Bottom Summary Strip -->
          <div class="cornell-summary-strip">
            <div style="font-size: 11px; font-weight: 800; color: var(--accent-violet); text-transform: uppercase; margin-bottom: 6px;">
              💡 Bottom Executive Summary Strip
            </div>
            <p style="font-size: var(--text-xs); line-height: 1.6; color: var(--text-secondary);">
              ${this.escapeHtml(summary)}
            </p>
          </div>
        </div>
      `;

      container.querySelector('#btnPrintCornell')?.addEventListener('click', () => {
        window.pdfForgeApp.exportModal.exportAsPdf();
      });

    // 2. 3D FLASHCARDS WITH REALISTIC DEPTH & MASTERY PROGRESS
    } else if (mode === 'flashcards') {
      const cards = content.cards || [];
      this.cardState.cards = cards;
      this.cardState.currentIndex = 0;

      container.innerHTML = `
        <div class="flashcards-studio">
          <div class="flashcard-top-bar">
            <div class="mastery-progress-badge">
              <span class="badge badge-cyan" id="fcDeckCount">Card 1 of ${cards.length}</span>
              <span id="fcMasteryStats">⚡ 0 Mastered</span>
            </div>
            <span style="font-size: 11px; color: var(--text-tertiary);">Click or press Space to Flip 🔄</span>
          </div>

          <!-- 3D Perspective Viewport -->
          <div class="flashcard-3d-viewport" id="flashcard3dBox">
            <div class="flashcard-3d-box" id="flashcardInnerBox">
              <!-- Front Face -->
              <div class="flashcard-pane flashcard-front-pane">
                <span class="badge badge-cyan" id="fcCategoryBadge">Concept Prompt</span>
                <div class="flashcard-core-text" id="fcQuestionText">Loading Question...</div>
                <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-tertiary);">
                  <span>[Space] Flip</span>
                  <span>[→] Next Card</span>
                </div>
              </div>

              <!-- Back Face -->
              <div class="flashcard-pane flashcard-back-pane">
                <span class="badge badge-violet">Verified Solution</span>
                <div class="flashcard-core-text" id="fcAnswerText">Loading Answer...</div>
                <div style="text-align: center; font-size: 11px; color: var(--accent-cyan);">Click to flip back</div>
              </div>
            </div>
          </div>

          <!-- Mastery Action Buttons -->
          <div class="flashcard-mastery-actions">
            <button class="btn" id="btnFcReviewLater" style="border-color: var(--accent-rose); color: var(--accent-rose);">
              🔄 Review Later (←)
            </button>
            <button class="btn btn-primary" id="btnFcMastered" style="background: linear-gradient(135deg, #10b981, #059669); color: white;">
              ✅ Mastered (→)
            </button>
          </div>
        </div>
      `;

      const updateCardView = () => {
        if (!cards[this.cardState.currentIndex]) return;
        const c = cards[this.cardState.currentIndex];
        container.querySelector('#fcDeckCount').textContent = `Card ${this.cardState.currentIndex + 1} of ${cards.length}`;
        container.querySelector('#fcCategoryBadge').textContent = c.category || 'High-Yield Concept';
        container.querySelector('#fcQuestionText').textContent = c.question;
        container.querySelector('#fcAnswerText').textContent = c.answer;
        container.querySelector('#fcMasteryStats').textContent = `⚡ ${this.cardState.masteredCount} Mastered`;
        container.querySelector('#flashcardInnerBox').classList.remove('flipped');
      };

      container.querySelector('#flashcard3dBox')?.addEventListener('click', () => {
        container.querySelector('#flashcardInnerBox').classList.toggle('flipped');
      });

      container.querySelector('#btnFcMastered')?.addEventListener('click', () => {
        this.cardState.masteredCount++;
        this.cardState.currentIndex = (this.cardState.currentIndex + 1) % cards.length;
        updateCardView();
      });

      container.querySelector('#btnFcReviewLater')?.addEventListener('click', () => {
        this.cardState.currentIndex = (this.cardState.currentIndex + 1) % cards.length;
        updateCardView();
      });

      updateCardView();

    // 3. MOCK EXAM WITH TIMED MODE & SIDE-BY-SIDE REVIEW
    } else if (mode === 'exam') {
      const questions = content.questions || [];
      this.examState.total = questions.length;
      this.examState.isSubmitted = false;
      this.examState.userAnswers = {};

      container.innerHTML = `
        <div class="exam-studio-container" id="examContainer">
          <!-- Timed Header Bar -->
          <div class="exam-timer-header">
            <div>
              <span class="badge badge-amber" style="margin-bottom: 4px;">Timed Mock Assessment</span>
              <h3 style="font-weight: 800; font-size: var(--text-base);">${this.escapeHtml(content.title || 'Master Certification Mock Exam')}</h3>
            </div>
            <div class="exam-countdown-pill" id="examLiveTimer">45:00</div>
          </div>

          <!-- Questions List -->
          <div id="examQuestionsList">
            ${questions.map((q, idx) => `
              <div class="quiz-card" data-qidx="${idx}">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                  <span class="badge badge-cyan">Question 0${idx + 1}</span>
                  <span style="font-size: 11px; color: var(--text-tertiary);">${q.marks || 5} Marks</span>
                </div>
                <div class="quiz-question-title">${this.escapeHtml(q.question)}</div>

                <div class="quiz-options-list">
                  ${(q.options || ['Option A', 'Option B', 'Option C', 'Option D']).map((opt, oIdx) => `
                    <button class="quiz-option-btn" data-q="${idx}" data-opt="${oIdx}">
                      <span style="font-weight: 700; width: 20px;">${['A', 'B', 'C', 'D'][oIdx]}.</span>
                      <span>${this.escapeHtml(opt)}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 24px;">
            <button class="btn btn-primary" id="btnSubmitExam" style="padding: 12px 28px; font-size: var(--text-sm);">
              🏁 Submit Exam & View Verified Explanations
            </button>
          </div>
        </div>
      `;

      // Select Options
      container.querySelectorAll('.quiz-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qIdx = btn.dataset.q;
          const optIdx = parseInt(btn.dataset.opt, 10);
          this.examState.userAnswers[qIdx] = optIdx;

          container.querySelectorAll(`.quiz-option-btn[data-q="${qIdx}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      // Submit Exam -> Switch to Side-by-Side Review Mode
      container.querySelector('#btnSubmitExam')?.addEventListener('click', () => {
        let score = 0;
        questions.forEach((q, idx) => {
          const correctIdx = q.correctIndex || 0;
          if (this.examState.userAnswers[idx] === correctIdx) score++;
        });

        this.renderExamReviewMode(container, questions, score);
      });

    // 4. SLIDE DECK STUDIO WITH PRESENTER MODE
    } else if (mode === 'presentation') {
      const slides = content.slides || [];
      this.slidesState.currentSlide = 0;

      container.innerHTML = `
        <div class="slides-studio-layout" id="slidesStudioBox">
          <!-- Slide Thumbnails Rail -->
          <div class="slide-thumbnail-rail">
            ${slides.map((s, idx) => `
              <div class="slide-thumb-card ${idx === 0 ? 'active' : ''}" data-sidx="${idx}">
                <div style="font-weight: 700; color: var(--accent-cyan); margin-bottom: 2px;">Slide 0${idx + 1}</div>
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${this.escapeHtml(s.title)}</div>
              </div>
            `).join('')}
          </div>

          <!-- Center Presentation Canvas -->
          <div class="slide-main-stage">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px;">
              <span class="badge badge-cyan" id="slideStageBadge">Slide 1 of ${slides.length}</span>
              <button class="btn btn-ghost" id="btnTogglePresenterMode" style="font-size: 11px;">
                ⛶ Fullscreen Presenter Mode
              </button>
            </div>

            <div style="margin: auto 0; text-align: center;">
              <h2 style="font-size: var(--text-3xl); font-weight: 900; margin-bottom: 14px;" id="slideMainTitle">Slide Title</h2>
              <p style="color: var(--accent-cyan); font-size: var(--text-md); margin-bottom: 28px;" id="slideMainSubtitle">Subtitle</p>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; text-align: left; max-width: 540px; margin: 0 auto;" id="slideBulletsBox"></ul>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-subtle); padding-top: 14px;">
              <button class="btn" id="btnPrevSlide">← Previous Slide</button>
              <button class="btn btn-primary" id="btnNextSlide">Next Slide (→)</button>
            </div>
          </div>
        </div>
      `;

      const updateSlideCanvas = () => {
        const s = slides[this.slidesState.currentSlide];
        if (!s) return;

        container.querySelector('#slideStageBadge').textContent = `Slide ${this.slidesState.currentSlide + 1} of ${slides.length}`;
        container.querySelector('#slideMainTitle').textContent = s.title;
        container.querySelector('#slideMainSubtitle').textContent = s.subtitle || '';

        const bulletsBox = container.querySelector('#slideBulletsBox');
        bulletsBox.innerHTML = (s.bullets || []).map(b => `
          <li style="font-size: var(--text-sm); display: flex; gap: 10px; line-height: 1.6;">
            <span style="color: var(--accent-cyan);">✦</span>
            <span>${this.escapeHtml(b)}</span>
          </li>
        `).join('');

        container.querySelectorAll('.slide-thumb-card').forEach((t, i) => {
          t.classList.toggle('active', i === this.slidesState.currentSlide);
        });
      };

      container.querySelector('#btnNextSlide')?.addEventListener('click', () => {
        this.slidesState.currentSlide = (this.slidesState.currentSlide + 1) % slides.length;
        updateSlideCanvas();
      });

      container.querySelector('#btnPrevSlide')?.addEventListener('click', () => {
        this.slidesState.currentSlide = (this.slidesState.currentSlide - 1 + slides.length) % slides.length;
        updateSlideCanvas();
      });

      container.querySelector('#btnTogglePresenterMode')?.addEventListener('click', () => {
        container.querySelector('#slidesStudioBox')?.classList.toggle('presenter-fullscreen');
      });

      updateSlideCanvas();

    // 5. MIND MAP NODE-LINK CANVAS
    } else if (mode === 'mindmap') {
      container.innerHTML = `
        <div style="max-width: 960px; margin: 0 auto;">
          <div class="mindmap-canvas-container">
            <div class="mindmap-controls-toolbar">
              <button class="btn btn-ghost" id="btnMmZoomIn">+</button>
              <button class="btn btn-ghost" id="btnMmZoomOut">-</button>
              <button class="btn btn-ghost" id="btnMmReset">Reset</button>
            </div>

            <div style="padding: 30px; height: 100%; overflow: auto;" id="mindmapCanvasBody">
              <div style="display: inline-block; background: var(--bg-card); border: 2px solid var(--accent-violet); border-radius: var(--radius-xl); padding: 14px 24px; font-weight: 800; font-size: var(--text-base); color: var(--accent-violet); margin-bottom: 24px; box-shadow: var(--glow-violet);">
                🧠 ${this.escapeHtml(content.label || doc.originalName)}
              </div>

              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
                ${(content.children || []).map((branch, bIdx) => `
                  <div style="background: var(--bg-card); border: 1.5px solid var(--border-default); border-top: 3px solid var(--accent-cyan); border-radius: var(--radius-lg); padding: 16px;">
                    <div style="font-weight: 700; color: var(--accent-cyan); margin-bottom: 8px; font-size: var(--text-xs);">
                      0${bIdx + 1}. ${this.escapeHtml(branch.label)}
                    </div>
                    <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; padding-left: 10px;">
                      ${(branch.children || []).map(sub => `
                        <li style="font-size: 11.5px; color: var(--text-secondary); line-height: 1.5;">
                          └─ ${this.escapeHtml(sub.label)}
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

    // 6. AUDIO LECTURE STUDIO WITH WAVEFORM & KARAOKE SYNC
    } else if (mode === 'audio_lesson') {
      const sections = content.sections || [];

      container.innerHTML = `
        <div class="audio-studio-card">
          <span class="badge badge-cyan" style="margin-bottom: 10px;">Synced Audio Lecture</span>
          <h2 style="font-size: var(--text-xl); font-weight: 800; margin-bottom: 4px;">${this.escapeHtml(content.title || 'Master Lecture')}</h2>
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 16px;">Web Speech Synthesis • Estimated Duration: ${content.durationMinutes || 6} min</p>

          <!-- Waveform Deck -->
          <div class="audio-waveform-deck" id="audioWaveformDeck">
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
            <div class="waveform-stem"></div>
          </div>

          <div style="font-size: 12px; font-weight: 700; color: var(--accent-cyan); margin-bottom: 16px;" id="audioStatusIndicator">
            Ready to Play
          </div>

          <!-- Controls -->
          <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 16px;">
            <button class="btn btn-primary" id="btnAudioLecturePlay" style="padding: 10px 28px; font-size: 13px; font-weight: 700;">
              ▶ Play Lecture
            </button>
            <button class="btn" id="btnAudioLecturePause">⏸ Pause</button>
            <button class="btn" id="btnAudioLectureStop">⏹ Stop</button>
          </div>

          <!-- Speed Controls -->
          <div style="display: flex; align-items: center; justify-content: center; gap: 6px; margin-bottom: 20px;">
            <span style="font-size: 11px; color: var(--text-tertiary);">Speed:</span>
            <button class="btn btn-ghost badge-cyan" data-speed="1.0" style="font-size: 10.5px; padding: 2px 8px;">1.0x</button>
            <button class="btn btn-ghost" data-speed="1.25" style="font-size: 10.5px; padding: 2px 8px;">1.25x</button>
            <button class="btn btn-ghost" data-speed="1.5" style="font-size: 10.5px; padding: 2px 8px;">1.5x</button>
            <button class="btn btn-ghost" data-speed="2.0" style="font-size: 10.5px; padding: 2px 8px;">2.0x</button>
          </div>

          <!-- Karaoke-Synced Transcript -->
          <div style="background: var(--bg-card); border: 1px solid var(--border-default); border-radius: var(--radius-xl); padding: 16px; max-height: 240px; overflow-y: auto;">
            <div style="font-size: 11px; font-weight: 800; color: var(--text-tertiary); text-transform: uppercase; margin-bottom: 10px; display: flex; justify-content: space-between;">
              <span>Synced Transcript</span>
              <span style="font-size: 10px; font-weight: 400;">Click any line to jump</span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${sections.map((s, idx) => `
                <div class="synced-transcript-row" data-sidx="${idx}">
                  <strong style="color: var(--accent-cyan);">${this.escapeHtml(s.speaker)} [${s.timestamp}]:</strong> ${this.escapeHtml(s.text)}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      this.initAudioLectureEngine(container, content);
    }
  }

  // Review Mode for Mock Exam
  renderExamReviewMode(container, questions, score) {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    container.innerHTML = `
      <div class="exam-studio-container">
        <div style="background: var(--bg-surface); border: 2px solid ${percentage >= 70 ? 'var(--accent-emerald)' : 'var(--accent-amber)'}; border-radius: var(--radius-2xl); padding: 28px; text-align: center; margin-bottom: 24px;">
          <div style="font-size: 36px; margin-bottom: 8px;">${percentage >= 70 ? '🎉' : '📚'}</div>
          <h2 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: 4px;">Exam Completed: ${score} / ${total} (${percentage}%)</h2>
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 16px;">Side-by-Side Review Mode • Verified Explanations</p>
          <button class="btn btn-primary" id="btnRetakeExam">⚡ Retake Mock Exam</button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${questions.map((q, idx) => {
            const userChoice = this.examState.userAnswers[idx];
            const isCorrect = userChoice === (q.correctIndex || 0);

            return `
              <div class="exam-review-card ${isCorrect ? 'correct-card' : 'incorrect-card'}">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                  <span class="badge ${isCorrect ? 'badge-emerald' : 'badge-rose'}">
                    ${isCorrect ? '✓ Correct (+5 Marks)' : '❌ Incorrect (0 Marks)'}
                  </span>
                  <span style="font-size: 11px; color: var(--text-tertiary);">Question 0${idx + 1}</span>
                </div>

                <div style="font-size: var(--text-sm); font-weight: 700; margin-bottom: 12px;">${this.escapeHtml(q.question)}</div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
                  <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-md); font-size: 12px;">
                    <strong style="color: ${isCorrect ? 'var(--accent-emerald)' : 'var(--accent-rose)'};">Your Answer:</strong>
                    <div>${userChoice !== undefined ? (q.options ? q.options[userChoice] : 'Option ' + userChoice) : 'No Answer Selected'}</div>
                  </div>

                  <div style="background: var(--bg-card); padding: 10px; border-radius: var(--radius-md); font-size: 12px;">
                    <strong style="color: var(--accent-emerald);">Correct Solution:</strong>
                    <div>${q.options ? q.options[q.correctIndex || 0] : 'Correct Option'}</div>
                  </div>
                </div>

                <div style="background: var(--bg-input); padding: 12px; border-radius: var(--radius-md); font-size: 11.5px; color: var(--text-secondary);">
                  <strong style="color: var(--accent-cyan);">Detailed Explanation:</strong> ${this.escapeHtml(q.explanation || 'Solution grounded in verified source concepts.')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#btnRetakeExam')?.addEventListener('click', () => {
      this.renderCenterCanvas(store.getState().activeDocument);
    });
  }

  // Audio Player
  initAudioLectureEngine(container, content) {
    const sections = content.sections || [];
    this.audioState.chunks = sections.map((s, idx) => ({
      index: idx,
      speaker: s.speaker || 'Professor AI',
      timestamp: s.timestamp || '00:00',
      text: s.text || ''
    }));

    this.audioState.currentChunkIndex = 0;
    this.audioState.isPlaying = false;
    this.audioState.isPaused = false;

    const playBtn = container.querySelector('#btnAudioLecturePlay');
    const pauseBtn = container.querySelector('#btnAudioLecturePause');
    const stopBtn = container.querySelector('#btnAudioLectureStop');
    const waveform = container.querySelector('#audioWaveformDeck');
    const statusText = container.querySelector('#audioStatusIndicator');

    const updateControls = () => {
      if (this.audioState.isPlaying && !this.audioState.isPaused) {
        playBtn.innerHTML = '⏸ Pause';
        playBtn.classList.add('badge-cyan');
        waveform.classList.add('playing');
        statusText.textContent = `Speaking: Section ${this.audioState.currentChunkIndex + 1} of ${this.audioState.chunks.length}...`;
      } else if (this.audioState.isPaused) {
        playBtn.innerHTML = '▶ Resume';
        playBtn.classList.remove('badge-cyan');
        waveform.classList.remove('playing');
        statusText.textContent = 'Playback Paused';
      } else {
        playBtn.innerHTML = '▶ Play Lecture';
        playBtn.classList.remove('badge-cyan');
        waveform.classList.remove('playing');
        statusText.textContent = 'Ready to Play';
      }

      container.querySelectorAll('.synced-transcript-row').forEach((row, idx) => {
        row.classList.toggle('karaoke-active', idx === this.audioState.currentChunkIndex && this.audioState.isPlaying);
      });
    };

    const speakChunk = () => {
      if (!window.speechSynthesis) return;

      if (this.audioState.currentChunkIndex >= this.audioState.chunks.length) {
        this.stopAudio();
        updateControls();
        statusText.textContent = '✓ Lecture Completed';
        return;
      }

      const chunk = this.audioState.chunks[this.audioState.currentChunkIndex];
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(chunk.text);
      utter.rate = this.audioState.playbackRate;
      utter.pitch = 1.0;

      utter.onend = () => {
        if (this.audioState.isPlaying && !this.audioState.isPaused) {
          this.audioState.currentChunkIndex++;
          speakChunk();
        }
      };

      utter.onerror = () => {
        if (this.audioState.isPlaying) {
          this.audioState.currentChunkIndex++;
          speakChunk();
        }
      };

      this.audioState.utterance = utter;
      this.audioState.isPlaying = true;
      this.audioState.isPaused = false;
      window.speechSynthesis.speak(utter);
      updateControls();
    };

    playBtn?.addEventListener('click', () => {
      if (!this.audioState.isPlaying) {
        this.audioState.currentChunkIndex = 0;
        speakChunk();
      } else if (this.audioState.isPaused) {
        this.audioState.isPaused = false;
        speakChunk();
      } else {
        this.pauseAudio();
        updateControls();
      }
    });

    pauseBtn?.addEventListener('click', () => {
      if (this.audioState.isPlaying && !this.audioState.isPaused) {
        this.pauseAudio();
        updateControls();
      }
    });

    stopBtn?.addEventListener('click', () => {
      this.stopAudio();
      updateControls();
    });

    container.querySelectorAll('[data-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.audioState.playbackRate = parseFloat(btn.dataset.speed);
        container.querySelectorAll('[data-speed]').forEach(b => b.classList.remove('badge-cyan'));
        btn.classList.add('badge-cyan');
        if (this.audioState.isPlaying && !this.audioState.isPaused) {
          speakChunk();
        }
      });
    });

    container.querySelectorAll('.synced-transcript-row').forEach((row, idx) => {
      row.addEventListener('click', () => {
        this.audioState.currentChunkIndex = idx;
        speakChunk();
      });
    });
  }

  pauseAudio() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    this.audioState.isPaused = true;
  }

  stopAudio() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    this.audioState.isPlaying = false;
    this.audioState.isPaused = false;
    this.audioState.currentChunkIndex = 0;
  }

  renderMarkdown(md) {
    if (!md) return '';
    return md
      .replace(/^# (.*$)/gim, '<h1 style="font-size: 22px; font-weight: 800; margin-bottom: 12px; color: var(--accent-cyan);">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 style="font-size: 16px; font-weight: 700; margin-top: 16px; margin-bottom: 8px; color: var(--text-primary);">$1</h2>')
      .replace(/^> (.*$)/gim, '<blockquote style="border-left: 3px solid var(--accent-cyan); padding-left: 12px; color: var(--text-secondary); margin-bottom: 12px;">$1</blockquote>')
      .replace(/^\* (.*$)/gim, '<li style="margin-left: 20px; margin-bottom: 6px;">$1</li>')
      .replace(/\n/gim, '<br>');
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
