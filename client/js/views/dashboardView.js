/**
 * StudyPdfAI — "My Study OS" Master Dashboard View
 * Features: Continue Studying, Daily Study Plan, Exam Countdown, Weekly Activity Chart, Study Distribution, Weak Topics, Mistake Notebook, and AI Tutor Mode.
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
      <div style="max-width: 1260px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px;">
        <!-- 1. Top Header & Welcome Banner -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <span class="badge badge-cyan">🔥 7-Day Study Streak Active</span>
              <span class="badge badge-violet">My Study OS v2.0</span>
            </div>
            <h1 style="font-size: 26px; font-weight: 900; letter-spacing: -0.02em;">
              Welcome back, ${this.escapeHtml(user.name || 'Scholar')}! 👋
            </h1>
            <p style="font-size: 13px; color: var(--text-secondary);">
              Study once. Remember forever. Ready to supercharge your learning today?
            </p>
          </div>

          <div style="display: flex; gap: 10px; align-items: center;">
            <button class="btn btn-violet" id="btnLaunchTutorMode" style="padding: 10px 20px; font-weight: 700;">
              🎓 AI Tutor Mode
            </button>
            <button class="btn btn-primary" id="btnDashboardUpload" style="padding: 10px 22px; font-weight: 800;">
              ⚡ Upload Document
            </button>
          </div>
        </div>

        <!-- 2. Top Row: 4 KPI Cards (Credits, Streak, Exam Countdown, Mastery) -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px;">
          <!-- Card 1: AI Credits -->
          <div style="background: #0d1424; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Weekly AI Credits</span>
              <span style="font-size: 18px;">💳</span>
            </div>
            <div style="font-size: 28px; font-weight: 900; color: var(--text-primary); margin-bottom: 8px;">
              150 <span style="font-size: 13px; font-weight: 400; color: var(--text-tertiary);">/ 200</span>
            </div>
            <div class="credit-progress-bar" style="height: 6px; background: #060911; border-radius: 99px; overflow: hidden;">
              <div style="width: 75%; height: 100%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent-violet));"></div>
            </div>
          </div>

          <!-- Card 2: Study Streak -->
          <div style="background: #0d1424; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase;">Daily Study Streak</span>
              <span style="font-size: 18px;">🔥</span>
            </div>
            <div style="font-size: 28px; font-weight: 900; color: #f59e0b; margin-bottom: 4px;" id="kpiStreakDays">
              7 Days
            </div>
            <div style="font-size: 11px; color: var(--text-secondary);">Top 5% consistency this week</div>
          </div>

          <!-- Card 3: Exam Countdown -->
          <div style="background: #0d1424; border: 1px solid rgba(245, 158, 11, 0.3); border-radius: var(--radius-xl); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--accent-amber); text-transform: uppercase;">Upcoming Exam</span>
              <span style="font-size: 18px;">⏳</span>
            </div>
            <div style="font-size: 28px; font-weight: 900; color: var(--text-primary); margin-bottom: 4px;" id="kpiExamDays">
              18 Days
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Finals & Certifications</div>
          </div>

          <!-- Card 4: Concepts Mastered -->
          <div style="background: #0d1424; border: 1px solid rgba(16, 185, 129, 0.3); border-radius: var(--radius-xl); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--accent-emerald); text-transform: uppercase;">Concepts Mastered</span>
              <span style="font-size: 18px;">🧠</span>
            </div>
            <div style="font-size: 28px; font-weight: 900; color: var(--accent-emerald); margin-bottom: 4px;">
              62 / 105 <span style="font-size: 13px; font-weight: 700; color: var(--text-tertiary);">(59%)</span>
            </div>
            <div style="font-size: 11px; color: var(--text-secondary);">43 high-yield topics remaining</div>
          </div>
        </div>

        <!-- 3. Middle Section: Analytics & Activity Row -->
        <div style="display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px;">
          <!-- Left: Weekly Study Activity Area Chart -->
          <div style="background: #0c1220; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
              <div>
                <h3 style="font-size: 15px; font-weight: 800;">📈 Weekly Study Activity</h3>
                <div style="font-size: 11.5px; color: var(--text-secondary);">Daily study hours & AI generations</div>
              </div>
              <span class="badge badge-cyan">21.8 Total Hours</span>
            </div>

            <!-- Glowing SVG Area Chart -->
            <div style="width: 100%; height: 160px; position: relative;">
              <svg viewBox="0 0 500 140" style="width: 100%; height: 100%; overflow: visible;">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.4"/>
                    <stop offset="100%" stop-color="#00f0ff" stop-opacity="0.0"/>
                  </linearGradient>
                </defs>
                <!-- Grid Lines -->
                <line x1="0" y1="35" x2="500" y2="35" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3"/>
                <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3"/>
                <line x1="0" y1="105" x2="500" y2="105" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3"/>

                <!-- Area Fill -->
                <polygon points="0,105 70,85 140,92 210,40 280,75 350,115 420,60 420,130 0,130" fill="url(#areaGrad)"/>

                <!-- Glowing Line -->
                <polyline points="0,105 70,85 140,92 210,40 280,75 350,115 420,60" fill="none" stroke="#00f0ff" stroke-width="3" stroke-linecap="round"/>

                <!-- Data Dots -->
                <circle cx="0" cy="105" r="4" fill="#00f0ff"/>
                <circle cx="70" cy="85" r="4" fill="#00f0ff"/>
                <circle cx="140" cy="92" r="4" fill="#00f0ff"/>
                <circle cx="210" cy="40" r="5" fill="#8b5cf6" stroke="#fff" stroke-width="2"/>
                <circle cx="280" cy="75" r="4" fill="#00f0ff"/>
                <circle cx="350" cy="115" r="4" fill="#00f0ff"/>
                <circle cx="420" cy="60" r="5" fill="#00f0ff" stroke="#fff" stroke-width="2"/>
              </svg>
            </div>

            <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-tertiary); margin-top: 10px; padding: 0 4px;">
              <span>Mon (2.5h)</span>
              <span>Tue (3.2h)</span>
              <span>Wed (2.8h)</span>
              <span style="color: var(--accent-violet); font-weight: 700;">Thu (4.5h)</span>
              <span>Fri (3.0h)</span>
              <span>Sat (1.8h)</span>
              <span style="color: var(--accent-cyan); font-weight: 700;">Sun (3.5h)</span>
            </div>
          </div>

          <!-- Right: Study Distribution & AI Tutor Card -->
          <div style="background: #0c1220; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 22px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                <h3 style="font-size: 15px; font-weight: 800;">🎯 Study Distribution</h3>
                <span style="font-size: 11px; color: var(--text-tertiary);">Time allocation</span>
              </div>

              <!-- Visual Ring & Legend -->
              <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 16px;">
                <div style="width: 84px; height: 84px; flex-shrink: 0; position: relative;">
                  <svg viewBox="0 0 36 36" style="width: 100%; height: 100%; transform: rotate(-90deg);">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="3.8"/>
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#00f0ff" stroke-width="3.8" stroke-dasharray="35 65" stroke-dashoffset="0"/>
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#8b5cf6" stroke-width="3.8" stroke-dasharray="28 72" stroke-dashoffset="-35"/>
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" stroke-width="3.8" stroke-dasharray="22 78" stroke-dashoffset="-63"/>
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" stroke-width="3.8" stroke-dasharray="15 85" stroke-dashoffset="-85"/>
                  </svg>
                </div>

                <div style="display: flex; flex-direction: column; gap: 6px; font-size: 11.5px; flex: 1;">
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--accent-cyan);">● Cornell Notes</span>
                    <strong>35%</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--accent-violet);">● 3D Flashcards</span>
                    <strong>28%</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--accent-amber);">● Mock Exams</span>
                    <strong>22%</strong>
                  </div>
                  <div style="display: flex; justify-content: space-between;">
                    <span style="color: var(--accent-emerald);">● AI Tutor Mode</span>
                    <strong>15%</strong>
                  </div>
                </div>
              </div>
            </div>

            <!-- Resume Last Document Banner -->
            <div style="background: var(--bg-surface); border: 1px solid rgba(0, 240, 255, 0.2); border-radius: var(--radius-lg); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
              <div style="overflow: hidden; padding-right: 8px;">
                <div style="font-size: 10px; color: var(--accent-cyan); font-weight: 800; text-transform: uppercase;">Continue Studying</div>
                <div style="font-size: 12px; font-weight: 700; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" id="resumeDocTitle">
                  Physical Activity Trainer
                </div>
              </div>
              <button class="btn btn-primary" id="btnResumeLastDoc" style="font-size: 11px; padding: 6px 12px;">
                ▶ Resume
              </button>
            </div>
          </div>
        </div>

        <!-- 4. Today's AI Study Plan & Weak Topics Heatmap -->
        <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px;">
          <!-- Today's Study Plan Tasks -->
          <div style="background: #0c1220; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <div>
                <h3 style="font-size: 15px; font-weight: 800;">📅 Today's AI Study Plan</h3>
                <div style="font-size: 11.5px; color: var(--text-secondary);">Personalized daily roadmap to ace your exam</div>
              </div>
              <button class="btn btn-ghost" id="btnOpenPlanBuilder" style="font-size: 11px; padding: 4px 10px;">
                ⚡ Customize Plan
              </button>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px;" id="todayTasksList">
              <div class="task-row done" data-task="task-1">
                <input type="checkbox" checked style="accent-color: var(--accent-cyan); cursor: pointer;">
                <div style="flex: 1; font-size: 12.5px;">
                  <span style="color: var(--text-tertiary); font-size: 11px; font-family: var(--font-mono);">08:00 - 09:00</span>
                  <div style="font-weight: 600; text-decoration: line-through; color: var(--text-secondary);">Revise Cellular Respiration Cornell Notes</div>
                </div>
                <span class="badge badge-cyan">Biology</span>
              </div>

              <div class="task-row done" data-task="task-2">
                <input type="checkbox" checked style="accent-color: var(--accent-cyan); cursor: pointer;">
                <div style="flex: 1; font-size: 12.5px;">
                  <span style="color: var(--text-tertiary); font-size: 11px; font-family: var(--font-mono);">11:00 - 11:30</span>
                  <div style="font-weight: 600; text-decoration: line-through; color: var(--text-secondary);">Spaced Repetition Flashcards (15 Cards)</div>
                </div>
                <span class="badge badge-violet">Physics</span>
              </div>

              <div class="task-row" data-task="task-3">
                <input type="checkbox" style="accent-color: var(--accent-cyan); cursor: pointer;">
                <div style="flex: 1; font-size: 12.5px;">
                  <span style="color: var(--text-tertiary); font-size: 11px; font-family: var(--font-mono);">14:00 - 15:00</span>
                  <div style="font-weight: 700; color: var(--text-primary);">AI Tutor Mode: Thermodynamics Step-by-Step</div>
                </div>
                <span class="badge badge-amber">Physics</span>
              </div>

              <div class="task-row" data-task="task-4">
                <input type="checkbox" style="accent-color: var(--accent-cyan); cursor: pointer;">
                <div style="flex: 1; font-size: 12.5px;">
                  <span style="color: var(--text-tertiary); font-size: 11px; font-family: var(--font-mono);">18:00 - 18:45</span>
                  <div style="font-weight: 700; color: var(--text-primary);">Timed Mock Exam (20 MCQs with Review)</div>
                </div>
                <span class="badge badge-rose">Chemistry</span>
              </div>
            </div>
          </div>

          <!-- Weak Topics Diagnostic & Mistake Notebook Card -->
          <div style="background: #0c1220; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 22px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                <h3 style="font-size: 15px; font-weight: 800;">🚨 Weak Topics Diagnostic</h3>
                <span class="badge badge-rose">Needs Revision</span>
              </div>

              <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px;">
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <strong>Krebs Cycle & ATP Yield (Biology)</strong>
                    <span style="color: var(--accent-rose); font-weight: 700;">42% Accuracy</span>
                  </div>
                  <div style="height: 5px; background: #060911; border-radius: 99px; overflow: hidden;">
                    <div style="width: 42%; height: 100%; background: var(--accent-rose);"></div>
                  </div>
                </div>

                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
                    <strong>Rotational Dynamics & Torque (Physics)</strong>
                    <span style="color: var(--accent-amber); font-weight: 700;">55% Accuracy</span>
                  </div>
                  <div style="height: 5px; background: #060911; border-radius: 99px; overflow: hidden;">
                    <div style="width: 55%; height: 100%; background: var(--accent-amber);"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mistake Notebook Button -->
            <div style="background: var(--bg-surface); border: 1px solid rgba(244, 63, 94, 0.3); border-radius: var(--radius-lg); padding: 12px; display: flex; align-items: center; justify-content: space-between;">
              <div>
                <div style="font-size: 10px; color: var(--accent-rose); font-weight: 800; text-transform: uppercase;">Mistake Notebook</div>
                <div style="font-size: 12px; color: var(--text-secondary);">2 logged mistakes to review</div>
              </div>
              <button class="btn btn-ghost" id="btnOpenMistakeNotebook" style="font-size: 11px; padding: 6px 12px; border-color: rgba(244, 63, 94, 0.4); color: var(--accent-rose);">
                📖 Review Mistakes
              </button>
            </div>
          </div>
        </div>

        <!-- 5. 6 Dedicated AI Study Formats Grid -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <div>
              <h2 style="font-size: 17px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: var(--accent-cyan);">
                ⚡ 6 Dedicated AI Study Studios
              </h2>
              <div style="font-size: 12px; color: var(--text-secondary);">Transform any document into complete study tools.</div>
            </div>
          </div>

          <div class="quick-actions-grid">
            <div class="quick-action-card" data-action="notes">
              <div class="qa-icon-bubble" style="color: var(--accent-cyan); background: rgba(0,240,255,0.08);">📝</div>
              <div class="qa-title">Cornell Notes</div>
              <div class="qa-desc">3-Zone cue column, detailed notes body & summary strip.</div>
            </div>

            <div class="quick-action-card" data-action="flashcards">
              <div class="qa-icon-bubble" style="color: var(--accent-violet); background: rgba(139,92,246,0.08);">🎴</div>
              <div class="qa-title">3D Flashcards</div>
              <div class="qa-desc">True 3D perspective flip with mastery progress rings.</div>
            </div>

            <div class="quick-action-card" data-action="exam">
              <div class="qa-icon-bubble" style="color: var(--accent-amber); background: rgba(245,158,11,0.08);">⏱️</div>
              <div class="qa-title">Mock Exam</div>
              <div class="qa-desc">Timed mock assessment with side-by-side review mode.</div>
            </div>

            <div class="quick-action-card" data-action="presentation">
              <div class="qa-icon-bubble" style="color: var(--accent-blue); background: rgba(56,189,248,0.08);">📊</div>
              <div class="qa-title">Slide Deck Studio</div>
              <div class="qa-desc">Slide presentation rail & fullscreen presenter mode.</div>
            </div>

            <div class="quick-action-card" data-action="mindmap">
              <div class="qa-icon-bubble" style="color: var(--accent-emerald); background: rgba(16,185,129,0.08);">🧠</div>
              <div class="qa-title">Mind Map Canvas</div>
              <div class="qa-desc">Interactive SVG node-link tree with topic colors.</div>
            </div>

            <div class="quick-action-card" data-action="audio_lesson">
              <div class="qa-icon-bubble" style="color: var(--accent-rose); background: rgba(244,63,94,0.08);">🎙️</div>
              <div class="qa-title">Audio Classroom</div>
              <div class="qa-desc">Lecture waveform player with karaoke synced transcript.</div>
            </div>
          </div>
        </div>

        <!-- 6. Document Library Section -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <h2 style="font-size: 17px; font-weight: 800;">My Document Library</h2>
            <span style="font-size: 12px; color: var(--text-tertiary);" id="docCountLabel">Loading library...</span>
          </div>

          <div class="docs-grid" id="dashboardDocsGrid">
            <div style="padding: 30px; text-align: center; color: var(--text-tertiary); grid-column: 1/-1;">Loading library...</div>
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

    this.container.querySelector('#btnResumeLastDoc')?.addEventListener('click', () => {
      const activeDoc = store.getState().activeDocument;
      if (activeDoc) {
        store.setView('viewer');
      } else {
        window.pdfForgeApp.uploadModal.open();
      }
    });

    this.container.querySelector('#btnOpenMistakeNotebook')?.addEventListener('click', () => {
      this.openMistakeModal();
    });

    this.container.querySelector('#btnOpenPlanBuilder')?.addEventListener('click', () => {
      this.openPlannerModal();
    });

    // Task Checkboxes
    this.container.querySelectorAll('.task-row input[type="checkbox"]').forEach(box => {
      box.addEventListener('change', async (e) => {
        const row = e.target.closest('.task-row');
        const taskId = row.dataset.task;
        row.classList.toggle('done', e.target.checked);
        const titleEl = row.querySelector('div div');
        if (titleEl) {
          titleEl.style.textDecoration = e.target.checked ? 'line-through' : 'none';
          titleEl.style.color = e.target.checked ? 'var(--text-secondary)' : 'var(--text-primary)';
        }
        await APIClient.toggleStudyTask(taskId, e.target.checked);
      });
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

      if (countLabel) countLabel.textContent = `${docs.length} Document(s)`;

      if (docs.length > 0) {
        const firstDoc = docs[0];
        if (!store.getState().activeDocument) {
          store.setActiveDocument(firstDoc);
        }
        const resumeTitle = this.container.querySelector('#resumeDocTitle');
        if (resumeTitle) resumeTitle.textContent = firstDoc.originalName;
      }

      if (docs.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 48px; background: #0c1220; border: 2px dashed rgba(255, 255, 255, 0.15); border-radius: var(--radius-2xl); text-align: center;">
            <div style="font-size: 36px; margin-bottom: 12px;">📚</div>
            <h3 style="font-weight: 800; font-size: 16px; margin-bottom: 6px;">Your Study Library is Empty</h3>
            <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 20px;">Upload your textbook, notes, or PDF to activate My Study OS.</p>
            <button class="btn btn-primary" id="btnEmptyUpload">⚡ Upload Your First PDF</button>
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
              <span style="font-size: 11px; color: var(--text-tertiary);">${doc.pageCount || 1} Pages</span>
            </div>
            <div class="doc-card-title">${this.escapeHtml(doc.originalName)}</div>
            <div class="doc-card-summary">${this.escapeHtml(doc.summary || 'Document analyzed and indexed for Study OS.')}</div>
          </div>

          <div class="doc-card-footer">
            <span>📅 ${new Date(doc.createdAt).toLocaleDateString()}</span>
            <span style="color: var(--accent-cyan); font-weight: 700;">Open Workspace →</span>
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

  // --------------------------------------------------------------------------
  // AI Tutor Mode Interactive Teaching Modal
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
            <span class="badge badge-violet" style="margin-bottom: 4px;">AI Tutor Mode</span>
            <h2 class="modal-title" style="font-size: 18px; font-weight: 800;">🎓 Teach Me This PDF — Chapter by Chapter</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseTutorModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;" id="tutorModalBody">
          <!-- Tutor Controls Top Bar -->
          <div style="display: flex; justify-content: space-between; align-items: center; background: #080c16; padding: 12px 16px; border-radius: var(--radius-md); margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 11px; color: var(--text-tertiary); font-weight: 700;">Level:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorBeginner" style="font-size: 11px; padding: 3px 10px;">Beginner</button>
              <button class="btn btn-ghost" id="btnTutorJee" style="font-size: 11px; padding: 3px 10px;">Advanced / JEE</button>
            </div>

            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 11px; color: var(--text-tertiary); font-weight: 700;">Language:</span>
              <button class="btn btn-ghost badge-cyan" id="btnTutorEnglish" style="font-size: 11px; padding: 3px 10px;">English</button>
              <button class="btn btn-ghost" id="btnTutorHindi" style="font-size: 11px; padding: 3px 10px;">Hinglish</button>
            </div>
          </div>

          <div id="tutorLessonContainer">
            <div style="text-align: center; padding: 40px;">
              <div style="font-size: 32px; margin-bottom: 10px; animation: pulse 1.2s infinite ease-in-out;">⚡</div>
              <div style="font-size: 14px; font-weight: 700; color: var(--accent-violet);">AI Tutor is preparing your structured lesson...</div>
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
          <div style="font-size: 32px; margin-bottom: 10px;">⚡</div>
          <div style="font-size: 14px; font-weight: 700; color: var(--accent-violet);">Generating step-by-step interactive lesson...</div>
        </div>
      `;

      try {
        const res = await APIClient.getTutorLesson(doc ? doc.id : null, currentTopicIndex, currentLevel, currentLanguage);
        const lesson = res.lesson;

        container.innerHTML = `
          <div>
            <!-- Topic Header -->
            <div style="border-bottom: 2px solid var(--accent-violet); padding-bottom: 12px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span class="badge badge-violet">Topic ${lesson.topicNumber} of ${lesson.totalTopics}</span>
                <h3 style="font-size: 18px; font-weight: 800; margin-top: 4px;">${this.escapeHtml(lesson.topicTitle)}</h3>
              </div>
              <button class="btn btn-ghost" id="btnSpeakTutor" style="font-size: 11px;">
                🎙️ Voice Tutor
              </button>
            </div>

            <!-- Step 1: AI Explains -->
            <div style="background: #080c16; border: 1px solid rgba(255,255,255,0.08); border-left: 3px solid var(--accent-cyan); border-radius: var(--radius-md); padding: 16px; margin-bottom: 16px;">
              <div style="font-size: 11px; font-weight: 800; color: var(--accent-cyan); text-transform: uppercase; margin-bottom: 6px;">
                📖 Step 1: Core Concept Breakdown
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--text-primary);">
                ${this.escapeHtml(lesson.explanation)}
              </div>
            </div>

            <!-- Step 2: Real-World Example -->
            <div style="background: #080c16; border: 1px solid rgba(255,255,255,0.08); border-left: 3px solid var(--accent-violet); border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px;">
              <div style="font-size: 11px; font-weight: 800; color: var(--accent-violet); text-transform: uppercase; margin-bottom: 6px;">
                💡 Step 2: Real-World Analogy
              </div>
              <div style="font-size: 13px; line-height: 1.7; color: var(--text-secondary);">
                ${this.escapeHtml(lesson.realWorldExample)}
              </div>
            </div>

            <!-- Step 3: Check Understanding (3 Questions) -->
            <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 18px;">
              <div style="font-size: 12px; font-weight: 800; color: var(--accent-amber); text-transform: uppercase; margin-bottom: 12px;">
                ✍️ Step 3: Check Your Understanding (3 Quick Diagnostic Questions)
              </div>

              <div style="display: flex; flex-direction: column; gap: 14px;" id="tutorQuestionsBox">
                ${(lesson.checkQuestions || []).map((q, qIdx) => `
                  <div class="tutor-q-card" data-qidx="${qIdx}" style="background: #080c16; border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius-md); padding: 14px;">
                    <div style="font-weight: 700; font-size: 13px; margin-bottom: 10px;">Q${qIdx + 1}. ${this.escapeHtml(q.question)}</div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                      ${(q.options || []).map((opt, oIdx) => `
                        <button class="tutor-opt-btn btn btn-ghost" data-q="${qIdx}" data-opt="${oIdx}" style="font-size: 12px; text-align: left; justify-content: flex-start; padding: 8px 12px; border: 1px solid rgba(255,255,255,0.1);">
                          ${['A', 'B', 'C', 'D'][oIdx]}. ${this.escapeHtml(opt)}
                        </button>
                      `).join('')}
                    </div>
                    <div class="tutor-feedback-box" style="display: none; margin-top: 10px; padding: 10px; border-radius: var(--radius-sm); font-size: 12px;"></div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Bottom Navigation -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px;">
              <button class="btn btn-ghost" id="btnPrevTopic" ${currentTopicIndex <= 0 ? 'disabled' : ''}>← Previous Topic</button>
              <button class="btn btn-primary" id="btnNextTopic">Next Topic (${currentTopicIndex + 2}) →</button>
            </div>
          </div>
        `;

        // Voice Tutor button
        container.querySelector('#btnSpeakTutor')?.addEventListener('click', () => {
          if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(`${lesson.topicTitle}. ${lesson.explanation}. For example: ${lesson.realWorldExample}`);
            window.speechSynthesis.speak(utter);
          }
        });

        // Diagnostic question options
        container.querySelectorAll('.tutor-opt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const qIdx = parseInt(btn.dataset.q, 10);
            const optIdx = parseInt(btn.dataset.opt, 10);
            const qData = lesson.checkQuestions[qIdx];
            const isCorrect = optIdx === qData.correctIndex;
            const parentCard = btn.closest('.tutor-q-card');
            const feedbackBox = parentCard.querySelector('.tutor-feedback-box');

            parentCard.querySelectorAll('.tutor-opt-btn').forEach(b => {
              b.style.borderColor = 'rgba(255,255,255,0.1)';
              b.style.background = 'transparent';
            });

            if (isCorrect) {
              btn.style.borderColor = 'var(--accent-emerald)';
              btn.style.background = 'var(--accent-emerald-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--accent-emerald-subtle)';
              feedbackBox.style.color = 'var(--accent-emerald)';
              feedbackBox.innerHTML = `✓ <strong>Correct!</strong> Concept mastered.`;
            } else {
              btn.style.borderColor = 'var(--accent-rose)';
              btn.style.background = 'var(--accent-rose-subtle)';
              feedbackBox.style.display = 'block';
              feedbackBox.style.background = 'var(--accent-rose-subtle)';
              feedbackBox.style.color = 'var(--accent-rose)';
              feedbackBox.innerHTML = `❌ <strong>Incorrect.</strong> ${this.escapeHtml(qData.reteachHint)}`;

              // Auto-log to Mistake Notebook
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
            <span class="badge badge-rose" style="margin-bottom: 4px;">Smart Revision Engine</span>
            <h2 class="modal-title">📕 Mistake Notebook</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseMistakeModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 70vh; overflow-y: auto;" id="mistakesListBody">
          <div style="text-align: center; padding: 20px;">Loading mistakes...</div>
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
            <div style="font-size: 32px; margin-bottom: 8px;">🎉</div>
            <h3 style="font-weight: 700; margin-bottom: 4px;">No Mistakes Logged Yet!</h3>
            <p style="font-size: 12px; color: var(--text-secondary);">When you miss a quiz question or diagnostic check, AI logs it here with detailed reteaching.</p>
          </div>
        `;
        return;
      }

      body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 14px;">
          ${mistakes.map((m, idx) => `
            <div style="background: #080c16; border: 1px solid rgba(244, 63, 94, 0.3); border-radius: var(--radius-lg); padding: 16px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span class="badge badge-rose">${this.escapeHtml(m.mistakeType || 'Concept Mistake')}</span>
                <span style="font-size: 11px; color: var(--text-tertiary);">${this.escapeHtml(m.documentName || 'Document')}</span>
              </div>
              <div style="font-size: 13px; font-weight: 700; margin-bottom: 10px;">${this.escapeHtml(m.question)}</div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; margin-bottom: 10px;">
                <div style="background: rgba(244, 63, 94, 0.1); padding: 8px; border-radius: var(--radius-sm); color: var(--accent-rose);">
                  <strong>Your Answer:</strong> ${this.escapeHtml(m.userAnswer)}
                </div>
                <div style="background: rgba(16, 185, 129, 0.1); padding: 8px; border-radius: var(--radius-sm); color: var(--accent-emerald);">
                  <strong>Correct Answer:</strong> ${this.escapeHtml(m.correctAnswer)}
                </div>
              </div>

              <div style="background: var(--bg-surface); padding: 10px; border-radius: var(--radius-sm); font-size: 11.5px; color: var(--text-secondary);">
                <strong style="color: var(--accent-cyan);">AI Reteach:</strong> ${this.escapeHtml(m.explanation)}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } catch (err) {
      modal.querySelector('#mistakesListBody').innerHTML = `<div style="color: var(--accent-rose); padding: 20px;">Error: ${err.message}</div>`;
    }
  }

  // --------------------------------------------------------------------------
  // Exam Planner Modal
  // --------------------------------------------------------------------------
  async openPlannerModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog" style="width: 720px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-cyan" style="margin-bottom: 4px;">Study Strategist</span>
            <h2 class="modal-title">📅 AI Exam Timetable Planner</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnClosePlannerModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;">
          <form id="plannerForm" style="display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">Target Exam</label>
                <input type="text" class="input" id="planExamInput" value="Final Semester & Certification" required>
              </div>
              <div>
                <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">Subjects (Comma-separated)</label>
                <input type="text" class="input" id="planSubjectsInput" value="Physics, Biology, Chemistry, Mathematics" required>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">Days Until Exam</label>
                <input type="number" class="input" id="planDaysInput" value="7" min="1" max="90" required>
              </div>
              <div>
                <label style="font-size: 11.5px; font-weight: 700; color: var(--text-secondary); display: block; margin-bottom: 4px;">Daily Study Hours</label>
                <input type="number" class="input" id="planHoursInput" value="4" min="1" max="16" required>
              </div>
            </div>

            <button type="submit" class="btn btn-primary" style="padding: 10px;">⚡ Generate Daily Roadmap</button>
          </form>

          <div id="plannerResultsArea"></div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    modal.querySelector('#btnClosePlannerModal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    modal.querySelector('#plannerForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const examName = modal.querySelector('#planExamInput').value.trim();
      const subjects = modal.querySelector('#planSubjectsInput').value.trim();
      const durationDays = parseInt(modal.querySelector('#planDaysInput').value, 10);
      const dailyHours = parseInt(modal.querySelector('#planHoursInput').value, 10);

      const results = modal.querySelector('#plannerResultsArea');
      results.innerHTML = `<div style="text-align: center; padding: 20px; color: var(--accent-cyan);">Synthesizing timetable...</div>`;

      try {
        const res = await APIClient.generateStudyPlan(examName, subjects, durationDays, dailyHours);
        const plan = res.plan;

        results.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${(plan.days || []).map(d => `
              <div style="background: #080c16; border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); padding: 14px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                  <span class="badge badge-cyan">${d.date} (${d.targetMinutes / 60} hrs)</span>
                  <strong style="color: var(--accent-cyan); font-size: 13px;">${this.escapeHtml(d.focusSubject)}</strong>
                </div>
                <div style="display: flex; flex-direction: column; gap: 6px;">
                  ${(d.scheduleBlocks || []).map(b => `
                    <div style="display: flex; gap: 10px; font-size: 12px; color: var(--text-secondary);">
                      <span style="font-family: var(--font-mono); color: var(--text-tertiary);">${b.time}:</span>
                      <span>${this.escapeHtml(b.activity)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } catch (err) {
        results.innerHTML = `<div style="color: var(--accent-rose); padding: 10px;">Plan error: ${err.message}</div>`;
      }
    });
  }

  getMimeBadge(mime, filename) {
    if (filename.endsWith('.pdf') || mime === 'application/pdf') return 'PDF Document';
    if (filename.endsWith('.docx') || filename.endsWith('.doc')) return 'Word DOCX';
    return 'Text Notes';
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
