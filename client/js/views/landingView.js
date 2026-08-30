/**
 * StudyPdfAI — Scholarly Homepage (Enhanced Production UI)
 * Features:
 * 1. Sticky Frosted Glass Navbar with Glow
 * 2. 100% Responsive & Zoom-Resistant Grid Layouts (75%, 80%, 90%, 100%, 125%)
 * 3. Premium Light & Dark Themes with Smooth Switching & LocalStorage Memory
 * 4. Animated 4-Stat Count-Up on Scroll
 * 5. Dynamic Slow-Moving Gradient Mesh Hero Background
 * 6. Smooth 0.3s Card Lift & Glowing Border Hover Effects
 * 7. Scroll Reveal Animation for all Sections
 * 8. Visual Rhythm & Section Separation
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class LandingView {
  constructor(container) {
    this.container = container;
    this.hasAnimatedStats = false;
  }

  render() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';

    this.container.innerHTML = `
      <div class="landing-page-root">
        
        <!-- 1. STICKY FROSTED GLASS NAVBAR -->
        <nav class="landing-nav-wrapper" id="landingNavbar">
          <div class="landing-header">
            <a href="#" class="brand-logo" id="brandHomeLink">
              <div class="brand-logo-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
              <span class="brand-title">StudyPdf<span class="brand-gradient-text">AI</span></span>
            </a>

            <div class="landing-nav-actions">
              <!-- Theme Toggle Button -->
              <button type="button" class="btn btn-ghost btn-theme-toggle" id="btnThemeToggle" title="Toggle Light / Dark Theme">
                <span id="themeToggleIcon">${currentTheme === 'light' ? '🌙' : '☀️'}</span>
                <span id="themeToggleLabel" class="theme-toggle-text">${currentTheme === 'light' ? 'Dark' : 'Light'}</span>
              </button>

              <button type="button" class="btn btn-ghost" id="btnLandingLogin">Sign In</button>
              <button type="button" class="btn btn-primary" id="btnLandingSignup">Begin Study OS →</button>
            </div>
          </div>
        </nav>

        <!-- 2. HERO SECTION WITH SLOW-MOVING GRADIENT MESH -->
        <section class="landing-hero-section reveal-on-scroll">
          <div class="hero-mesh-background" aria-hidden="true">
            <div class="mesh-orb mesh-orb-1"></div>
            <div class="mesh-orb mesh-orb-2"></div>
            <div class="mesh-orb mesh-orb-3"></div>
            <div class="hero-particle-grid"></div>
          </div>

          <div class="landing-container hero-inner-content">
            <div class="hero-badge">
              <span class="pulse-sparkle">✦</span>
              <span class="font-mono hero-badge-text">EBBINGHAUS SPACED REPETITION ENGINE</span>
            </div>

            <h1 class="hero-headline font-display">
              Study Once. <br>
              <span class="hero-ember-gradient">Remember Forever.</span>
            </h1>

            <p class="hero-subtext">
              StudyPdfAI turns your textbooks, lecture notes, and slides into active study material — and tracks your retention over time so you always know what to review and when.
            </p>

            <div class="hero-cta-group">
              <button type="button" class="btn btn-primary hero-btn-primary" id="btnHeroUpload">
                + Feed Document & Start
              </button>
              <button type="button" class="btn btn-ghost hero-btn-ghost" id="btnHeroDemo">
                Explore Practice Workspace →
              </button>
            </div>
          </div>
        </section>

        <!-- 3. ANIMATED 4-STAT IMPACT BAR -->
        <section class="landing-stats-strip reveal-on-scroll" id="landingStatsSection">
          <div class="landing-container">
            <div class="stats-grid">
              
              <div class="stat-card">
                <div class="stat-number-wrap font-display">
                  <span class="stat-count" data-target="100" data-suffix="%">0%</span>
                </div>
                <div class="stat-title">Free & Open Access</div>
                <div class="stat-desc">Google AI Studio BYOK Key</div>
              </div>

              <div class="stat-card">
                <div class="stat-number-wrap font-display">
                  <span class="stat-count" data-target="6" data-suffix="">0</span>
                </div>
                <div class="stat-title">Dedicated Study Studios</div>
                <div class="stat-desc">Cornell, Flashcards, Exams & More</div>
              </div>

              <div class="stat-card">
                <div class="stat-number-wrap font-display">
                  <span class="stat-count" data-target="15" data-suffix="+">0</span>
                </div>
                <div class="stat-title">Global Languages</div>
                <div class="stat-desc">Bilingual Translation Studio</div>
              </div>

              <div class="stat-card">
                <div class="stat-number-wrap font-display">
                  <span class="stat-count" data-target="0" data-suffix="%">0%</span>
                </div>
                <div class="stat-title">Zero Hallucinations</div>
                <div class="stat-desc">Grounded Strict RAG Synthesis</div>
              </div>

            </div>
          </div>
        </section>

        <!-- 4. HOW THE STUDY OS WORKS SECTION -->
        <section class="landing-section section-study-os reveal-on-scroll">
          <div class="landing-container">
            <div class="section-header-wrap">
              <div class="font-label section-tag">HOW THE STUDY OS WORKS</div>
              <h2 class="section-title font-display">Cognitive Science Calibrated to Your Syllabus</h2>
              <p class="section-subtitle">A closed-loop learning architecture designed to eliminate passive rereading.</p>
            </div>

            <div class="study-os-grid">
              
              <div class="study-os-card hover-glow-card">
                <div class="os-step-number font-mono" style="color: var(--accent-ember);">01. WHAT IT TRACKS</div>
                <h3 class="font-display os-card-title">Continuous Telemetry</h3>
                <p class="os-card-desc">
                  Remembers every concept you've read, quiz question you've answered, and fact you've forgotten across all your documents.
                </p>
                <div class="os-card-badge-line" style="background: var(--accent-ember-subtle); color: var(--accent-ember);">
                  <span>✓ Concept-Level Mastery Logs</span>
                </div>
              </div>

              <div class="study-os-card hover-glow-card">
                <div class="os-step-number font-mono" style="color: var(--mastery-strong);">02. HOW IT DECIDES</div>
                <h3 class="font-display os-card-title">Memory Decay Curve</h3>
                <p class="os-card-desc">
                  Calibrates your daily review queue to the Ebbinghaus forgetting curve, prioritizing items before memory decays below 80%.
                </p>
                <div class="os-card-badge-line" style="background: var(--mastery-strong-subtle); color: var(--mastery-strong);">
                  <span>✓ 4-Stage Spaced Intervals</span>
                </div>
              </div>

              <div class="study-os-card hover-glow-card">
                <div class="os-step-number font-mono" style="color: var(--mastery-weak);">03. AS EXAMS APPROACH</div>
                <h3 class="font-display os-card-title">Targeted Consolidation</h3>
                <p class="os-card-desc">
                  Automatically condenses your weak-topic mistake notebook into high-yield active recall sheets and timed mock exams.
                </p>
                <div class="os-card-badge-line" style="background: var(--mastery-weak-subtle); color: var(--mastery-weak);">
                  <span>✓ 1-Click AI Mistake Drills</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- 5. SIX CORE STUDY STUDIOS GRID SECTION -->
        <section class="landing-section section-studios reveal-on-scroll">
          <div class="landing-container">
            <div class="section-header-wrap">
              <div class="font-label section-tag">FEED ONE DOCUMENT. EXTRACT SIX STUDY FORMATS.</div>
              <h2 class="section-title font-display">Multi-Modal Study Studios</h2>
              <p class="section-subtitle">Zero-hallucination structured formats generated in seconds from any PDF, textbook, or notes.</p>
            </div>

            <div class="quick-actions-grid responsive-studios-grid">
              
              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">📝</div>
                <div class="qa-title">Cornell Notes</div>
                <div class="qa-desc">3-Zone cues, source-ordered notes, and verified synthesis summary.</div>
              </div>

              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">🎴</div>
                <div class="qa-title">Active Recall Cards</div>
                <div class="qa-desc">Single-concept front & source-grounded back definitions with stable tracking IDs.</div>
              </div>

              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">⏱️</div>
                <div class="qa-title">Timed Mock Exams</div>
                <div class="qa-desc">Calibrated MCQs with verified concept citations and explanation breakdowns.</div>
              </div>

              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">📊</div>
                <div class="qa-title">Slide Decks</div>
                <div class="qa-desc">Parallel structured key facts and presenter notes matching source flow.</div>
              </div>

              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">🧠</div>
                <div class="qa-title">Retention Mind Maps</div>
                <div class="qa-desc">Hierarchical tree color-graded by memory status (strong, fading, weak).</div>
              </div>

              <div class="quick-action-card studio-card-lift">
                <div class="qa-icon-bubble">🎙️</div>
                <div class="qa-title">Audio Lectures</div>
                <div class="qa-desc">Grounded spoken lecture script with pause markers and conversational transitions.</div>
              </div>

            </div>
          </div>
        </section>

        <!-- 6. MINIMAL SCHOLARLY FOOTER -->
        <footer class="landing-footer reveal-on-scroll">
          <div class="landing-container">
            <div class="footer-inner-content">
              <div class="footer-brand-wrap">
                <span class="brand-title" style="font-size: 16px;">StudyPdf<span class="brand-gradient-text">AI</span></span>
                <span style="margin: 0 10px; opacity: 0.3;">•</span>
                <span>Study once. Remember forever.</span>
              </div>
              <div class="footer-copy">
                © 2026 StudyPdfAI. Grounded in memory retention science.
              </div>
            </div>
          </div>
        </footer>

      </div>
    `;

    this.bindEvents();
    this.initScrollReveal();
    this.initStatsCountUp();
  }

  bindEvents() {
    const triggerAuth = (mode) => {
      if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
        window.pdfForgeApp.authModal.open(mode);
      } else {
        store.emit('modal:auth', mode);
      }
    };

    // Theme Toggle Handler
    const themeBtn = this.container.querySelector('#btnThemeToggle');
    themeBtn?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('studypdf_theme', nextTheme);

      const icon = this.container.querySelector('#themeToggleIcon');
      const label = this.container.querySelector('#themeToggleLabel');
      if (icon) icon.textContent = nextTheme === 'light' ? '🌙' : '☀️';
      if (label) label.textContent = nextTheme === 'light' ? 'Dark' : 'Light';
    });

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

  initScrollReveal() {
    const revealElements = this.container.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

  initStatsCountUp() {
    const statsSection = this.container.querySelector('#landingStatsSection');
    if (!statsSection) return;

    const countElements = this.container.querySelectorAll('.stat-count');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimatedStats) {
          this.hasAnimatedStats = true;
          this.animateNumbers(countElements);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  }

  animateNumbers(elements) {
    elements.forEach(el => {
      const target = parseInt(el.dataset.target, 10) || 0;
      const suffix = el.dataset.suffix || '';
      if (target === 0) {
        el.textContent = `0${suffix}`;
        return;
      }

      const duration = 2000; // ~2 seconds
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: easeOutExpo
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = Math.floor(easeOut * target);

        el.textContent = `${currentVal}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(updateCount);
    });
  }
}
