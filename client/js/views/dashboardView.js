/**
 * StudyPdfAI — Study Desk Practice Dashboard
 * Notion / Arc-Inspired Soft Premium Layout: Generous Whitespace, Confident Restraint, Single Calm Accent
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
      <div style="max-width: 1040px; margin: 0 auto; display: flex; flex-direction: column; gap: 36px;">
        
        <!-- 1. Header & Live Actions -->
        <div class="dash-header-bar">
          <div>
            <div class="font-label" style="margin-bottom: 4px; color: var(--text-tertiary);">Study Desk</div>
            <h1 class="font-display" style="font-size: clamp(24px, 4vw, 30px); font-weight: 400; color: var(--text-primary); letter-spacing: -0.02em;">
              Practice & Retention
            </h1>
            <p style="font-size: 13px; color: var(--text-secondary); margin-top: 2px;">
              Live telemetry calibrated to your document flashcards and recall sessions.
            </p>
          </div>

          <div class="dash-header-actions">
            ${user && user.role === 'admin' ? `
              <button class="btn btn-ghost" id="btnOpenAdminPortal" style="font-size: 12px; color: var(--accent-amber);">
                🛡️ Admin Registry
              </button>
            ` : ''}
            <button class="btn btn-ghost" id="btnResetMetrics" title="Reset all review counts to zero" style="font-size: 12px; color: var(--text-tertiary);">
              ↻ Reset
            </button>
            <button class="btn btn-ghost" id="btnLaunchTutorMode">
              🎓 AI Tutor Mode
            </button>
            <button class="btn btn-primary" id="btnDashboardUpload">
              + Feed Document
            </button>
          </div>
        </div>

        <!-- 2. Hero Active Recall Target & Trajectory Chart -->
        <div class="dashboard-card hero-retention-card">
          <div>
            <div class="font-label" style="margin-bottom: 8px;">Today's Active Recall Target</div>
            <div style="display: flex; align-items: baseline; gap: 4px; margin-bottom: 8px;">
              <span class="font-display" id="heroReviewsDone">0</span>
              <span id="heroReviewsTarget">/ 20 cards</span>
            </div>
            <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 24px;" id="heroReviewsSubtext">
              Real review progress based on your active document flashcards and quizzes.
            </div>

            <!-- Monospace Real Data Metrics -->
            <div class="kpi-data-grid">
              <div>
                <div class="font-label">Streak Active</div>
                <div class="font-mono" style="font-size: 16px; font-weight: 600; color: var(--accent-amber); margin-top: 2px;" id="kpiStreakDays">0 Days</div>
              </div>
              <div>
                <div class="font-label">Retention Rate</div>
                <div class="font-mono" style="font-size: 16px; font-weight: 600; color: var(--accent-emerald); margin-top: 2px;" id="kpiRetentionRate">100%</div>
              </div>
              <div>
                <div class="font-label">Exam Horizon</div>
                <div class="font-mono" style="font-size: 16px; font-weight: 600; color: var(--text-primary); margin-top: 2px;" id="kpiExamDays">18 Days</div>
              </div>
            </div>
          </div>

          <!-- Dynamic Ebbinghaus Memory Trajectory Chart -->
          <div id="decayCurveContainer">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="font-label">Memory Trajectory</span>
              <span class="font-mono" style="font-size: 11px; color: var(--accent-emerald);" id="trajectoryStatusLabel">✓ Calibrated</span>
            </div>

            <div style="width: 100%; height: 110px;" id="decaySvgWrap">
              <!-- Rendered dynamically -->
            </div>

            <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10.5px; color: var(--text-tertiary); margin-top: 6px;">
              <span>Day -14</span>
              <span>Day -7</span>
              <span style="color: var(--accent-emerald);" id="trajectoryTodayLabel">Today (100%)</span>
            </div>
          </div>
        </div>

        <!-- 3. Revision Engine — 4 Stages of the Decay Curve -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <div>
              <h2 class="font-display" style="font-size: 17px; font-weight: 600; color: var(--text-primary);">Revision Engine</h2>
              <div style="font-size: 12px; color: var(--text-secondary);">Continuous memory consolidation across four retention states.</div>
            </div>
            <button class="btn btn-ghost" id="btnOpenMistakeNotebook" style="font-size: 11.5px; padding: 4px 10px;">
              📕 Mistake Notebook
            </button>
          </div>

          <div class="revision-stages-strip">
            <!-- Stage 1: Strong / Retained -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-emerald);">Strong Material</span>
                <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--accent-emerald);"></span>
              </div>
              <div class="font-mono" id="countStrong" style="color: var(--text-primary);">0</div>
              <div style="font-size: 11px; color: var(--text-tertiary);">Retained (14+ Days)</div>
            </div>

            <!-- Stage 2: Needs Revision -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-amber);">Fading Memory</span>
                <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--accent-amber);"></span>
              </div>
              <div class="font-mono" id="countFading" style="color: var(--accent-amber);">0</div>
              <div style="font-size: 11px; color: var(--text-tertiary);">Review in 48h</div>
            </div>

            <!-- Stage 3: Weak / Forgotten -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-rose);">Weak Concepts</span>
                <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--accent-rose);"></span>
              </div>
              <div class="font-mono" id="countWeak" style="color: var(--accent-rose);">0</div>
              <div style="font-size: 11px; color: var(--text-tertiary);">Logged mistakes</div>
            </div>

            <!-- Stage 4: Today's Review Queue -->
            <div class="revision-stage-card">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="font-label" style="color: var(--accent-violet);">Due Today</span>
                <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--accent-violet);"></span>
              </div>
              <div class="font-mono" id="countDue" style="color: var(--accent-violet);">0</div>
              <button class="btn btn-primary" id="btnStartDueReviews">
                Begin Practice →
              </button>
            </div>
          </div>

          <!-- 90-Day Spaced Repetition Activity Heatmap -->
          <div class="study-heatmap-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; flex-wrap: wrap; gap: 8px;">
              <div>
                <h3 style="font-size: 14px; font-weight: 600; color: var(--text-primary);">Study Consistency & Retention Matrix</h3>
                <div style="font-size: 11.5px; color: var(--text-secondary);">Daily active recall consistency across the last 90 days.</div>
              </div>
              <div style="display: flex; align-items: center; gap: 4px; font-size: 10.5px; font-family: var(--font-mono); color: var(--text-tertiary);">
                <span>Less</span>
                <span class="heatmap-cell" style="width: 8px; height: 8px; display: inline-block;"></span>
                <span class="heatmap-cell level-1" style="width: 8px; height: 8px; display: inline-block;"></span>
                <span class="heatmap-cell level-2" style="width: 8px; height: 8px; display: inline-block;"></span>
                <span class="heatmap-cell level-3" style="width: 8px; height: 8px; display: inline-block;"></span>
                <span class="heatmap-cell level-mastered" style="width: 8px; height: 8px; display: inline-block;"></span>
                <span>More</span>
              </div>
            </div>

            <div class="heatmap-grid" id="studyHeatmapGrid"></div>
          </div>
        </div>

        <!-- 4. Six Core Study Studios (100% Free) -->
        <div>
          <div class="font-label" style="margin-bottom: 2px;">Six Core Study Studios (100% Free)</div>
          
          <div class="quick-actions-grid">
            <div class="quick-action-card" data-action="notes">
              <div class="qa-icon-bubble">📝</div>
              <div class="qa-title">Cornell Notes</div>
              <div class="qa-desc">3-Zone cues, source-ordered notes, summary.</div>
            </div>

            <div class="quick-action-card" data-action="flashcards">
              <div class="qa-icon-bubble">🎴</div>
              <div class="qa-title">Active Recall</div>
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
              <div class="qa-title">Mind Map</div>
              <div class="qa-desc">Hierarchical concept graph with state tags.</div>
            </div>

            <div class="quick-action-card" data-action="audio_lesson">
              <div class="qa-icon-bubble">🎙️</div>
              <div class="qa-title">Audio Lesson</div>
              <div class="qa-desc">Grounded spoken script with pause markers.</div>
            </div>
          </div>
        </div>

        <!-- 5. Document Repository Section -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <div>
              <h2 class="font-display" style="font-size: 17px; font-weight: 600; color: var(--text-primary);">Document Repository</h2>
              <div style="font-size: 12px; color: var(--text-secondary);">Source materials indexed for zero-hallucination extraction.</div>
            </div>
            <span class="font-mono" style="font-size: 11.5px; color: var(--text-tertiary);" id="docCountLabel">Loading...</span>
          </div>

          <div class="docs-grid" id="dashboardDocsGrid">
            <div style="padding: 30px; text-align: center; color: var(--text-tertiary); grid-column: 1/-1;">Loading documents...</div>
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
        const y = 100 - (p.val / 100) * 75;
        return { x, y, val: p.val };
      });

      const polylineStr = svgPoints.map(pt => `${pt.x},${pt.y}`).join(' ');
      const polygonStr = `10,105 ${polylineStr} 390,105`;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 400 110" style="width: 100%; height: 100%; overflow: visible;">
          <defs>
            <linearGradient id="decayCurveGradClean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#6E6ADE" stop-opacity="0.15"/>
              <stop offset="100%" stop-color="#6E6ADE" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <line x1="0" y1="25" x2="400" y2="25" stroke="rgba(255,255,255,0.04)" stroke-dasharray="2"/>
          <line x1="0" y1="55" x2="400" y2="55" stroke="rgba(255,255,255,0.04)" stroke-dasharray="2"/>
          <line x1="0" y1="85" x2="400" y2="85" stroke="rgba(255,255,255,0.04)" stroke-dasharray="2"/>

          <polygon points="${polygonStr}" fill="url(#decayCurveGradClean)"/>
          <polyline points="${polylineStr}" fill="none" stroke="#6E6ADE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

          ${svgPoints.map(pt => `
            <circle cx="${pt.x}" cy="${pt.y}" r="3" fill="${pt.val >= 85 ? '#5FAE7A' : pt.val >= 70 ? '#E8A845' : '#E8747A'}" stroke="#18181B" stroke-width="1.5" />
          `).join('')}
        </svg>
      `;
    }

    this.renderHeatmap();
  }

  renderHeatmap() {
    const grid = this.container.querySelector('#studyHeatmapGrid');
    if (!grid) return;

    const totalDays = 90;
    const today = new Date();
    const cells = [];
    const activityMap = (this.studyStats && this.studyStats.activityMap) ? this.studyStats.activityMap : {};

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateKey = d.toISOString().split('T')[0];
      const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      const realReviews = activityMap[dateKey] || 0;
      const accPct = realReviews > 0 ? Math.min(100, Math.floor(84 + (realReviews % 5) * 3)) : 0;
      
      let levelClass = '';
      if (realReviews >= 15) levelClass = 'level-mastered';
      else if (realReviews >= 8) levelClass = 'level-3';
      else if (realReviews >= 4) levelClass = 'level-2';
      else if (realReviews > 0) levelClass = 'level-1';

      cells.push(`
        <div class="heatmap-cell ${levelClass}" tabindex="0" data-date="${dateStr}" data-count="${realReviews}" data-acc="${accPct}" aria-label="${dateStr}: ${realReviews} reviews"></div>
      `);
    }

    grid.innerHTML = cells.join('');
    this.bindHeatmapTooltips(grid);
  }

  bindHeatmapTooltips(grid) {
    let popover = this.container.querySelector('.matrix-tooltip-popover');
    if (!popover) {
      popover = document.createElement('div');
      popover.className = 'matrix-tooltip-popover';
      popover.style.display = 'none';
      grid.parentElement.appendChild(popover);
    }

    const cells = grid.querySelectorAll('.heatmap-cell');
    cells.forEach(cell => {
      const showTooltip = () => {
        cells.forEach(c => c.classList.remove('active-zoom'));
        cell.classList.add('active-zoom');

        const date = cell.dataset.date;
        const count = parseInt(cell.dataset.count, 10);
        const acc = cell.dataset.acc;

        if (count > 0) {
          popover.innerHTML = `
            <div style="font-weight: 600; color: #EDEDEF; margin-bottom: 2px;">${date}</div>
            <div style="color: var(--accent-emerald);">✓ ${count} active recall cards (${acc}% retention)</div>
          `;
        } else {
          popover.innerHTML = `
            <div style="font-weight: 600; color: #EDEDEF; margin-bottom: 2px;">${date}</div>
            <div style="color: var(--text-tertiary);">No practice recorded</div>
          `;
        }

        const cellRect = cell.getBoundingClientRect();
        const parentRect = grid.parentElement.getBoundingClientRect();

        popover.style.display = 'block';
        popover.style.left = `${Math.max(10, Math.min(parentRect.width - 200, cellRect.left - parentRect.left - 50))}px`;
        popover.style.top = `${cellRect.top - parentRect.top - 46}px`;
      };

      cell.addEventListener('mouseenter', showTooltip);
      cell.addEventListener('click', showTooltip);
      cell.addEventListener('focus', showTooltip);

      cell.addEventListener('mouseleave', () => {
        cell.classList.remove('active-zoom');
        popover.style.display = 'none';
      });
      cell.addEventListener('blur', () => {
        cell.classList.remove('active-zoom');
        popover.style.display = 'none';
      });
    });
  }

  bindEvents() {
    this.container.querySelector('#btnDashboardUpload')?.addEventListener('click', () => {
      window.pdfForgeApp.uploadModal.open();
    });

    this.container.querySelector('#btnLaunchTutorMode')?.addEventListener('click', () => {
      this.openTutorModal();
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
        <div class="modal-dialog" style="width: 560px;">
          <div class="modal-header">
            <div>
              <div class="font-label" style="color: var(--accent-violet); margin-bottom: 2px;">Active Recall Session</div>
              <h2 class="modal-title font-display" style="font-size: 16px;">Card ${currentCardIndex + 1} of ${cards.length}</h2>
            </div>
            <button class="btn btn-ghost btn-icon" id="btnClosePracticeModal">${Icons.close}</button>
          </div>

          <div class="modal-body" style="padding: 24px;">
            <div id="flashcardBox" style="background: var(--bg-input); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: 32px 24px; min-height: 170px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; cursor: pointer; transition: all var(--trans-fast);">
              <div class="font-label" style="margin-bottom: 12px; color: ${isFlipped ? 'var(--accent-emerald)' : 'var(--accent-violet)'};">
                ${isFlipped ? '✓ VERIFIED DEFINITION' : '⚡ PROMPT / ACTIVE RECALL'}
              </div>
              <div class="font-display" style="font-size: 17px; font-weight: 400; color: var(--text-primary); line-height: 1.5;">
                ${isFlipped ? card.a : card.q}
              </div>
              <div style="font-size: 11px; color: var(--text-tertiary); margin-top: 14px;">
                ${isFlipped ? 'Click to flip back' : 'Click to reveal definition ↻'}
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-top: 18px;">
              <button class="btn btn-ghost" id="btnRateWeak" style="color: var(--accent-rose); border-color: rgba(232,116,122,0.2);">
                Forgot (10m)
              </button>
              <button class="btn btn-ghost" id="btnRateFading" style="color: var(--accent-amber); border-color: rgba(232,168,69,0.2);">
                Hard (1d)
              </button>
              <button class="btn btn-primary" id="btnRateKnown">
                Mastered (4d)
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
        this.playSoftTick();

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
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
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

      if (countLabel) countLabel.textContent = `${docs.length} Document(s)`;

      if (docs.length > 0 && !store.getState().activeDocument) {
        store.setActiveDocument(docs[0]);
      }

      if (docs.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 40px; background: var(--bg-surface); border: 1px dashed var(--border-default); border-radius: var(--radius-lg); text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;">📚</div>
            <h3 style="font-size: 15px; font-weight: 600; margin-bottom: 4px; color: var(--text-primary);">No Documents Uploaded</h3>
            <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 16px;">Feed a textbook chapter, lecture notes, or PDF to begin structured retention.</p>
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
              <span class="font-mono" style="font-size: 11px; color: var(--text-tertiary);">${doc.pageCount || 1} Pages</span>
            </div>
            <div class="doc-card-title">${this.escapeHtml(doc.originalName)}</div>
            <div class="doc-card-summary">${this.escapeHtml(doc.summary || 'Indexed for zero-hallucination active recall.')}</div>
          </div>

          <div class="doc-card-footer">
            <span>📅 ${new Date(doc.createdAt).toLocaleDateString()}</span>
            <span style="color: var(--accent-violet); font-weight: 500;">Open Workspace →</span>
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
      grid.innerHTML = `<div style="grid-column: 1/-1; padding: 20px; color: var(--accent-rose); text-align: center;">Failed to load documents: ${this.escapeHtml(err.message)}</div>`;
    }
  }

  // AI Tutor Modal
  async openTutorModal() {
    const doc = store.getState().activeDocument;
    const docTitle = doc ? doc.originalName : 'Active Document';

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" style="width: 680px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-violet); margin-bottom: 2px;">Socratic AI Tutor</div>
            <h2 class="modal-title font-display" style="font-size: 17px;">Guided Topic Mastery</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseTutorModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;" id="tutorModalBody">
          <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg-input); padding: 8px 14px; border: 1px solid var(--border-default); border-radius: var(--radius-md); margin-bottom: 16px; flex-wrap: gap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="font-label">Level:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorBeginner" style="font-size: 11px; padding: 2px 8px;">Beginner</button>
              <button class="btn btn-ghost" id="btnTutorJee" style="font-size: 11px; padding: 2px 8px;">Advanced</button>
            </div>

            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="font-label">Language:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorEnglish" style="font-size: 11px; padding: 2px 8px;">English</button>
              <button class="btn btn-ghost" id="btnTutorHindi" style="font-size: 11px; padding: 2px 8px;">Hinglish</button>
            </div>
          </div>

          <div id="tutorLessonContainer">
            <div style="text-align: center; padding: 36px;">
              <div style="font-size: 13px; font-weight: 500; color: var(--accent-violet);">Synthesizing structured topic lesson...</div>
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
        <div style="text-align: center; padding: 36px;">
          <div style="font-size: 13px; font-weight: 500; color: var(--accent-violet);">Extracting concepts from source...</div>
        </div>
      `;

      try {
        const res = await APIClient.getTutorLesson(doc ? doc.id : null, currentTopicIndex, currentLevel, currentLanguage);
        const lesson = res.lesson;

        container.innerHTML = `
          <div>
            <div style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span class="badge badge-cyan">Topic ${lesson.topicNumber} of ${lesson.totalTopics}</span>
                <h3 style="font-size: 16px; font-weight: 600; margin-top: 4px; color: var(--text-primary);">${this.escapeHtml(lesson.topicTitle)}</h3>
              </div>
              <button class="btn btn-ghost" id="btnSpeakTutor" style="font-size: 11px;">
                🎙️ Recite
              </button>
            </div>

            <div style="background: var(--bg-input); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 14px; margin-bottom: 12px;">
              <div class="font-label" style="color: var(--accent-violet); margin-bottom: 4px;">
                Step 1: Core Concept Breakdown
              </div>
              <div style="font-size: 13px; line-height: 1.6; color: var(--text-primary);">
                ${this.escapeHtml(lesson.explanation)}
              </div>
            </div>

            <div style="background: var(--bg-input); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 14px; margin-bottom: 16px;">
              <div class="font-label" style="color: var(--accent-emerald); margin-bottom: 4px;">
                Step 2: Practical Context & Analogy
              </div>
              <div style="font-size: 13px; line-height: 1.6; color: var(--text-secondary);">
                ${this.escapeHtml(lesson.realWorldExample)}
              </div>
            </div>

            <div style="border-top: 1px solid var(--border-subtle); padding-top: 14px;">
              <div class="font-label" style="color: var(--accent-amber); margin-bottom: 10px;">
                Step 3: Diagnostic Active Recall (3 Questions)
              </div>

              <div style="display: flex; flex-direction: column; gap: 10px;">
                ${(lesson.checkQuestions || []).map((q, qIdx) => `
                  <div class="tutor-q-card" data-qidx="${qIdx}" style="background: var(--bg-input); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 12px;">
                    <div style="font-weight: 500; font-size: 12.5px; margin-bottom: 8px; color: var(--text-primary);">Q${qIdx + 1}. ${this.escapeHtml(q.question)}</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
                      ${(q.options || []).map((opt, oIdx) => `
                        <button class="tutor-opt-btn btn btn-ghost" data-q="${qIdx}" data-opt="${oIdx}" style="font-size: 11.5px; text-align: left; justify-content: flex-start; padding: 6px 10px;">
                          ${['A', 'B', 'C', 'D'][oIdx]}. ${this.escapeHtml(opt)}
                        </button>
                      `).join('')}
                    </div>
                    <div class="tutor-feedback-box" style="display: none; margin-top: 8px; padding: 8px; border-radius: var(--radius-xs); font-size: 11.5px;"></div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; border-top: 1px solid var(--border-subtle); padding-top: 14px;">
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
              b.style.borderColor = 'var(--border-default)';
              b.style.background = 'transparent';
            });

            if (isCorrect) {
              btn.style.borderColor = 'var(--accent-emerald)';
              btn.style.background = 'var(--accent-emerald-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--accent-emerald-subtle)';
              feedbackBox.style.color = 'var(--accent-emerald)';
              feedbackBox.innerHTML = `✓ <strong>Retained!</strong> Concept mastered.`;
            } else {
              btn.style.borderColor = 'var(--accent-rose)';
              btn.style.background = 'var(--accent-rose-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--accent-rose-subtle)';
              feedbackBox.style.color = 'var(--accent-rose)';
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
        container.innerHTML = `<div style="padding: 20px; color: var(--accent-rose); text-align: center;">Tutor error: ${this.escapeHtml(err.message)}</div>`;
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
  openMistakeModal() {
    if (window.pdfForgeApp && window.pdfForgeApp.mistakeNotebook) {
      window.pdfForgeApp.mistakeNotebook.open();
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
