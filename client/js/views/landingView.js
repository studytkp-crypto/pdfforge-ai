/**
 * StudyPdfAI — Public SaaS Landing Page
 * Positioning: "One document. Every study format."
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class LandingView {
  constructor(container) {
    this.container = container;
  }

  render() {
    this.container.innerHTML = `
      <div class="landing-container">
        <!-- 1. Top Navbar -->
        <header class="landing-nav">
          <a href="#" class="brand-logo" id="brandHomeLink">
            ${Icons.logo}
            <span>StudyPdf<span class="brand-gradient-text">AI</span></span>
          </a>

          <ul class="nav-links">
            <li><a href="#formats" class="nav-link-item">6 Study Formats</a></li>
            <li><a href="#how-it-works" class="nav-link-item">How It Works</a></li>
            <li><a href="#pricing" class="nav-link-item">Pricing</a></li>
            <li><a href="#faqs" class="nav-link-item">FAQs</a></li>
          </ul>

          <div style="display: flex; gap: var(--space-3); align-items: center;">
            <button type="button" class="btn btn-ghost" id="btnLandingLogin">Sign In</button>
            <button type="button" class="btn btn-primary" id="btnLandingSignup">Get Started Free →</button>
          </div>
        </header>

        <!-- 2. Hero Section with Signature Format-Picker Centerpiece -->
        <section class="hero-section" style="padding: 64px 20px; text-align: center; max-width: 1100px; margin: 0 auto;">
          <div class="hero-badge" style="margin-bottom: 20px;">
            <span class="badge badge-cyan">⚡ Next-Gen Multi-Modal AI Study Workspace</span>
          </div>

          <h1 class="hero-title" style="font-size: var(--text-4xl); font-weight: 900; margin-bottom: 18px; line-height: 1.15;">
            One Document. <br><span class="brand-gradient-text">Every Study Format.</span>
          </h1>

          <p class="hero-subtitle" style="font-size: var(--text-base); color: var(--text-secondary); max-width: 700px; margin: 0 auto 36px auto; line-height: 1.75;">
            Upload any PDF, notes, or textbook and instantly transform it into Cornell notes, 3D interactive flashcards, mock exams, presentation slide decks, hierarchical mind maps, and synced audio lectures.
          </p>

          <!-- Signature Format-Picker Visual Centerpiece -->
          <div style="margin: 36px 0;" id="formats">
            <div style="font-size: var(--text-xs); font-weight: 800; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 16px;">
              ✨ Choose Your Target Study Output
            </div>
            <div class="format-picker-grid">
              <div class="format-tile-card selected" data-format="notes">
                <div class="format-icon-box" style="color: var(--accent-cyan);">📝</div>
                <div class="format-name">Cornell Notes</div>
                <div class="format-desc">Cue column, notes body & summary strip.</div>
              </div>

              <div class="format-tile-card" data-format="flashcards">
                <div class="format-icon-box" style="color: var(--accent-violet);">🎴</div>
                <div class="format-name">3D Flashcards</div>
                <div class="format-desc">Depth flip with realistic mastery rings.</div>
              </div>

              <div class="format-tile-card" data-format="exam">
                <div class="format-icon-box" style="color: var(--accent-amber);">⏱️</div>
                <div class="format-name">Mock Exam</div>
                <div class="format-desc">Configurable timed exams with review mode.</div>
              </div>

              <div class="format-tile-card" data-format="presentation">
                <div class="format-icon-box" style="color: var(--accent-blue);">📊</div>
                <div class="format-name">Slide Deck</div>
                <div class="format-desc">Slide rail & fullscreen presenter mode.</div>
              </div>

              <div class="format-tile-card" data-format="mindmap">
                <div class="format-icon-box" style="color: var(--accent-emerald);">🧠</div>
                <div class="format-name">Mind Map</div>
                <div class="format-desc">Zoomable node-link tree with topic colors.</div>
              </div>

              <div class="format-tile-card" data-format="audio_lesson">
                <div class="format-icon-box" style="color: var(--accent-rose);">🎙️</div>
                <div class="format-name">Audio Lecture</div>
                <div class="format-desc">Waveform player with karaoke synced text.</div>
              </div>
            </div>
          </div>

          <!-- Hero Actions & Dropzone Trigger -->
          <div class="hero-actions" style="display: flex; justify-content: center; gap: 14px; margin-bottom: 24px;">
            <button type="button" class="btn btn-primary" id="btnHeroUpload" style="padding: 14px 34px; font-size: var(--text-md);">
              ⚡ Upload Document & Transform Free
            </button>
            <button type="button" class="btn btn-ghost" id="btnHeroDemo" style="padding: 14px 24px; font-size: var(--text-sm);">
              Explore Live Demo →
            </button>
          </div>

          <div style="font-size: 12px; color: var(--text-tertiary);">
            ✓ 100% Free Starter Plan • 50 AI Credits Included • No Credit Card Required
          </div>
        </section>

        <!-- 3. Interactive Before/After Transformer Sandbox -->
        <section style="background: var(--bg-surface); border-top: 1px solid var(--border-default); border-bottom: 1px solid var(--border-default); padding: 60px 20px;">
          <div style="max-width: 1000px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 40px;">
              <span class="badge badge-violet">Live Transformer Sandbox</span>
              <h2 style="font-size: var(--text-3xl); font-weight: 800; margin-top: 10px;">From Dense 50-Page PDF to Instant Mastery</h2>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: stretch;">
              <!-- Before: Dense PDF -->
              <div style="background: var(--bg-card); border: 1px solid var(--border-default); border-radius: var(--radius-xl); padding: 24px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                  <span style="font-size: 12px; font-weight: 700; color: var(--text-tertiary); text-transform: uppercase;">Input Document</span>
                  <span class="badge badge-rose">Raw 60-Page PDF</span>
                </div>
                <div style="font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary); line-height: 1.7; background: var(--bg-input); padding: 14px; border-radius: var(--radius-md); max-height: 240px; overflow: hidden;">
                  Chapter 14: Cellular Respiration & ATP Synthase Kinetics...
                  In cellular respiration, glucose is catabolized through glycolysis, pyruvate oxidation, the Krebs cycle, and oxidative phosphorylation. In the presence of oxygen, pyruvate enters the mitochondrial matrix via active transport... [24,000 words remaining]
                </div>
              </div>

              <!-- After: 6 Output Formats -->
              <div style="background: var(--bg-card); border: 1.5px solid var(--accent-cyan); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--glow-cyan);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                  <span style="font-size: 12px; font-weight: 700; color: var(--accent-cyan); text-transform: uppercase;">StudyPdfAI Output</span>
                  <span class="badge badge-cyan">Instant Mastery</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 10px 14px; border-radius: var(--radius-md); font-size: var(--text-xs);">
                    <span>📝 <strong>Cornell Notes:</strong> Key cues, 4-step matrix & summary</span>
                    <span style="color: var(--accent-emerald);">✓ Ready</span>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 10px 14px; border-radius: var(--radius-md); font-size: var(--text-xs);">
                    <span>🎴 <strong>3D Flashcards:</strong> 12 High-yield concept cards</span>
                    <span style="color: var(--accent-emerald);">✓ Ready</span>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 10px 14px; border-radius: var(--radius-md); font-size: var(--text-xs);">
                    <span>⏱️ <strong>Mock Exam:</strong> 10-Question timed quiz with review</span>
                    <span style="color: var(--accent-emerald);">✓ Ready</span>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 10px 14px; border-radius: var(--radius-md); font-size: var(--text-xs);">
                    <span>🎙️ <strong>Audio Lecture:</strong> 6-Min audio lecture with synced text</span>
                    <span style="color: var(--accent-emerald);">✓ Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Pricing / Free Tier -->
        <section id="pricing" style="padding: 60px 20px; max-width: 960px; margin: 0 auto; text-align: center;">
          <h2 style="font-size: var(--text-3xl); font-weight: 800; margin-bottom: 12px;">Simple, Student-Friendly Pricing</h2>
          <p style="color: var(--text-secondary); margin-bottom: 36px;">Start for free today. Upgrade only when you need massive multi-book processing.</p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
            <!-- Free -->
            <div style="background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-xl); padding: 28px; text-align: left;">
              <h3 style="font-weight: 700; margin-bottom: 4px;">Free Starter</h3>
              <div style="font-size: 28px; font-weight: 900; margin-bottom: 16px;">₹0 <span style="font-size: 13px; font-weight: 400; color: var(--text-secondary);">/ forever</span></div>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: var(--text-secondary); margin-bottom: 24px;">
                <li>✓ 50 Free AI Credits</li>
                <li>✓ Cornell Notes & Flashcards</li>
                <li>✓ Standard Quizzes & Chat</li>
                <li>✓ Up to 600MB File Support</li>
              </ul>
              <button type="button" class="btn btn-primary" id="btnPricingFree" style="width: 100%;">Get Started Free</button>
            </div>

            <!-- Pro Scholar -->
            <div style="background: var(--bg-surface); border: 2px solid var(--accent-cyan); border-radius: var(--radius-xl); padding: 28px; text-align: left; box-shadow: var(--glow-cyan);">
              <span class="badge badge-cyan" style="margin-bottom: 6px;">Most Popular for Exams</span>
              <h3 style="font-weight: 700; margin-bottom: 4px;">Pro Scholar</h3>
              <div style="font-size: 28px; font-weight: 900; margin-bottom: 16px;">₹299 <span style="font-size: 13px; font-weight: 400; color: var(--text-secondary);">/ month</span></div>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 13px; color: var(--text-secondary); margin-bottom: 24px;">
                <li>✓ 500 AI Monthly Credits</li>
                <li>✓ All 6 Dedicated Study Formats</li>
                <li>✓ Full Timed Mock Exams</li>
                <li>✓ Slide Decks & Audio Lessons</li>
                <li>✓ Branded PDF Vector Exports</li>
              </ul>
              <button type="button" class="btn btn-primary" id="btnPricingPro" style="width: 100%;">Upgrade to Pro</button>
            </div>
          </div>
        </section>

        <!-- 5. Footer -->
        <footer style="border-top: 1px solid var(--border-default); padding: 30px 20px; text-align: center; font-size: 12px; color: var(--text-tertiary);">
          <div>© 2026 StudyPdfAI. All rights reserved. “One document. Every study format.”</div>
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

    this.container.querySelector('#btnPricingFree')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAuth('register');
    });

    this.container.querySelector('#btnPricingPro')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (store.getState().isAuthenticated) {
        if (window.pdfForgeApp && window.pdfForgeApp.checkoutModal) {
          window.pdfForgeApp.checkoutModal.open('pro');
        }
      } else {
        triggerAuth('register');
      }
    });

    // Format tile clicks
    this.container.querySelectorAll('.format-tile-card').forEach(card => {
      card.addEventListener('click', () => {
        this.container.querySelectorAll('.format-tile-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        store.state.activeGenerationType = card.dataset.format;
      });
    });
  }
}
