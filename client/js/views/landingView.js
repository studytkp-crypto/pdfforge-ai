/**
 * StudyPdfAI — High-Converting SaaS Landing Page
 * Positioning: "Study once. Remember forever. StudyPdfAI remembers what you've studied."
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
            <li><a href="#study-os" class="nav-link-item">My Study OS</a></li>
            <li><a href="#tutor-mode" class="nav-link-item">AI Tutor Mode</a></li>
            <li><a href="#pricing" class="nav-link-item">Pricing</a></li>
            <li><a href="#faqs" class="nav-link-item">FAQs</a></li>
          </ul>

          <div style="display: flex; gap: var(--space-3); align-items: center;">
            <button type="button" class="btn btn-ghost" id="btnLandingLogin">Sign In</button>
            <button type="button" class="btn btn-primary" id="btnLandingSignup">Get Started Free →</button>
          </div>
        </header>

        <!-- 2. Hero Section: "Study once. Remember forever." -->
        <section class="hero-section" style="padding: 72px 20px 48px 20px; text-align: center; max-width: 1040px; margin: 0 auto;">
          <div class="hero-badge" style="margin-bottom: 20px;">
            <span class="badge badge-cyan">🎓 The Complete AI Study OS for Students</span>
          </div>

          <h1 class="hero-title" style="font-size: 48px; font-weight: 900; margin-bottom: 20px; line-height: 1.15; letter-spacing: -0.02em;">
            Study Once. <br><span class="brand-gradient-text">Remember Forever.</span>
          </h1>

          <p class="hero-subtitle" style="font-size: 17px; color: var(--text-secondary); max-width: 720px; margin: 0 auto 36px auto; line-height: 1.7;">
            Upload your lectures, notes, or PDFs once. <strong>StudyPdfAI</strong> turns them into Cornell notes, 3D flashcards, timed mock exams, slide decks, mind maps, and a <strong>1-on-1 AI Tutor that actually teaches you chapter by chapter</strong> until you master every concept.
          </p>

          <!-- Hero Action Buttons -->
          <div class="hero-actions" style="display: flex; justify-content: center; gap: 14px; margin-bottom: 40px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="btnHeroUpload" style="padding: 14px 36px; font-size: 15px; font-weight: 800;">
              ⚡ Upload PDF & Start Learning Free
            </button>
            <button type="button" class="btn btn-ghost" id="btnHeroDemo" style="padding: 14px 26px; font-size: 14px; border: 1px solid rgba(255,255,255,0.15);">
              Explore Interactive Demo →
            </button>
          </div>

          <!-- Feature Spotlight Badges -->
          <div style="display: flex; justify-content: center; gap: 24px; font-size: 13px; color: var(--text-tertiary); flex-wrap: wrap; margin-bottom: 48px;">
            <span>✓ Remembers What You Studied</span>
            <span>✓ Tracks Weak Topics</span>
            <span>✓ Free Starter Plan (50 Credits)</span>
            <span>✓ Up to 600MB File Support</span>
          </div>

          <!-- 3. Signature Feature Trio Preview (My Study OS + AI Tutor + 6 Formats) -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; text-align: left; margin-bottom: 40px;" id="study-os">
            <!-- Feature 1: My Study OS -->
            <div style="background: #0d1424; border: 1px solid rgba(0, 240, 255, 0.25); border-radius: var(--radius-xl); padding: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
              <div style="font-size: 28px; margin-bottom: 12px;">📊</div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-cyan); margin-bottom: 6px;">Persistent Study OS</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">
                Daily study streaks, exam countdown timers, automated revision schedules, and weak-topic diagnostics that guide your study sessions every single day.
              </p>
            </div>

            <!-- Feature 2: AI Tutor Mode -->
            <div style="background: #0d1424; border: 1px solid rgba(139, 92, 246, 0.3); border-radius: var(--radius-xl); padding: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);" id="tutor-mode">
              <div style="font-size: 28px; margin-bottom: 12px;">🎓</div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-violet); margin-bottom: 6px;">Interactive AI Tutor</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">
                Teaches topic-by-topic with real-world analogies, diagnostic check questions, and instant reteaching if you miss a question. Switch between Beginner and JEE mode anytime.
              </p>
            </div>

            <!-- Feature 3: Smart Mistake Notebook -->
            <div style="background: #0d1424; border: 1px solid rgba(244, 63, 94, 0.25); border-radius: var(--radius-xl); padding: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
              <div style="font-size: 28px; margin-bottom: 12px;">📕</div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--accent-rose); margin-bottom: 6px;">Mistake Notebook</h3>
              <p style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">
                Every missed quiz question is automatically logged with categorized explanations (Concept, Numerical, Formula) so you can review only your mistakes before exams.
              </p>
            </div>
          </div>
        </section>

        <!-- 4. Transparent Student-Friendly Pricing -->
        <section id="pricing" style="padding: 60px 20px; max-width: 960px; margin: 0 auto; text-align: center;">
          <h2 style="font-size: 32px; font-weight: 900; margin-bottom: 10px;">Simple, Outcome-Based Pricing</h2>
          <p style="color: var(--text-secondary); margin-bottom: 36px; font-size: 14px;">Invest in high exam scores. Free forever starter plan included.</p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
            <!-- Free -->
            <div style="background: #0d1424; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-xl); padding: 28px; text-align: left;">
              <h3 style="font-weight: 800; font-size: 18px; margin-bottom: 4px;">Free Starter</h3>
              <div style="font-size: 32px; font-weight: 900; margin-bottom: 16px;">₹0 <span style="font-size: 13px; font-weight: 400; color: var(--text-secondary);">/ forever</span></div>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: var(--text-secondary); margin-bottom: 24px;">
                <li>✓ 50 Free AI Credits</li>
                <li>✓ Cornell Notes & 3D Flashcards</li>
                <li>✓ My Study OS Dashboard</li>
                <li>✓ Up to 600MB File Support</li>
              </ul>
              <button type="button" class="btn btn-primary" id="btnPricingFree" style="width: 100%;">Get Started Free</button>
            </div>

            <!-- Pro Scholar -->
            <div style="background: #0d1424; border: 2px solid var(--accent-cyan); border-radius: var(--radius-xl); padding: 28px; text-align: left; box-shadow: var(--glow-cyan);">
              <span class="badge badge-cyan" style="margin-bottom: 6px;">Most Popular for Exams</span>
              <h3 style="font-weight: 800; font-size: 18px; margin-bottom: 4px;">Pro Scholar</h3>
              <div style="font-size: 32px; font-weight: 900; margin-bottom: 16px;">₹299 <span style="font-size: 13px; font-weight: 400; color: var(--text-secondary);">/ month</span></div>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 13px; color: var(--text-secondary); margin-bottom: 24px;">
                <li>✓ 500 AI Monthly Credits</li>
                <li>✓ Unlimited AI Tutor Mode & Voice</li>
                <li>✓ Mistake Notebook & Smart Revision</li>
                <li>✓ Timed Mock Exams & Presentation Studio</li>
                <li>✓ Certified Vector PDF Exports</li>
              </ul>
              <button type="button" class="btn btn-primary" id="btnPricingPro" style="width: 100%;">Upgrade to Pro</button>
            </div>
          </div>
        </section>

        <!-- 5. Footer -->
        <footer style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding: 32px 20px; text-align: center; font-size: 12px; color: var(--text-tertiary);">
          <div>© 2026 StudyPdfAI. All rights reserved. “Study once. Remember forever.”</div>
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
  }
}
