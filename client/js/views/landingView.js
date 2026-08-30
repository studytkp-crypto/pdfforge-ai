/**
 * StudyPdfAI — Scholarly Homepage (PART 3 Master Copy Rewrite)
 * Identity: StudyPdfAI
 * Tagline: Study once. Remember forever.
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class LandingView {
  constructor(container) {
    this.container = container;
  }

  render() {
    this.container.innerHTML = `
      <div style="background-color: var(--bg-base); min-height: 100vh; color: var(--ink-primary);">
        
        <!-- 1. Scholarly Top Navbar -->
        <header style="display: flex; justify-content: space-between; align-items: center; padding: 20px 48px; border-bottom: 1px solid var(--line-hairline); max-width: 1200px; margin: 0 auto;">
          <a href="#" class="brand-logo" id="brandHomeLink">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B35" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <span>StudyPdf<span class="brand-gradient-text">AI</span></span>
          </a>

          <div style="display: flex; gap: 12px; align-items: center;">
            <button type="button" class="btn btn-ghost" id="btnLandingLogin">Sign In</button>
            <button type="button" class="btn btn-primary" id="btnLandingSignup">Begin Study OS →</button>
          </div>
        </header>

        <!-- 2. Hero Section: Leading with the Memory / Retention Promise -->
        <section style="padding: 80px 24px 60px 24px; text-align: center; max-width: 900px; margin: 0 auto;">
          <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border: 1px solid var(--accent-ember-border); border-radius: var(--radius-xs); background: var(--accent-ember-subtle); margin-bottom: 24px;">
            <span class="font-mono" style="font-size: 11.5px; color: var(--accent-ember); font-weight: 600;">EBBINGHAUS SPACED REPETITION ENGINE</span>
          </div>

          <h1 class="font-display" style="font-size: 52px; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; margin-bottom: 24px; color: var(--ink-primary);">
            Study Once. <br>
            <span style="color: var(--accent-ember);">Remember Forever.</span>
          </h1>

          <p style="font-size: 16.5px; color: var(--ink-muted); line-height: 1.7; max-width: 680px; margin: 0 auto 36px auto;">
            StudyPdfAI turns your textbooks, lecture notes, and slides into active study material — and tracks your retention over time so you always know what to review and when.
          </p>

          <div style="display: flex; justify-content: center; gap: 14px; margin-bottom: 56px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="btnHeroUpload" style="padding: 13px 32px; font-size: 14px;">
              + Feed Document & Start
            </button>
            <button type="button" class="btn btn-ghost" id="btnHeroDemo" style="padding: 13px 24px; font-size: 14px;">
              Explore Practice Workspace →
            </button>
          </div>

          <!-- 3. Concrete 3-Line "Study OS" Section -->
          <div style="border-top: 1px solid var(--line-hairline); border-bottom: 1px solid var(--line-hairline); padding: 36px 0; margin-bottom: 60px;">
            <div class="font-label" style="margin-bottom: 20px; color: var(--accent-ember); text-align: center;">HOW THE STUDY OS WORKS</div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; text-align: left;">
              <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 22px;">
                <div class="font-mono" style="font-size: 11px; color: var(--accent-ember); margin-bottom: 8px;">01. WHAT IT TRACKS</div>
                <h3 class="font-display" style="font-size: 16px; margin-bottom: 8px; color: var(--ink-primary);">Continuous Telemetry</h3>
                <p style="font-size: 13px; color: var(--ink-muted); line-height: 1.6;">
                  Remembers every concept you've read, quiz question you've answered, and fact you've forgotten across all your documents.
                </p>
              </div>

              <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 22px;">
                <div class="font-mono" style="font-size: 11px; color: var(--mastery-strong); margin-bottom: 8px;">02. HOW IT DECIDES</div>
                <h3 class="font-display" style="font-size: 16px; margin-bottom: 8px; color: var(--ink-primary);">Memory Decay Curve</h3>
                <p style="font-size: 13px; color: var(--ink-muted); line-height: 1.6;">
                  Calibrates your daily review queue to the Ebbinghaus forgetting curve, prioritizing items before memory decays below 80%.
                </p>
              </div>

              <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 22px;">
                <div class="font-mono" style="font-size: 11px; color: var(--mastery-weak); margin-bottom: 8px;">03. AS EXAMS APPROACH</div>
                <h3 class="font-display" style="font-size: 16px; margin-bottom: 8px; color: var(--ink-primary);">Targeted Consolidation</h3>
                <p style="font-size: 13px; color: var(--ink-muted); line-height: 1.6;">
                  Automatically condenses your weak-topic mistake notebook into high-yield active recall sheets and timed mock exams.
                </p>
              </div>
            </div>
          </div>

          <!-- 4. Supporting 6 Core Study Studios Grid -->
          <div style="text-align: left;">
            <div class="font-label" style="margin-bottom: 14px; color: var(--ink-muted);">FEED ONE DOCUMENT. EXTRACT SIX STUDY FORMATS.</div>
            
            <div class="quick-actions-grid">
              <div class="quick-action-card">
                <div class="qa-icon-bubble">📝</div>
                <div class="qa-title">Cornell Notes</div>
                <div class="qa-desc">3-Zone cues, source-ordered notes, and verified synthesis summary.</div>
              </div>

              <div class="quick-action-card">
                <div class="qa-icon-bubble">🎴</div>
                <div class="qa-title">Active Recall Cards</div>
                <div class="qa-desc">Single-concept front & source-grounded back definitions with stable tracking IDs.</div>
              </div>

              <div class="quick-action-card">
                <div class="qa-icon-bubble">⏱️</div>
                <div class="qa-title">Timed Mock Exams</div>
                <div class="qa-desc">Calibrated MCQs with verified concept citations and explanation breakdowns.</div>
              </div>

              <div class="quick-action-card">
                <div class="qa-icon-bubble">📊</div>
                <div class="qa-title">Slide Decks</div>
                <div class="qa-desc">Parallel structured key facts and presenter notes matching source flow.</div>
              </div>

              <div class="quick-action-card">
                <div class="qa-icon-bubble">🧠</div>
                <div class="qa-title">Retention Mind Maps</div>
                <div class="qa-desc">Hierarchical tree color-graded by memory status (strong, fading, weak).</div>
              </div>

              <div class="quick-action-card">
                <div class="qa-icon-bubble">🎙️</div>
                <div class="qa-title">Audio Lectures</div>
                <div class="qa-desc">Grounded spoken lecture script with pause markers and conversational transitions.</div>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Minimal Scholarly Footer -->
        <footer style="border-top: 1px solid var(--line-hairline); padding: 32px 24px; text-align: center; font-size: 12px; color: var(--ink-faint); font-family: var(--font-mono);">
          © 2026 StudyPdfAI. “Study once. Remember forever.” Grounded in memory retention science.
        </footer>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const triggerAuth = (mode) => {
      if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
        window.pdfForgeApp.authModal.open(mode);
      } else {
        store.emit('modal:auth', mode);
      }
    };

    this.container.querySelector('#btnLandingLogin')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAuth('login');
    });

    this.container.querySelector('#btnLandingSignup')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAuth('register');
    });

    this.container.querySelector('#btnHeroUpload')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
        if (window.pdfForgeApp && window.pdfForgeApp.uploadModal) {
          window.pdfForgeApp.uploadModal.open();
        }
      } else {
        triggerAuth('register');
      }
    });

    this.container.querySelector('#btnHeroDemo')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAuth('login');
    });
  }
}
