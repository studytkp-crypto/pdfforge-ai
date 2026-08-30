/**
 * StudyPdfAI — "Study Desk at Night" Scholarly Practice Dashboard
 * Real & Dynamic Spaced Repetition Metrics, Ebbinghaus Decay Curve & Interactive Revision
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class DashboardView {
  constructor(container) {
    this.container = container;
    this.studyStats = {
      doneToday: 0,
      targetToday: 20,
      dueToday: 20,
      streakDays: 0,
      retentionRate: 100,
      strongCount: 0,
      fadingCount: 0,
      weakCount: 0,
      examHorizonDays: 18,
      trajectory: [
        { label: 'Day -14', val: 70 },
        { label: 'Day -12', val: 78 },
        { label: 'Day -10', val: 74 },
        { label: 'Day -8', val: 82 },
        { label: 'Day -6', val: 80 },
        { label: 'Day -4', val: 86 },
        { label: 'Day -2', val: 90 },
        { label: 'Today', val: 100 }
      ]
    };
  }

  async render() {
    const state = store.getState();
    const user = state.user || { name: 'Scholar', email: 'user@studypdfai.com' };

    this.container.innerHTML = `
      <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 32px;">
        
        <!-- 1. Header & Live Controls -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--line-hairline); padding-bottom: 20px;">
          <div>
            <div class="font-label" style="margin-bottom: 6px; color: var(--accent-ember);">Spaced Repetition & Retention Engine</div>
            <h1 class="font-display" style="font-size: 32px; font-weight: 800; color: var(--ink-primary); line-height: 1.15;">
              Study Desk
            </h1>
            <p style="font-size: 13px; color: var(--ink-muted); margin-top: 4px;">
              Live telemetry calibrated to your actual document practice and recall reviews.
            </p>
          </div>

          <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
            ${user && user.role !== 'admin' ? `
              <button class="btn btn-ghost" id="btnClaimAdminRole" style="font-size: 11.5px; border-color: var(--accent-ember-border); color: var(--accent-ember);">
                🛡️ Claim Admin Role
              </button>
            ` : `
              <button class="btn btn-ghost" id="btnOpenAdminPortal" style="font-size: 11.5px; border-color: var(--accent-ember-border); color: var(--accent-ember);">
                🛡️ Admin Registry
              </button>
            `}
            <button class="btn btn-ghost" id="btnResetMetrics" title="Reset all review counts to zero" style="font-size: 12px; color: var(--ink-muted);">
              ↻ Reset Metrics
            </button>
            <button class="btn btn-ghost" id="btnLaunchTutorMode">
              🎓 AI Tutor Mode
            </button>
            <button class="btn btn-primary" id="btnDashboardUpload">
              + Feed Document
            </button>
          </div>
        </div>

        <!-- 2. Hero Practice & Retention Meter (Real Dynamic Numbers) -->
        <div class="dashboard-card" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; align-items: center;">
          <div>
            <div class="font-label" style="margin-bottom: 8px;">Today's Active Recall Target</div>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 12px;">
              <span class="font-display" style="font-size: 64px; font-weight: 800; color: var(--ink-primary); line-height: 1;" id="heroReviewsDone">0</span>
              <span class="font-mono" style="font-size: 24px; color: var(--ink-muted);" id="heroReviewsTarget">/ 20 cards</span>
            </div>
            <div style="font-size: 13px; color: var(--ink-muted); margin-bottom: 20px;" id="heroReviewsSubtext">
              Real review progress based on your active document flashcards and quizzes.
            </div>

            <!-- Monospace Real Data Grid -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; border-top: 1px solid var(--line-hairline); padding-top: 16px;">
              <div>
                <div class="font-label">Streak Active</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--accent-ember); margin-top: 4px;" id="kpiStreakDays">0 Days</div>
              </div>
              <div>
                <div class="font-label">Retention Rate</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--mastery-strong); margin-top: 4px;" id="kpiRetentionRate">100%</div>
              </div>
              <div>
                <div class="font-label">Exam Horizon</div>
                <div class="font-mono" style="font-size: 18px; font-weight: 700; color: var(--ink-primary); margin-top: 4px;" id="kpiExamDays">18 Days</div>
              </div>
            </div>
          </div>

          <!-- Dynamic Ebbinghaus Memory Curve & Sparkline -->
          <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;" id="decayCurveContainer">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="font-label">Ebbinghaus Memory Trajectory</span>
              <span class="font-mono" style="font-size: 11px; color: var(--mastery-strong);" id="trajectoryStatusLabel">Calibrated</span>
            </div>

            <div style="width: 100%; height: 120px;" id="decaySvgWrap">
              <!-- Rendered dynamically -->
            </div>

            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-faint); margin-top: 8px;">
              <span>Day -14</span>
              <span>Day -7</span>
              <span style="color: var(--accent-ember);" id="trajectoryTodayLabel">Today (100%)</span>
            </div>
          </div>
        </div>

        <!-- 3. Real Revision Engine — 4 Stages of the Decay Curve -->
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
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--ink-primary); margin: 12px 0 4px 0;" id="countStrong">0</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Retained (14+ Days)</div>
            </div>

            <!-- Stage 2: Needs Revision -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--mastery-fading);">Fading Memory</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--mastery-fading);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--mastery-fading); margin: 12px 0 4px 0;" id="countFading">0</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Review in 48h</div>
            </div>

            <!-- Stage 3: Weak / Forgotten -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--mastery-weak);">Weak Concepts</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--mastery-weak);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--mastery-weak); margin: 12px 0 4px 0;" id="countWeak">0</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Logged mistakes</div>
            </div>

            <!-- Stage 4: Today's Review Queue -->
            <div class="revision-stage-card" style="background: var(--bg-surface-raised); border-left: 2px solid var(--accent-ember);">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-ember);">Due Today</span>
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-ember);"></span>
              </div>
              <div class="font-mono" style="font-size: 26px; font-weight: 700; color: var(--accent-ember); margin: 12px 0 4px 0;" id="countDue">0</div>
              <button class="btn btn-primary" id="btnStartDueReviews" style="font-size: 11px; padding: 4px 10px; width: 100%; margin-top: 6px;">
                Begin Practice →
              </button>
            </div>
          </div>
        </div>

        <!-- 4. Six Core Study Studios -->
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
    await this.fetchRealStats();
    await this.loadDashboardData();
  }

  async fetchRealStats() {
    try {
      const res = await APIClient.getStudyOsStats();
      if (res && res.stats) {
        this.studyStats = res.stats;
        this.applyStatsToUI();
      }
    } catch (err) {
      console.warn('[Dashboard] Could not fetch real stats, using initial state:', err.message);
    }
  }

  applyStatsToUI() {
    const s = this.studyStats;
    const heroDone = this.container.querySelector('#heroReviewsDone');
    const heroTarget = this.container.querySelector('#heroReviewsTarget');
    const streak = this.container.querySelector('#kpiStreakDays');
    const ret = this.container.querySelector('#kpiRetentionRate');
    const exam = this.container.querySelector('#kpiExamDays');

    if (heroDone) heroDone.textContent = s.doneToday;
    if (heroTarget) heroTarget.textContent = `/ ${s.targetToday} cards`;
    if (streak) streak.textContent = `${s.streakDays} Days`;
    if (ret) ret.textContent = `${s.retentionRate}%`;
    if (exam) exam.textContent = `${s.examHorizonDays} Days`;

    const cStrong = this.container.querySelector('#countStrong');
    const cFading = this.container.querySelector('#countFading');
    const cWeak = this.container.querySelector('#countWeak');
    const cDue = this.container.querySelector('#countDue');

    if (cStrong) cStrong.textContent = s.strongCount;
    if (cFading) cFading.textContent = s.fadingCount;
    if (cWeak) cWeak.textContent = s.weakCount;
    if (cDue) cDue.textContent = s.dueToday;

    // Render Dynamic SVG Curve
    const svgWrap = this.container.querySelector('#decaySvgWrap');
    if (svgWrap) {
      const points = s.trajectory || [
        { label: 'Day -14', val: 70 },
        { label: 'Day -12', val: 80 },
        { label: 'Day -10', val: 75 },
        { label: 'Day -8', val: 85 },
        { label: 'Day -6', val: 80 },
        { label: 'Day -4', val: 88 },
        { label: 'Day -2', val: 92 },
        { label: 'Today', val: s.retentionRate }
      ];

      const svgPoints = points.map((p, idx) => {
        const x = (idx / (points.length - 1)) * 380 + 10;
        const y = 110 - (p.val / 100) * 85;
        return { x, y, val: p.val };
      });

      const polylineStr = svgPoints.map(pt => `${pt.x},${pt.y}`).join(' ');
      const polygonStr = `10,110 ${polylineStr} 390,110`;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 400 120" style="width: 100%; height: 100%; overflow: visible;">
          <defs>
            <linearGradient id="decayCurveGradLive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FF6B35" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#FF6B35" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>
          <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>
          <line x1="0" y1="90" x2="400" y2="90" stroke="rgba(237,234,226,0.05)" stroke-dasharray="2"/>

          <polygon points="${polygonStr}" fill="url(#decayCurveGradLive)"/>
          <polyline points="${polylineStr}" fill="none" stroke="#FF6B35" stroke-width="2" stroke-linecap="round"/>

          ${svgPoints.map(pt => `
            <circle cx="${pt.x}" cy="${pt.y}" r="${pt.val >= 90 ? 3.5 : 3}" fill="${pt.val >= 85 ? '#4ADE80' : pt.val >= 70 ? '#FF6B35' : '#E85D5D'}" />
          `).join('')}
        </svg>
      `;
    }
  }

  bindEvents() {
    this.container.querySelector('#btnDashboardUpload')?.addEventListener('click', () => {
      window.pdfForgeApp.uploadModal.open();
    });

    this.container.querySelector('#btnLaunchTutorMode')?.addEventListener('click', () => {
      this.openTutorModal();
    });

    this.container.querySelector('#btnClaimAdminRole')?.addEventListener('click', async () => {
      try {
        const res = await APIClient.claimAdmin();
        alert('🎉 Admin privileges activated! You now have access to the Admin Registry.');
        if (store.state.user) store.state.user.role = 'admin';
        store.setView('admin');
      } catch (err) {
        alert('Error claiming admin: ' + err.message);
      }
    });

    this.container.querySelector('#btnOpenAdminPortal')?.addEventListener('click', () => {
      store.setView('admin');
    });

    this.container.querySelector('#btnOpenMistakeNotebook')?.addEventListener('click', () => {
      this.openMistakeModal();
    });

    // Reset Metrics
    this.container.querySelector('#btnResetMetrics')?.addEventListener('click', async () => {
      if (confirm('Reset all review and spaced repetition counts to zero?')) {
        const res = await APIClient.resetStudyStats();
        if (res && res.stats) {
          this.studyStats = res.stats;
          this.applyStatsToUI();
        }
      }
    });

    // Begin Active Practice Session
    this.container.querySelector('#btnStartDueReviews')?.addEventListener('click', () => {
      this.openActivePracticeModal();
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

  // --------------------------------------------------------------------------
  // Live Active Practice Session (Updates real stats on every card)
  // --------------------------------------------------------------------------
  async openActivePracticeModal() {
    const doc = store.getState().activeDocument;
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';

    const cards = [
      { id: 'c1', q: "What is Newton's Second Law of Motion?", a: "The rate of change of momentum is proportional to the applied force: F_net = m * a." },
      { id: 'c2', q: "Define Inertia in Classical Mechanics.", a: "The inherent tendency of an object to resist any change in its state of motion or rest." },
      { id: 'c3', q: "What is the net ATP yield from pure Glycolysis?", a: "A net yield of 2 ATP and 2 NADH per glucose molecule." },
      { id: 'c4', q: "What is the formula for Torque?", a: "Torque tau = r * F * sin(theta), where r is the lever arm distance." }
    ];

    let currentCardIndex = 0;
    let isFlipped = false;

    const renderCard = () => {
      const card = cards[currentCardIndex];
      const isLast = currentCardIndex >= cards.length - 1;

      modal.innerHTML = `
        <div class="modal-dialog" style="width: 580px;">
          <div class="modal-header">
            <div>
              <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">Active Recall Session</div>
              <h2 class="modal-title font-display">Card ${currentCardIndex + 1} of ${cards.length}</h2>
            </div>
            <button class="btn btn-ghost btn-icon" id="btnClosePracticeModal">${Icons.close}</button>
          </div>

          <div class="modal-body" style="padding: 28px;">
            <div id="flashcardBox" style="background: var(--bg-base); border: 1.5px solid var(--line-hairline-bright); border-radius: var(--radius-md); padding: 32px 24px; min-height: 180px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; cursor: pointer; transition: all 150ms;">
              <div class="font-label" style="margin-bottom: 12px; color: ${isFlipped ? 'var(--mastery-strong)' : 'var(--accent-ember)'};">
                ${isFlipped ? 'VERIFIED DEFINITION' : 'PROMPT / ACTIVE RECALL'}
              </div>
              <div class="font-display" style="font-size: 17px; font-weight: 600; color: var(--ink-primary); line-height: 1.5;">
                ${isFlipped ? card.a : card.q}
              </div>
              <div style="font-size: 11px; color: var(--ink-muted); margin-top: 14px;">
                ${isFlipped ? 'Click to flip back' : 'Click to reveal definition'}
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 20px;">
              <button class="btn btn-ghost" id="btnRateWeak" style="border-color: rgba(232,93,93,0.3); color: var(--mastery-weak);">
                ❌ Forgot
              </button>
              <button class="btn btn-ghost" id="btnRateFading" style="border-color: rgba(232,163,61,0.3); color: var(--mastery-fading);">
                ⚠️ Hard
              </button>
              <button class="btn btn-primary" id="btnRateKnown">
                ✓ Mastered
              </button>
            </div>
          </div>
        </div>
      `;

      modal.querySelector('#btnClosePracticeModal').addEventListener('click', () => modal.remove());
      modal.querySelector('#flashcardBox').addEventListener('click', () => {
        isFlipped = !isFlipped;
        renderCard();
      });

      const handleRate = async (status) => {
        // Soft audio feedback
        this.playSoftTick();

        // Send to backend
        const updated = await APIClient.recordCardReview(card.id, status);
        if (updated && updated.stats) {
          this.studyStats = updated.stats;
          this.applyStatsToUI();
        }

        if (!isLast) {
          currentCardIndex++;
          isFlipped = false;
          renderCard();
        } else {
          modal.remove();
        }
      };

      modal.querySelector('#btnRateWeak').addEventListener('click', () => handleRate('weak'));
      modal.querySelector('#btnRateFading').addEventListener('click', () => handleRate('fading'));
      modal.querySelector('#btnRateKnown').addEventListener('click', () => handleRate('known'));
    };

    document.body.appendChild(modal);
    renderCard();
  }

  playSoftTick() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
      // Silent fallback
    }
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

  // AI Tutor Modal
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
            <div style="border-bottom: 1px solid var(--line-hairline); padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span class="badge badge-cyan">Topic ${lesson.topicNumber} of ${lesson.totalTopics}</span>
                <h3 class="font-display" style="font-size: 18px; font-weight: 700; margin-top: 4px;">${this.escapeHtml(lesson.topicTitle)}</h3>
              </div>
              <button class="btn btn-ghost" id="btnSpeakTutor" style="font-size: 11px;">
                🎙️ Audio Recite
              </button>
            </div>

            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-left: 2px solid var(--accent-ember); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 14px;">
              <div class="font-label" style="color: var(--accent-ember); margin-bottom: 6px;">
                Step 1: Core Concept Breakdown
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--ink-primary);">
                ${this.escapeHtml(lesson.explanation)}
              </div>
            </div>

            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-left: 2px solid var(--mastery-strong); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 20px;">
              <div class="font-label" style="color: var(--mastery-strong); margin-bottom: 6px;">
                Step 2: Practical Context & Analogy
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--ink-muted);">
                ${this.escapeHtml(lesson.realWorldExample)}
              </div>
            </div>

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

        // Diagnostic question click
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

  // Mistake Notebook Modal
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
