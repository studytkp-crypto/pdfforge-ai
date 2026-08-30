/**
 * StudyPdfAI — "Study Desk at Night" Scholarly Practice Dashboard
 * Core Motif: The Ebbinghaus Memory Decay Curve & Spaced Repetition Engine
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class DashboardView {
  constructor(container) {
    this.container = container;
    this.stats = null;
  }

  async render() {
    const state = store.getState();
    const user = state.user || { name: 'Scholar', email: 'user@studypdfai.com' };

    this.container.innerHTML = `
      <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px;">
        
        <!-- 1. Header & Quick Actions -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--line-hairline); padding-bottom: 20px;">
          <div>
            <div class="font-label" style="margin-bottom: 6px; color: var(--accent-ember);">Spaced Repetition & Retention Engine</div>
            <h1 class="font-display" style="font-size: 32px; font-weight: 800; color: var(--ink-primary); line-height: 1.15;">
              Study Desk
            </h1>
            <p style="font-size: 13px; color: var(--ink-muted); margin-top: 4px;">
              Calibrated to memory decay curves. Review today to keep retention at peak strength.
            </p>
          </div>

          <div style="display: flex; gap: 10px; align-items: center;">
            <button class="btn btn-ghost" id="btnLaunchTutorMode">
              🎓 AI Tutor Mode
            </button>
            <button class="btn btn-primary" id="btnDashboardUpload">
              + Feed Document
            </button>
          </div>
        </div>

        <!-- 2. Hero Practice & Retention Meter (Big Serif Number + Mono Stats) -->
        <div class="dashboard-card" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; align-items: center;">
          <div>
            <div class="font-label" style="margin-bottom: 8px;">Today's Active Recall Target</div>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 12px;">
              <span class="font-display" style="font-size: 64px; font-weight: 800; color: var(--ink-primary); line-height: 1;" id="heroReviewsCount">24</span>
              <span class="font-mono" style="font-size: 24px; color: var(--ink-muted);">/ 40 cards</span>
            </div>
            <div style="font-size: 13px; color: var(--ink-muted); margin-bottom: 20px;">
              16 items scheduled for spaced review before memory threshold drops below 80%.
            </div>

            <!-- Monospace Secondary Data Grid -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; border-top: 1px solid var(--line-hairline); padding-top: 16px;">
              <div>
                <div class="font-label">14-Day Streak</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--accent-ember); margin-top: 4px;">14 Days</div>
              </div>
              <div>
                <div class="font-label">Retention Rate</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--mastery-strong); margin-top: 4px;">92.4%</div>
              </div>
              <div>
                <div class="font-label">Exam Horizon</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--ink-primary); margin-top: 4px;">18 Days</div>
              </div>
            </div>
          </div>

          <!-- Signature Motif: Living Ebbinghaus Decay Curve & Sparkline -->
          <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="font-label">Ebbinghaus Memory Curve (14-Day Trajectory)</span>
              <span class="font-mono" style="font-size: 11px; color: var(--mastery-strong);">Peak Stability</span>
            </div>

            <div style="width: 100%; height: 120px;">
              <svg viewBox="0 0 400 120" style="width: 100%; height: 100%; overflow: visible;">
                <defs>
                  <linearGradient id="decayCurveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#FF6B35" stop-opacity="0.25"/>
                    <stop offset="100%" stop-color="#FF6B35" stop-opacity="0.0"/>
                  </linearGradient>
                </defs>
                <!-- Hairline Axis Lines -->
                <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>
                <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>
                <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>

                <!-- Decay Area -->
                <polygon points="0,70 60,35 120,48 180,22 240,40 300,65 360,28 400,20 400,110 0,110" fill="url(#decayCurveGrad)"/>

                <!-- Glowing Hairline Curve -->
                <polyline points="0,70 60,35 120,48 180,22 240,40 300,65 360,28 400,20" fill="none" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>

                <!-- Measured Data Dots -->
                <circle cx="0" cy="70" r="3" fill="#FF6B35"/>
                <circle cx="60" cy="35" r="3" fill="#4ADE80"/>
                <circle cx="120" cy="48" r="3" fill="#FF6B35"/>
                <circle cx="180" cy="22" r="3.5" fill="#4ADE80"/>
                <circle cx="240" cy="40" r="3" fill="#FF6B35"/>
                <circle cx="300" cy="65" r="3" fill="#E85D5D"/>
                <circle cx="360" cy="28" r="3" fill="#4ADE80"/>
                <circle cx="400" cy="20" r="4" fill="#FF6B35" stroke="#EDEAE2" stroke-width="1.5"/>
              </svg>
            </div>

            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-faint); margin-top: 8px;">
              <span>Day -14</span>
              <span>Day -7</span>
              <span style="color: var(--accent-ember);">Today (92%)</span>
            </div>
          </div>
        </div>

        <!-- 3. Revision Engine — 4 Connected Stages of the Decay Curve -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <div>
              <h2 class="font-display" style="font-size: 18px; font-weight: 700;">Revision Engine</h2>
              <div style="font-size: 12px; color: var(--ink-muted);">Continuous memory consolidation across four retention states.</div>
            </div>
            <button class="btn btn-ghost" id="btnOpenMistakeNotebook" style="font-size: 11.5px; padding: 5px 12px;">
              📕 Mistake Notebook
            </button>
          </div>

          <div class="revision-stages-strip">
            <!-- Stage 1: Strong / Retained -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--mastery-strong);">Strong Material</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--mastery-strong);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--ink-primary); margin: 12px 0 4px 0;">108</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Interval: 14+ Days</div>
            </div>

            <!-- Stage 2: Needs Revision -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--mastery-fading);">Fading Memory</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--mastery-fading);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--mastery-fading); margin: 12px 0 4px 0;">26</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Review within 48h</div>
            </div>

            <!-- Stage 3: Weak / Forgotten -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--mastery-weak);">Weak Concepts</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--mastery-weak);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--mastery-weak); margin: 12px 0 4px 0;">9</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Immediate active recall</div>
            </div>

            <!-- Stage 4: Today's Review Queue -->
            <div class="revision-stage-card" style="background: var(--bg-surface-raised); border-left: 2px solid var(--accent-ember);">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-ember);">Due Today</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-ember);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--accent-ember); margin: 12px 0 4px 0;">16</div>
              <button class="btn btn-primary" id="btnStartDueReviews" style="font-size: 11px; padding: 4px 10px; width: 100%; margin-top: 6px;">
                Begin Review →
              </button>
            </div>
          </div>
        </div>

        <!-- 4. Six Dedicated Study Studios -->
        <div>
          <div class="font-label" style="margin-bottom: 12px; color: var(--ink-muted);">Six Core Study Studios</div>
          
          <div class="quick-actions-grid">
            <div class="quick-action-card" data-action="notes">
              <div class="qa-icon-bubble">📝</div>
              <div class="qa-title">Cornell Notes</div>
              <div class="qa-desc">3-Zone cues, source-ordered notes, synthesis summary.</div>
            </div>

            <div class="quick-action-card" data-action="flashcards">
              <div class="qa-icon-bubble">🎴</div>
              <div class="qa-title">Active Recall Cards</div>
              <div class="qa-desc">Single-concept front & verified back definition.</div>
            </div>

            <div class="quick-action-card" data-action="exam">
              <div class="qa-icon-bubble">⏱️</div>
              <div class="qa-title">Timed Mock Exam</div>
              <div class="qa-desc">Calibrated MCQs with source citations.</div>
            </div>

            <div class="quick-action-card" data-action="presentation">
              <div class="qa-icon-bubble">📊</div>
              <div class="qa-title">Slide Deck</div>
              <div class="qa-desc">Parallel structured facts & presenter notes.</div>
            </div>

            <div class="quick-action-card" data-action="mindmap">
              <div class="qa-icon-bubble">🧠</div>
              <div class="qa-title">Retention Mind Map</div>
              <div class="qa-desc">Hierarchical tree color-graded by memory status.</div>
            </div>

            <div class="quick-action-card" data-action="audio_lesson">
              <div class="qa-icon-bubble">🎙️</div>
              <div class="qa-title">Audio Lecture</div>
              <div class="qa-desc">Grounded spoken script with pause markers.</div>
            </div>
          </div>
        </div>

        <!-- 5. Document Library Section -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <div>
              <h2 class="font-display" style="font-size: 18px; font-weight: 700;">Document Repository</h2>
              <div style="font-size: 12px; color: var(--ink-muted);">Source materials indexed for zero-hallucination extraction.</div>
            </div>
            <span class="font-mono" style="font-size: 12px; color: var(--ink-muted);" id="docCountLabel">Loading...</span>
          </div>

          <div class="docs-grid" id="dashboardDocsGrid">
            <div style="padding: 30px; text-align: center; color: var(--ink-muted); grid-column: 1/-1;">Loading documents...</div>
          </div>
        </div>

      </div>
    `;

    this.bindEvents();
    await this.loadDashboardData();
  }

  bindEvents() {
    this.container.querySelector('#btnDashboardUpload')?.addEventListener('click', () => {
      window.pdfForgeApp.uploadModal.open();
    });

    this.container.querySelector('#btnLaunchTutorMode')?.addEventListener('click', () => {
      this.openTutorModal();
    });

    this.container.querySelector('#btnOpenMistakeNotebook')?.addEventListener('click', () => {
      this.openMistakeModal();
    });

    this.container.querySelector('#btnStartDueReviews')?.addEventListener('click', () => {
      store.state.activeGenerationType = 'flashcards';
      const activeDoc = store.getState().activeDocument;
      if (activeDoc) {
        store.setView('viewer');
      } else {
        window.pdfForgeApp.uploadModal.open();
      }
    });

    // Quick Action Clicks
    this.container.querySelectorAll('[data-action]').forEach(card => {
      card.addEventListener('click', () => {
        const action = card.dataset.action;
        store.state.activeGenerationType = action;
        const activeDoc = store.getState().activeDocument;
        if (activeDoc) {
          store.setView('viewer');
        } else {
          window.pdfForgeApp.uploadModal.open();
        }
      });
    });
  }

  async loadDashboardData() {
    const grid = this.container.querySelector('#dashboardDocsGrid');
    const countLabel = this.container.querySelector('#docCountLabel');
    if (!grid) return;

    try {
      const res = await APIClient.getDocuments();
      const docs = res.documents || [];
      store.setDocuments(docs);

      if (countLabel) countLabel.textContent = `${docs.length} Source Document(s)`;

      if (docs.length > 0 && !store.getState().activeDocument) {
        store.setActiveDocument(docs[0]);
      }

      if (docs.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 48px; background: var(--bg-surface); border: 1px dashed var(--line-hairline-bright); border-radius: var(--radius-lg); text-align: center;">
            <div style="font-size: 32px; margin-bottom: 12px; color: var(--accent-ember);">📚</div>
            <h3 class="font-display" style="font-size: 16px; font-weight: 700; margin-bottom: 6px;">No Source Documents Uploaded</h3>
            <p style="font-size: 12px; color: var(--ink-muted); margin-bottom: 20px;">Feed a textbook chapter, lecture notes, or PDF to begin structured memory retention.</p>
            <button class="btn btn-primary" id="btnEmptyUpload">+ Feed First Document</button>
          </div>
        `;
        grid.querySelector('#btnEmptyUpload')?.addEventListener('click', () => {
          window.pdfForgeApp.uploadModal.open();
        });
        return;
      }

      grid.innerHTML = docs.map(doc => `
        <div class="doc-card" data-docid="${doc.id}">
          <div>
            <div class="doc-card-header">
              <span class="badge badge-cyan">${this.getMimeBadge(doc.mimeType, doc.originalName)}</span>
              <span class="font-mono" style="font-size: 11px; color: var(--ink-muted);">${doc.pageCount || 1} Pages</span>
            </div>
            <div class="doc-card-title">${this.escapeHtml(doc.originalName)}</div>
            <div class="doc-card-summary">${this.escapeHtml(doc.summary || 'Indexed for zero-hallucination active recall.')}</div>
          </div>

          <div class="doc-card-footer">
            <span>📅 ${new Date(doc.createdAt).toLocaleDateString()}</span>
            <span style="color: var(--accent-ember); font-weight: 600;">Open Workspace →</span>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('.doc-card').forEach(card => {
        card.addEventListener('click', () => {
          const docId = card.dataset.docid;
          const found = docs.find(d => d.id === docId);
          if (found) {
            store.setActiveDocument(found);
            store.setView('viewer');
          }
        });
      });
    } catch (err) {
      grid.innerHTML = `<div style="grid-column: 1/-1; padding: 20px; color: var(--mastery-weak); text-align: center;">Failed to load documents: ${this.escapeHtml(err.message)}</div>`;
    }
  }

  // --------------------------------------------------------------------------
  // AI Tutor Mode Modal
  // --------------------------------------------------------------------------
  async openTutorModal() {
    const doc = store.getState().activeDocument;
    const docTitle = doc ? doc.originalName : 'Active Document';

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" style="width: 720px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">Socratic AI Tutor</div>
            <h2 class="modal-title font-display">Chapter-by-Chapter Guided Mastery</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseTutorModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;" id="tutorModalBody">
          <!-- Tutor Controls Bar -->
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-base); padding: 10px 16px; border: 1px solid var(--line-hairline); border-radius: var(--radius-sm); margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="font-label">Level:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorBeginner" style="font-size: 11px; padding: 3px 10px;">Beginner</button>
              <button class="btn btn-ghost" id="btnTutorJee" style="font-size: 11px; padding: 3px 10px;">Advanced / Rigor</button>
            </div>

            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="font-label">Language:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorEnglish" style="font-size: 11px; padding: 3px 10px;">English</button>
              <button class="btn btn-ghost" id="btnTutorHindi" style="font-size: 11px; padding: 3px 10px;">Hinglish</button>
            </div>
          </div>

          <div id="tutorLessonContainer">
            <div style="text-align: center; padding: 40px;">
              <div class="linear-progress-track" style="max-width: 200px; margin: 0 auto 12px auto;">
                <div class="linear-progress-fill"></div>
              </div>
              <div style="font-size: 13px; font-weight: 600; color: var(--accent-ember);">Synthesizing structured topic lesson...</div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector('#btnCloseTutorModal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    let currentLevel = 'beginner';
    let currentLanguage = 'english';
    let currentTopicIndex = 0;

    const loadLesson = async () => {
      const container = modal.querySelector('#tutorLessonContainer');
      container.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <div class="linear-progress-track" style="max-width: 200px; margin: 0 auto 12px auto;">
            <div class="linear-progress-fill"></div>
          </div>
          <div style="font-size: 13px; font-weight: 600; color: var(--accent-ember);">Extracting concepts from source...</div>
        </div>
      `;

      try {
        const res = await APIClient.getTutorLesson(doc ? doc.id : null, currentTopicIndex, currentLevel, currentLanguage);
        const lesson = res.lesson;

        container.innerHTML = `
          <div>
            <!-- Topic Header -->
            <div style="border-bottom: 1px solid var(--line-hairline); padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span class="badge badge-cyan">Topic ${lesson.topicNumber} of ${lesson.totalTopics}</span>
                <h3 class="font-display" style="font-size: 18px; font-weight: 700; margin-top: 4px;">${this.escapeHtml(lesson.topicTitle)}</h3>
              </div>
              <button class="btn btn-ghost" id="btnSpeakTutor" style="font-size: 11px;">
                🎙️ Audio Recite
              </button>
            </div>

            <!-- Step 1: AI Explains -->
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-left: 2px solid var(--accent-ember); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 14px;">
              <div class="font-label" style="color: var(--accent-ember); margin-bottom: 6px;">
                Step 1: Core Concept Breakdown
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--ink-primary);">
                ${this.escapeHtml(lesson.explanation)}
              </div>
            </div>

            <!-- Step 2: Real-World Analogy -->
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-left: 2px solid var(--mastery-strong); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 20px;">
              <div class="font-label" style="color: var(--mastery-strong); margin-bottom: 6px;">
                Step 2: Practical Context & Analogy
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--ink-muted);">
                ${this.escapeHtml(lesson.realWorldExample)}
              </div>
            </div>

            <!-- Step 3: Check Understanding -->
            <div style="border-top: 1px solid var(--line-hairline); padding-top: 18px;">
              <div class="font-label" style="color: var(--mastery-fading); margin-bottom: 12px;">
                Step 3: Diagnostic Active Recall (3 Questions)
              </div>

              <div style="display: flex; flex-direction: column; gap: 14px;">
                ${(lesson.checkQuestions || []).map((q, qIdx) => `
                  <div class="tutor-q-card" data-qidx="${qIdx}" style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-sm); padding: 14px;">
                    <div style="font-weight: 600; font-size: 13px; margin-bottom: 10px;">Q${qIdx + 1}. ${this.escapeHtml(q.question)}</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                      ${(q.options || []).map((opt, oIdx) => `
                        <button class="tutor-opt-btn btn btn-ghost" data-q="${qIdx}" data-opt="${oIdx}" style="font-size: 12px; text-align: left; justify-content: flex-start; padding: 8px 12px;">
                          ${['A', 'B', 'C', 'D'][oIdx]}. ${this.escapeHtml(opt)}
                        </button>
                      `).join('')}
                    </div>
                    <div class="tutor-feedback-box" style="display: none; margin-top: 10px; padding: 10px; border-radius: var(--radius-xs); font-size: 12px;"></div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Navigation -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 24px; border-top: 1px solid var(--line-hairline); padding-top: 16px;">
              <button class="btn btn-ghost" id="btnPrevTopic" ${currentTopicIndex <= 0 ? 'disabled' : ''}>← Previous</button>
              <button class="btn btn-primary" id="btnNextTopic">Next Topic (${currentTopicIndex + 2}) →</button>
            </div>
          </div>
        `;

        // Audio Recite
        container.querySelector('#btnSpeakTutor')?.addEventListener('click', () => {
          if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(`${lesson.topicTitle}. ${lesson.explanation}`);
            window.speechSynthesis.speak(utter);
          }
        });

        // Answer options
        container.querySelectorAll('.tutor-opt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const qIdx = parseInt(btn.dataset.q, 10);
            const optIdx = parseInt(btn.dataset.opt, 10);
            const qData = lesson.checkQuestions[qIdx];
            const isCorrect = optIdx === qData.correctIndex;
            const parentCard = btn.closest('.tutor-q-card');
            const feedbackBox = parentCard.querySelector('.tutor-feedback-box');

            parentCard.querySelectorAll('.tutor-opt-btn').forEach(b => {
              b.style.borderColor = 'var(--line-hairline)';
              b.style.background = 'transparent';
            });

            if (isCorrect) {
              btn.style.borderColor = 'var(--mastery-strong)';
              btn.style.background = 'var(--mastery-strong-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--mastery-strong-subtle)';
              feedbackBox.style.color = 'var(--mastery-strong)';
              feedbackBox.innerHTML = `✓ <strong>Retained!</strong> Concept mastered.`;
            } else {
              btn.style.borderColor = 'var(--mastery-weak)';
              btn.style.background = 'var(--mastery-weak-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--mastery-weak-subtle)';
              feedbackBox.style.color = 'var(--mastery-weak)';
              feedbackBox.innerHTML = `❌ <strong>Needs Review.</strong> ${this.escapeHtml(qData.reteachHint)}`;

              APIClient.logMistake({
                question: qData.question,
                userAnswer: qData.options[optIdx],
                correctAnswer: qData.options[qData.correctIndex],
                mistakeType: 'Concept Mistake',
                explanation: qData.reteachHint,
                documentName: docTitle
              });
            }
          });
        });

        container.querySelector('#btnNextTopic')?.addEventListener('click', () => {
          currentTopicIndex++;
          loadLesson();
        });

        container.querySelector('#btnPrevTopic')?.addEventListener('click', () => {
          if (currentTopicIndex > 0) {
            currentTopicIndex--;
            loadLesson();
          }
        });
      } catch (err) {
        container.innerHTML = `<div style="padding: 20px; color: var(--mastery-weak); text-align: center;">Tutor error: ${this.escapeHtml(err.message)}</div>`;
      }
    };

    modal.querySelector('#btnTutorBeginner').addEventListener('click', () => {
      currentLevel = 'beginner';
      modal.querySelector('#btnTutorBeginner').classList.add('badge-cyan');
      modal.querySelector('#btnTutorJee').classList.remove('badge-cyan');
      loadLesson();
    });

    modal.querySelector('#btnTutorJee').addEventListener('click', () => {
      currentLevel = 'jee';
      modal.querySelector('#btnTutorJee').classList.add('badge-cyan');
      modal.querySelector('#btnTutorBeginner').classList.remove('badge-cyan');
      loadLesson();
    });

    modal.querySelector('#btnTutorEnglish').addEventListener('click', () => {
      currentLanguage = 'english';
      modal.querySelector('#btnTutorEnglish').classList.add('badge-cyan');
      modal.querySelector('#btnTutorHindi').classList.remove('badge-cyan');
      loadLesson();
    });

    modal.querySelector('#btnTutorHindi').addEventListener('click', () => {
      currentLanguage = 'hindi';
      modal.querySelector('#btnTutorHindi').classList.add('badge-cyan');
      modal.querySelector('#btnTutorEnglish').classList.remove('badge-cyan');
      loadLesson();
    });

    loadLesson();
  }

  // --------------------------------------------------------------------------
  // Mistake Notebook Modal
  // --------------------------------------------------------------------------
  async openMistakeModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" style="width: 680px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--mastery-weak); margin-bottom: 2px;">Mistake Notebook</div>
            <h2 class="modal-title font-display">Targeted Error Consolidation</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseMistakeModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 70vh; overflow-y: auto;" id="mistakesListBody">
          <div style="text-align: center; padding: 20px; color: var(--ink-muted);">Loading logged mistakes...</div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector('#btnCloseMistakeModal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    try {
      const res = await APIClient.getMistakes();
      const mistakes = res.mistakeNotebook || [];
      const body = modal.querySelector('#mistakesListBody');

      if (mistakes.length === 0) {
        body.innerHTML = `
          <div style="text-align: center; padding: 30px;">
            <h3 class="font-display" style="font-size: 16px; margin-bottom: 4px;">No Weak Concepts Recorded</h3>
            <p style="font-size: 12px; color: var(--ink-muted);">Diagnostic errors during mock exams and tutor lessons will appear here for targeted revision.</p>
          </div>
        `;
        return;
      }

      body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
          ${mistakes.map(m => `
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-left: 2px solid var(--mastery-weak); border-radius: var(--radius-sm); padding: 16px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span class="badge badge-rose">${this.escapeHtml(m.mistakeType || 'Concept Mistake')}</span>
                <span class="font-mono" style="font-size: 11px; color: var(--ink-muted);">${this.escapeHtml(m.documentName || 'Document')}</span>
              </div>
              <div style="font-size: 13px; font-weight: 600; margin-bottom: 10px;">${this.escapeHtml(m.question)}</div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; margin-bottom: 10px;">
                <div style="background: var(--mastery-weak-subtle); padding: 8px 12px; border-radius: var(--radius-xs); color: var(--mastery-weak);">
                  <strong>Your Input:</strong> ${this.escapeHtml(m.userAnswer)}
                </div>
                <div style="background: var(--mastery-strong-subtle); padding: 8px 12px; border-radius: var(--radius-xs); color: var(--mastery-strong);">
                  <strong>Verified:</strong> ${this.escapeHtml(m.correctAnswer)}
                </div>
              </div>

              <div style="background: var(--bg-surface); padding: 10px 12px; border-radius: var(--radius-xs); font-size: 12px; color: var(--ink-muted); line-height: 1.5;">
                <strong style="color: var(--accent-ember);">Source Reteach:</strong> ${this.escapeHtml(m.explanation)}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } catch (err) {
      modal.querySelector('#mistakesListBody').innerHTML = `<div style="color: var(--mastery-weak); padding: 20px;">Error: ${err.message}</div>`;
    }
  }

  getMimeBadge(mime, filename) {
    if (filename.endsWith('.pdf') || mime === 'application/pdf') return 'PDF';
    if (filename.endsWith('.docx') || filename.endsWith('.doc')) return 'DOCX';
    return 'NOTES';
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
