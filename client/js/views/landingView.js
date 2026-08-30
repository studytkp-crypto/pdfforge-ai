/**
 * StudyPdfAI — Scholarly Landing Page
 * Positioning: "Study once. Remember forever. Calibrated to memory retention."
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

        <!-- 2. Hero Section: "Study Once. Remember Forever." -->
        <section style="padding: 80px 24px 60px 24px; text-align: center; max-width: 900px; margin: 0 auto;">
          <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border: 1px solid var(--accent-ember-border); border-radius: var(--radius-xs); background: var(--accent-ember-subtle); margin-bottom: 24px;">
            <span class="font-mono" style="font-size: 11.5px; color: var(--accent-ember); font-weight: 600;">EBBINGHAUS SPACED REPETITION ENGINE</span>
          </div>

          <h1 class="font-display" style="font-size: 52px; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; margin-bottom: 24px; color: var(--ink-primary);">
            Study Once. <br>
            <span style="color: var(--accent-ember);">Remember Forever.</span>
          </h1>

          <p style="font-size: 16px; color: var(--ink-muted); line-height: 1.7; max-width: 680px; margin: 0 auto 36px auto;">
            Upload your textbooks, lectures, and notes once. <strong>StudyPdfAI</strong> extracts verbatim source concepts into Cornell notes, active recall cards, calibrated exams, and a 1-on-1 AI Tutor calibrated to memory decay curves.
          </p>

          <div style="display: flex; justify-content: center; gap: 14px; margin-bottom: 48px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="btnHeroUpload" style="padding: 13px 32px; font-size: 14px;">
              + Feed Document & Start
            </button>
            <button type="button" class="btn btn-ghost" id="btnHeroDemo" style="padding: 13px 24px; font-size: 14px;">
              Explore Practice Workspace →
            </button>
          </div>

          <!-- Academic Principles Strip -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; text-align: left;">
            <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;">
              <div class="font-mono" style="font-size: 11px; color: var(--accent-ember); margin-bottom: 6px;">01. ZERO HALLUCINATION</div>
              <h3 class="font-display" style="font-size: 15px; margin-bottom: 6px;">Source Fidelity</h3>
              <p style="font-size: 12px; color: var(--ink-muted); line-height: 1.5;">Every card, formula, and question traces directly to your uploaded text.</p>
            </div>

            <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;">
              <div class="font-mono" style="font-size: 11px; color: var(--mastery-strong); margin-bottom: 6px;">02. SPACED REPETITION</div>
              <h3 class="font-display" style="font-size: 15px; margin-bottom: 6px;">Memory Consolidation</h3>
              <p style="font-size: 12px; color: var(--ink-muted); line-height: 1.5;">Tracks retention health across 14-day Ebbinghaus forgetting curves.</p>
            </div>

            <div style="background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 20px;">
              <div class="font-mono" style="font-size: 11px; color: var(--mastery-weak); margin-bottom: 6px;">03. ERROR NOTEBOOK</div>
              <h3 class="font-display" style="font-size: 15px; margin-bottom: 6px;">Targeted Review</h3>
              <p style="font-size: 12px; color: var(--ink-muted); line-height: 1.5;">Logs diagnostic mistakes with precise conceptual reteaching.</p>
            </div>
          </div>
        </section>

        <!-- 3. Minimal Scholarly Footer -->
        <footer style="border-top: 1px solid var(--line-hairline); padding: 32px 24px; text-align: center; font-size: 12px; color: var(--ink-faint); font-family: var(--font-mono);">
          © 2026 StudyPdfAI. Grounded in memory retention science.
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
