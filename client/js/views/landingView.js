/**
 * StudyPdfAI — Premium AI Study Platform (Master Homepage & Multi-Page Hub)
 * Tagline: "Study once. Remember forever."
 * Themes: Dark Deep Navy (#0A0F1E) with Electric Purple (#7C3AED) & Sky Cyan (#0284C7), and Premium Light
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class LandingView {
  constructor(container) {
    this.container = container;
    this.activeTab = 'home'; // 'home' | 'features' | 'how_it_works' | 'pricing' | 'library' | 'blog' | 'about'
    this.hasAnimatedStats = false;
    this.selectedFormatPill = 'notes';
    this.isPasteMode = false;
  }

  render() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';

    this.container.innerHTML = `
      <div class="landing-page-root">
        
        <!-- 1. STICKY FROSTED GLASS NAVBAR -->
        <nav class="landing-nav-wrapper" id="landingNavbar">
          <div class="landing-header">
            
            <!-- Brand Logo -->
            <a href="#" class="brand-logo" id="brandLogoLink">
              <div class="brand-logo-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  <path d="M9 7h6m-6 4h4" stroke-linecap="round"/>
                </svg>
              </div>
              <span class="brand-title">StudyPdf<span class="brand-gradient-text">AI</span></span>
            </a>

            <!-- Center Navigation Links -->
            <div class="landing-nav-links" id="landingNavLinks">
              <button type="button" class="nav-link-btn ${this.activeTab === 'home' ? 'active' : ''}" data-tab="home">Home</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'features' ? 'active' : ''}" data-tab="features">Features</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'how_it_works' ? 'active' : ''}" data-tab="how_it_works">How It Works</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'pricing' ? 'active' : ''}" data-tab="pricing">Pricing</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'library' ? 'active' : ''}" data-tab="library">Study Library</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button>
              <button type="button" class="nav-link-btn ${this.activeTab === 'about' ? 'active' : ''}" data-tab="about">About</button>
            </div>

            <!-- Right Actions -->
            <div class="landing-nav-actions">
              
              <!-- My Library Quick Link -->
              <button type="button" class="btn btn-ghost btn-nav-icon" id="btnNavMyLibrary" title="Open My Study Library">
                <span>📚</span>
                <span class="hide-on-mobile" style="font-size: 11.5px; font-weight: 600;">Library</span>
              </button>

              <!-- Language Globe Selector -->
              <div class="nav-lang-dropdown">
                <select id="navLangSelector" title="Select Interface Language" class="nav-select-clean">
                  <option value="en">🌐 EN</option>
                  <option value="es">🇪🇸 ES</option>
                  <option value="hi">🇮🇳 HI</option>
                  <option value="fr">🇫🇷 FR</option>
                  <option value="de">🇩🇪 DE</option>
                  <option value="ja">🇯🇵 JA</option>
                  <option value="zh">🇨🇳 ZH</option>
                  <option value="ar">🇸🇦 AR</option>
                  <option value="pt">🇧🇷 PT</option>
                </select>
              </div>

              <!-- Theme Toggle -->
              <button type="button" class="btn btn-ghost btn-theme-toggle" id="btnThemeToggle" title="Toggle Theme">
                <span id="themeToggleIcon">${currentTheme === 'light' ? '🌙' : '☀️'}</span>
              </button>

              <!-- Primary Upload CTA Button -->
              <button type="button" class="btn btn-primary btn-gradient-cta" id="btnNavUpload">
                <span>⚡ Upload PDF</span>
              </button>

              <!-- Sign In Trigger -->
              <button type="button" class="btn btn-ghost" id="btnLandingLogin" style="font-size: 12px; padding: 6px 12px;">Sign In</button>
            </div>

          </div>
        </nav>

        <!-- 2. DYNAMIC CONTENT CONTAINER (TAB SWITCHING) -->
        <main class="landing-content-viewport" id="landingMainViewport">
          ${this.renderTabContent()}
        </main>

        <!-- 3. PREMIUM 4-COLUMN FOOTER -->
        <footer class="landing-footer reveal-on-scroll">
          <div class="landing-container">
            
            <div class="footer-columns-grid">
              
              <!-- Column 1: Brand -->
              <div class="footer-col-brand">
                <a href="#" class="brand-logo" style="margin-bottom: 12px; display: inline-flex;">
                  <div class="brand-logo-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                  </div>
                  <span class="brand-title" style="font-size: 17px;">StudyPdf<span class="brand-gradient-text">AI</span></span>
                </a>
                <p class="footer-tagline">“Study once. Remember forever.”</p>
                <p class="footer-desc">
                  The zero-hallucination cognitive study operating system that turns any document into verified notes, 3D flashcards, and mock exams.
                </p>
                <div class="footer-social-row">
                  <a href="https://github.com" target="_blank" class="footer-social-btn" title="GitHub">🐙</a>
                  <a href="https://twitter.com" target="_blank" class="footer-social-btn" title="X / Twitter">🐦</a>
                  <a href="https://discord.com" target="_blank" class="footer-social-btn" title="Discord">💬</a>
                  <a href="https://linkedin.com" target="_blank" class="footer-social-btn" title="LinkedIn">💼</a>
                </div>
              </div>

              <!-- Column 2: Product -->
              <div class="footer-col">
                <div class="footer-heading">Product</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="features" class="footer-link">Cornell Notes Generator</a></li>
                  <li><a href="#" data-tab="features" class="footer-link">3D Spaced Flashcards</a></li>
                  <li><a href="#" data-tab="features" class="footer-link">Timed Mock Exam Studio</a></li>
                  <li><a href="#" data-tab="features" class="footer-link">Slide Deck Builder</a></li>
                  <li><a href="#" data-tab="features" class="footer-link">Retention Mind Maps</a></li>
                  <li><a href="#" data-tab="features" class="footer-link">Audio Lecture Podcasts</a></li>
                  <li><a href="#" data-tab="pricing" class="footer-link">Free & Pro Plans</a></li>
                </ul>
              </div>

              <!-- Column 3: Resources -->
              <div class="footer-col">
                <div class="footer-heading">Resources</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="how_it_works" class="footer-link">How It Works</a></li>
                  <li><a href="#" data-tab="library" class="footer-link">Study Library Directory</a></li>
                  <li><a href="#" data-tab="blog" class="footer-link">Cognitive Science Blog</a></li>
                  <li><a href="#" data-tab="how_it_works" class="footer-link">Ebbinghaus Retention Guide</a></li>
                  <li><a href="#" data-tab="pricing" class="footer-link">API & BYOK Guide</a></li>
                  <li><a href="#" data-tab="home" class="footer-link">System Status: Live</a></li>
                </ul>
              </div>

              <!-- Column 4: Company -->
              <div class="footer-col">
                <div class="footer-heading">Company</div>
                <ul class="footer-links-list">
                  <li><a href="#" data-tab="about" class="footer-link">About StudyPdfAI</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterContact">Contact Support</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterPrivacy">Privacy Policy</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterTerms">Terms of Service</a></li>
                  <li><a href="#" class="footer-link" id="btnFooterCookies">Cookie Preferences</a></li>
                </ul>
              </div>

            </div>

            <!-- Bottom Legal Bar -->
            <div class="footer-bottom-bar">
              <div class="footer-copyright">
                © 2026 StudyPdfAI. All rights reserved. Grounded in memory retention science.
              </div>
              <div class="footer-legal-links">
                <a href="#" class="footer-sublink" id="sublinkPrivacy">Privacy</a>
                <span>•</span>
                <a href="#" class="footer-sublink" id="sublinkTerms">Terms</a>
                <span>•</span>
                <a href="#" class="footer-sublink" id="sublinkSecurity">Security</a>
              </div>
            </div>

          </div>
        </footer>

      </div>
    `;

    this.bindEvents();
    this.initScrollReveal();
    if (this.activeTab === 'home') {
      this.initStatsCountUp();
      this.initHeroUploadDropzone();
    }
  }

  renderTabContent() {
    switch (this.activeTab) {
      case 'features':
        return this.renderFeaturesTab();
      case 'how_it_works':
        return this.renderHowItWorksTab();
      case 'pricing':
        return this.renderPricingTab();
      case 'library':
        return this.renderLibraryTab();
      case 'blog':
        return this.renderBlogTab();
      case 'about':
        return this.renderAboutTab();
      case 'home':
      default:
        return this.renderHomeTab();
    }
  }

  // ==========================================================================
  // TAB 1: HOME PAGE
  // ==========================================================================
  renderHomeTab() {
    return `
      <!-- 1. HERO SECTION -->
      <section class="landing-hero-section reveal-on-scroll">
        <div class="hero-mesh-background" aria-hidden="true">
          <div class="mesh-orb mesh-orb-purple"></div>
          <div class="mesh-orb mesh-orb-cyan"></div>
          <div class="mesh-orb mesh-orb-emerald"></div>
          <div class="hero-particle-grid"></div>
        </div>

        <div class="landing-container hero-inner-content">
          
          <div class="hero-badge">
            <span class="pulse-sparkle">✦</span>
            <span class="hero-badge-text font-mono">100% FREE TO START · BYOK POWERED · ZERO HALLUCINATION</span>
          </div>

          <h1 class="hero-headline font-display">
            Turn Any PDF Into Notes, Flashcards & Exams — <br>
            <span class="hero-gradient-text">Instantly.</span>
          </h1>

          <p class="hero-subtext">
            Upload once. Get Cornell notes, 3D flashcards, mock exams, slide decks, mind maps, and audio lectures — powered by AI. Free to start.
          </p>

          <!-- HERO UPLOAD ZONE -->
          <div class="hero-upload-container">
            <div class="hero-upload-card" id="heroDropZone">
              
              <!-- Tab Switcher: File Upload vs Paste Text -->
              <div class="hero-dropzone-header">
                <button type="button" class="drop-tab-btn ${!this.isPasteMode ? 'active' : ''}" id="btnDropTabFile">
                  📄 Upload Document
                </button>
                <button type="button" class="drop-tab-btn ${this.isPasteMode ? 'active' : ''}" id="btnDropTabPaste">
                  ✏️ Paste Text or Topic
                </button>
              </div>

              <!-- File Upload Drop Box -->
              <div id="dropBoxFileArea" style="display: ${!this.isPasteMode ? 'block' : 'none'};">
                <input type="file" id="heroFileInput" accept=".pdf,.docx,.doc,.pptx,.txt,image/*" style="display: none;">
                <div class="dropzone-drag-target" id="heroDragTrigger">
                  <div class="drop-icon-aura">
                    <span style="font-size: 32px;">📥</span>
                  </div>
                  <h3 class="font-display drop-headline">Drag & Drop your document here</h3>
                  <p class="drop-subline">or <span class="drop-browse-link">browse from your computer</span></p>
                  
                  <div class="drop-format-tags">
                    <span class="format-tag">PDF</span>
                    <span class="format-tag">DOCX</span>
                    <span class="format-tag">PPTX</span>
                    <span class="format-tag">Images</span>
                    <span class="format-tag">TXT</span>
                    <span class="format-tag-limit">Up to 100MB</span>
                  </div>
                </div>

                <!-- Live Upload Progress (Hidden by default) -->
                <div class="upload-progress-box" id="uploadProgressBox" style="display: none;">
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 6px;">
                    <span id="uploadFileNameLabel" class="font-mono font-bold" style="color: var(--accent-cyan);">Document.pdf</span>
                    <span id="uploadPercentLabel" class="font-mono font-bold">45%</span>
                  </div>
                  <div class="linear-progress-track">
                    <div class="linear-progress-fill" id="uploadProgressBar" style="width: 45%;"></div>
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted); margin-top: 6px;" id="uploadStatusText">Extracting concepts and verifying structure...</div>
                </div>
              </div>

              <!-- Paste Text Fallback Area -->
              <div id="dropBoxPasteArea" style="display: ${this.isPasteMode ? 'block' : 'none'}; padding: 16px 0;">
                <textarea class="hero-paste-textarea" id="heroPasteInput" placeholder="Paste textbook chapter text, lecture transcription, or study notes here..." rows="4"></textarea>
                <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                  <button type="button" class="btn btn-primary" id="btnGenerateFromPaste" style="font-size: 12.5px; padding: 8px 18px;">
                    ⚡ Generate Study Material →
                  </button>
                </div>
              </div>

            </div>

            <!-- Output-Type Pills Selection -->
            <div class="hero-output-pills-row">
              <span class="pills-label font-label">TARGET STUDIO:</span>
              <div class="pills-grid">
                <button type="button" class="output-pill ${this.selectedFormatPill === 'notes' ? 'active' : ''}" data-format="notes">📝 Cornell Notes</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'flashcards' ? 'active' : ''}" data-format="flashcards">🎴 3D Flashcards</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'exam' ? 'active' : ''}" data-format="exam">⏱️ Mock Exam</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'presentation' ? 'active' : ''}" data-format="presentation">📊 Slide Deck</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'mindmap' ? 'active' : ''}" data-format="mindmap">🧠 Mind Map</button>
                <button type="button" class="output-pill ${this.selectedFormatPill === 'audio_lesson' ? 'active' : ''}" data-format="audio_lesson">🎙️ Audio Lecture</button>
              </div>
            </div>

          </div>

          <!-- Trust Line -->
          <div class="hero-trust-strip font-mono">
            <span>🛡️ 100% Free to Start</span>
            <span class="trust-dot">•</span>
            <span>💳 No Credit Card Required</span>
            <span class="trust-dot">•</span>
            <span>⚡ 6 Output Formats</span>
            <span class="trust-dot">•</span>
            <span>📚 Works With Any Subject</span>
          </div>

        </div>
      </section>

      <!-- 2. HOW IT WORKS STRIP (3 VISUAL STEPS) -->
      <section class="how-it-works-strip reveal-on-scroll">
        <div class="landing-container">
          <div class="steps-flow-grid">
            
            <div class="step-card">
              <div class="step-badge-num">1</div>
              <div class="step-icon-wrap">📤</div>
              <div class="step-title">Upload your document</div>
              <div class="step-desc">Drag & drop any textbook, research paper, lecture slide, or paste raw notes.</div>
            </div>

            <div class="step-connector-line"></div>

            <div class="step-card">
              <div class="step-badge-num">2</div>
              <div class="step-icon-wrap">🎛️</div>
              <div class="step-title">Choose your output format</div>
              <div class="step-desc">Select Cornell notes, active recall flashcards, mock exams, slide decks, or podcasts.</div>
            </div>

            <div class="step-connector-line"></div>

            <div class="step-card">
              <div class="step-badge-num">3</div>
              <div class="step-icon-wrap">🚀</div>
              <div class="step-title">Get instant AI study material</div>
              <div class="step-desc">Zero-hallucination verified study aids ready to review, export to PDF, or recite.</div>
            </div>

          </div>
        </div>
      </section>

      <!-- 3. FEATURED OUTPUT FORMATS SECTION (6 WAYS TO STUDY SMARTER) -->
      <section class="landing-section section-studios reveal-on-scroll" id="sectionStudios">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">SIX WAYS TO STUDY SMARTER</div>
            <h2 class="section-title font-display">One document, endless ways to learn it.</h2>
            <p class="section-subtitle">
              Transform passive reading into high-retention mastery using grounded cognitive study structures.
            </p>
          </div>

          <div class="studios-showcase-grid">
            
            <!-- Card 1: Cornell Notes -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(124, 58, 237, 0.15); color: var(--accent-purple);">📝</div>
                <span class="badge badge-purple">Structured Matrix</span>
              </div>
              <h3 class="font-display studio-card-title">Cornell Notes</h3>
              <p class="studio-card-desc">
                Clean 3-zone cue column, chronological main study notes, and executive synthesis summary for active review.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Cornell Matrix Preview</span>
                </div>
                <div class="mock-cornell-body">
                  <div class="mock-cues">📌 Key Cues & Concepts</div>
                  <div class="mock-notes">📝 Chronological Source Notes with Grounded Evidence</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="notes">Try Cornell Notes Free →</button>
            </div>

            <!-- Card 2: 3D Flashcards -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(2, 132, 199, 0.15); color: var(--accent-cyan);">🎴</div>
                <span class="badge badge-cyan">Spaced Repetition</span>
              </div>
              <h3 class="font-display studio-card-title">3D Active Recall Flashcards</h3>
              <p class="studio-card-desc">
                Interactive 3D flip cards with Ebbinghaus spaced repetition intervals (Known, Fading, Forgotten) to lock facts in long-term memory.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Active Recall Card</span>
                </div>
                <div class="mock-card-body">
                  <div style="font-size: 11px; font-weight: 700; color: var(--accent-purple); margin-bottom: 4px;">PROMPT (CLICK TO FLIP)</div>
                  <div style="font-size: 12px; color: var(--text-white);">What is the rate-limiting enzyme of glycolysis?</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="flashcards">Try 3D Flashcards Free →</button>
            </div>

            <!-- Card 3: Mock Exam Generator -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(232, 93, 93, 0.15); color: #E85D5D;">⏱️</div>
                <span class="badge badge-rose">Instant Grading</span>
              </div>
              <h3 class="font-display studio-card-title">Timed Mock Exam Generator</h3>
              <p class="studio-card-desc">
                Auto-generates calibrated multiple-choice and short-answer questions with instant automated grading and source page citations.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Mock Exam Diagnostic</span>
                </div>
                <div class="mock-exam-body">
                  <div class="mock-mcq-option correct">✓ Option A: Phosphofructokinase-1 (PFK-1)</div>
                  <div class="mock-mcq-option">Option B: Hexokinase (Incorrect)</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="exam">Try Mock Exam Free →</button>
            </div>

            <!-- Card 4: Slide Deck Export -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(232, 163, 61, 0.15); color: #E8A33D;">📊</div>
                <span class="badge badge-amber">Presentation</span>
              </div>
              <h3 class="font-display studio-card-title">Slide Deck Builder</h3>
              <p class="studio-card-desc">
                Auto-builds presentation slides with structured bullet points and speaker notes directly from your syllabus documents.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Slide Deck View</span>
                </div>
                <div class="mock-slide-body">
                  <div style="font-weight: 700; color: var(--accent-cyan); font-size: 11.5px; margin-bottom: 2px;">Slide 1: Core Principles</div>
                  <div style="font-size: 10.5px; color: var(--text-muted);">• Key Axiom 1 & Empirical Derivations</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="presentation">Try Slide Decks Free →</button>
            </div>

            <!-- Card 5: Mind Map Visualizer -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(74, 222, 128, 0.15); color: #4ADE80;">🧠</div>
                <span class="badge badge-emerald">Interactive Nodes</span>
              </div>
              <h3 class="font-display studio-card-title">Retention Mind Map</h3>
              <p class="studio-card-desc">
                Interactive node-based concept graph color-graded by memory status (Strong, Fading, Weak) for visual retention.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Hierarchical Mind Graph</span>
                </div>
                <div class="mock-mindmap-body">
                  <div class="mock-node node-center">Topic Central</div>
                  <div class="mock-node node-sub">Subconcept A</div>
                  <div class="mock-node node-sub">Subconcept B</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="mindmap">Try Mind Maps Free →</button>
            </div>

            <!-- Card 6: Audio Lecture Podcast -->
            <div class="studio-feature-card">
              <div class="studio-card-top">
                <div class="studio-icon-box" style="background: rgba(168, 85, 247, 0.15); color: #A855F7;">🎙️</div>
                <span class="badge badge-violet">Podcast Audio</span>
              </div>
              <h3 class="font-display studio-card-title">Audio Lecture Podcast</h3>
              <p class="studio-card-desc">
                AI-narrated audio lecture summary with natural pauses and conversational explanations so you can study while commuting.
              </p>
              <div class="studio-mockup-preview">
                <div class="mockup-header-bar">
                  <span class="mock-dot red"></span><span class="mock-dot yellow"></span><span class="mock-dot green"></span>
                  <span class="mock-title">Audio Recitation</span>
                </div>
                <div class="mock-audio-body">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <span>▶️</span>
                    <div style="flex: 1; height: 4px; background: var(--accent-purple); border-radius: 2px;"></div>
                    <span style="font-size: 10px; font-family: var(--font-mono);">12:45</span>
                  </div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-try-format" data-target-format="audio_lesson">Try Audio Lectures Free →</button>
            </div>

          </div>

        </div>
      </section>

      <!-- 4. SOCIAL PROOF / STATS COUNT-UP SECTION -->
      <section class="landing-stats-strip reveal-on-scroll" id="landingStatsSection">
        <div class="landing-container">
          <div class="stats-grid">
            
            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="50000" data-suffix="+">0</span>
              </div>
              <div class="stat-title">Documents Processed</div>
              <div class="stat-desc">Textbooks, Slides & Notes</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="6" data-suffix=" Formats">0</span>
              </div>
              <div class="stat-title">Dedicated Output Formats</div>
              <div class="stat-desc">Zero Hallucinations</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="120" data-suffix="+">0</span>
              </div>
              <div class="stat-title">Global Countries</div>
              <div class="stat-desc">Students & Aspirants Worldwide</div>
            </div>

            <div class="stat-card">
              <div class="stat-number-wrap font-display">
                <span class="stat-count" data-target="100" data-suffix="%">0%</span>
              </div>
              <div class="stat-title">Free to Start</div>
              <div class="stat-desc">Google AI Studio BYOK Key</div>
            </div>

          </div>
        </div>
      </section>

      <!-- 5. TESTIMONIALS SECTION -->
      <section class="landing-section section-testimonials reveal-on-scroll">
        <div class="landing-container">
          
          <div class="section-header-wrap">
            <div class="font-label section-tag">PROVEN IMPACT</div>
            <h2 class="section-title font-display">Loved By Students Worldwide</h2>
            <p class="section-subtitle">See how self-learners, competitive exam takers, and university students save hours weekly.</p>
          </div>

          <div class="testimonials-grid">
            
            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “StudyPdfAI turned a 600-page biology book into 3D flashcards and mock exams. Boosted my mock score by 28% in 3 weeks.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">AS</div>
                <div>
                  <div class="test-name">Aarav Sharma</div>
                  <div class="test-role">NEET Medical Aspirant (India)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “The Cornell notes and node-based mind maps help me master distributed systems papers in minutes without hallucination.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">ER</div>
                <div>
                  <div class="test-name">Elena Rostova</div>
                  <div class="test-role">CS Undergrad (ETH Zurich)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “Converting 50-page legal briefs into audio lectures lets me study while commuting. Absolute game changer.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">MC</div>
                <div>
                  <div class="test-name">Marcus Chen</div>
                  <div class="test-role">Bar Exam Candidate (US)</div>
                </div>
              </div>
            </div>

            <div class="testimonial-card">
              <div class="test-rating">★★★★★</div>
              <p class="test-quote">
                “The timed mock exam generator creates calibrated clinical vignettes with exact page citations from First Aid.”
              </p>
              <div class="test-user-row">
                <div class="test-avatar">PN</div>
                <div>
                  <div class="test-name">Dr. Priya Nair</div>
                  <div class="test-role">USMLE Resident (UK)</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      <!-- 6. NEWSLETTER SUBSCRIPTION SECTION -->
      <section class="landing-section section-newsletter reveal-on-scroll">
        <div class="landing-container">
          <div class="newsletter-card-box">
            
            <div class="newsletter-content">
              <div class="font-label" style="color: var(--accent-cyan); margin-bottom: 6px;">EVIDENCE-BASED LEARNING</div>
              <h2 class="font-display" style="font-size: 26px; font-weight: 800; color: var(--text-white); margin-bottom: 8px;">
                Never Miss a Study Hack
              </h2>
              <p style="font-size: 13.5px; color: var(--text-muted); max-width: 480px; line-height: 1.6;">
                Weekly evidence-based tips on studying smarter, active recall hacks, and memory retention science.
              </p>
            </div>

            <form class="newsletter-form" id="newsletterForm">
              <input type="email" class="input newsletter-input" id="newsletterEmailInput" placeholder="Enter your student email..." required>
              <button type="submit" class="btn btn-primary newsletter-submit-btn" id="btnSubscribeNewsletter">
                Subscribe Free →
              </button>
            </form>

          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 2: FEATURES PAGE
  // ==========================================================================
  renderFeaturesTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          <div class="section-header-wrap">
            <div class="font-label section-tag">PLATFORM FEATURES</div>
            <h1 class="section-title font-display">Six AI Studios Built for Long-Term Memory</h1>
            <p class="section-subtitle">Every tool is built specifically around the Ebbinghaus Forgetting Curve and Spaced Repetition.</p>
          </div>

          <div class="features-deep-grid">
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 1</div>
              <h3 class="font-display feat-title">📝 Cornell Matrix System</h3>
              <p class="feat-desc">Auto-partitions raw source texts into recall cue prompts, core notes, and executive synthesis summaries.</p>
            </div>
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 2</div>
              <h3 class="font-display feat-title">🎴 3D Active Recall Cards</h3>
              <p class="feat-desc">Front-side concept prompts and verified back-side definitions with automated spaced repetition scheduling.</p>
            </div>
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 3</div>
              <h3 class="font-display feat-title">⏱️ Calibrated Mock Exams</h3>
              <p class="feat-desc">Multiple-choice and structured questions with automated score diagnostics and source page verification.</p>
            </div>
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 4</div>
              <h3 class="font-display feat-title">📊 Structured Slide Decks</h3>
              <p class="feat-desc">Presenter slides with bulleted takeaways and comprehensive speaker notes for teaching and reviewing.</p>
            </div>
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 5</div>
              <h3 class="font-display feat-title">🧠 Retention Mind Maps</h3>
              <p class="feat-desc">Interactive node trees with visual status grading: Green (Mastered), Amber (Fading), Red (Weak).</p>
            </div>
            <div class="feature-deep-item">
              <div class="feat-badge">STUDIO 6</div>
              <h3 class="font-display feat-title">🎙️ Grounded Audio Lessons</h3>
              <p class="feat-desc">Spoken conversational recitation scripts with pause markers to listen and study on the go.</p>
            </div>
          </div>

          <div style="text-align: center; margin-top: 40px;">
            <button class="btn btn-primary btn-gradient-cta" id="btnFeatureStartNow" style="padding: 12px 30px; font-size: 14px;">
              ⚡ Launch All 6 Studios Free →
            </button>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 3: HOW IT WORKS PAGE
  // ==========================================================================
  renderHowItWorksTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          <div class="section-header-wrap">
            <div class="font-label section-tag">HOW IT WORKS</div>
            <h1 class="section-title font-display">The Cognitive Science of StudyPdfAI</h1>
            <p class="section-subtitle">How our closed-loop telemetry engine prevents the 80% memory decay that happens within 48 hours.</p>
          </div>

          <div class="how-flow-steps">
            <div class="how-step-row">
              <div class="how-step-num font-mono">01</div>
              <div>
                <h3 class="font-display how-step-heading">Strict Grounded RAG Extraction</h3>
                <p class="how-step-text">When you upload a textbook or PDF, our OCR engine indexes every page with vector embeddings to guarantee 0% AI hallucination.</p>
              </div>
            </div>
            <div class="how-step-row">
              <div class="how-step-num font-mono">02</div>
              <div>
                <h3 class="font-display how-step-heading">Multi-Format Synthesis</h3>
                <p class="how-step-text">Google Gemini 2.0 transforms key concepts into structured Cornell notes, 3D flashcards, and mock exam questions in under 5 seconds.</p>
              </div>
            </div>
            <div class="how-step-row">
              <div class="how-step-num font-mono">03</div>
              <div>
                <h3 class="font-display how-step-heading">Ebbinghaus Spaced Intervals</h3>
                <p class="how-step-text">Your daily practice queue automatically surfaces weak and fading concepts right before memory decay drops below 80%.</p>
              </div>
            </div>
          </div>

          <div style="text-align: center; margin-top: 40px;">
            <button class="btn btn-primary btn-gradient-cta" id="btnHowItWorksUpload" style="padding: 12px 30px; font-size: 14px;">
              + Feed Document & Start Retaining →
            </button>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 4: PRICING PAGE
  // ==========================================================================
  renderPricingTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          <div class="section-header-wrap">
            <div class="font-label section-tag">TRANSPARENT PRICING</div>
            <h1 class="section-title font-display">100% Free Lifetime Platform</h1>
            <p class="section-subtitle">No subscriptions, no hidden paywalls. Powered by Google AI Studio Bring-Your-Own-Key (BYOK).</p>
          </div>

          <div class="pricing-cards-grid">
            
            <div class="pricing-card active-free-tier">
              <div class="badge badge-cyan" style="margin-bottom: 12px;">ACTIVE DEFAULT</div>
              <h3 class="font-display" style="font-size: 22px; font-weight: 800; color: var(--text-white);">Scholar Free Plan</h3>
              <div class="pricing-price font-display">$0 <span style="font-size: 13px; font-family: var(--font-sans); color: var(--text-muted);">/ lifetime</span></div>
              <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 20px;">Full access to all 6 AI Study Studios with your free Google AI Studio key.</p>
              
              <ul class="pricing-feature-list">
                <li>✓ Unlimited PDF & Document Ingestion</li>
                <li>✓ All 6 Study Studios (Cornell, Cards, Exams, Slides, Mindmaps, Audio)</li>
                <li>✓ Ebbinghaus Spaced Repetition Queue</li>
                <li>✓ Diagnostic Mistake Notebook & AI Drills</li>
                <li>✓ Multi-Language Study Translation (15+ Languages)</li>
                <li>✓ Pomodoro Focus Engine with Web Audio Soundscapes</li>
              </ul>

              <button type="button" class="btn btn-primary btn-gradient-cta" id="btnPricingStartFree" style="width: 100%; margin-top: 20px;">
                Start Free Study OS →
              </button>
            </div>

          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 5: STUDY LIBRARY PAGE
  // ==========================================================================
  renderLibraryTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          <div class="section-header-wrap">
            <div class="font-label section-tag">COMMUNITY & SUBJECT DIRECTORY</div>
            <h1 class="section-title font-display">Study Library Repository</h1>
            <p class="section-subtitle">Curated academic outlines and sample syllabi indexed across major competitive fields.</p>
          </div>

          <div class="library-subject-tags-row">
            <button class="lib-tag active">All Subjects</button>
            <button class="lib-tag">Medicine (NEET / USMLE)</button>
            <button class="lib-tag">Computer Science & AI</button>
            <button class="lib-tag">Engineering & Physics</button>
            <button class="lib-tag">Law & Jurisprudence</button>
            <button class="lib-tag">Economics & Finance</button>
          </div>

          <div class="library-cards-grid">
            <div class="lib-doc-card">
              <div class="badge badge-purple">Medicine</div>
              <h4 class="lib-doc-title">Cellular Biochemistry & Glycolysis Pathways</h4>
              <p class="lib-doc-desc">Structured Cornell notes, 24 recall cards, and 10 calibrated diagnostic MCQs.</p>
              <button class="btn btn-ghost btn-lib-view" data-doc-title="Biochemistry">Study Material →</button>
            </div>

            <div class="lib-doc-card">
              <div class="badge badge-cyan">Computer Science</div>
              <h4 class="lib-doc-title">Distributed Systems & Raft Consensus</h4>
              <p class="lib-doc-desc">Hierarchical mind maps, slide decks, and audio podcast lecture.</p>
              <button class="btn btn-ghost btn-lib-view" data-doc-title="Distributed Systems">Study Material →</button>
            </div>

            <div class="lib-doc-card">
              <div class="badge badge-amber">Engineering</div>
              <h4 class="lib-doc-title">Classical Mechanics & Rotational Dynamics</h4>
              <p class="lib-doc-desc">Formula cue sheets, 18 3D flashcards, and exam test sets.</p>
              <button class="btn btn-ghost btn-lib-view" data-doc-title="Mechanics">Study Material →</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 6: BLOG PAGE
  // ==========================================================================
  renderBlogTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container">
          <div class="section-header-wrap">
            <div class="font-label section-tag">EVIDENCE-BASED LEARNING</div>
            <h1 class="section-title font-display">Cognitive Science & Study Hacks</h1>
            <p class="section-subtitle">Articles on active recall, spaced repetition algorithms, and studying with AI.</p>
          </div>

          <div class="blog-cards-grid">
            <article class="blog-card">
              <div class="blog-date font-mono">AUGUST 2026 • 5 MIN READ</div>
              <h3 class="font-display blog-title">Why Active Recall Beats Re-reading by 300%</h3>
              <p class="blog-snippet">Examining Karpicke & Roediger's retrieval practice studies and how testing forces neural memory consolidation.</p>
            </article>

            <article class="blog-card">
              <div class="blog-date font-mono">AUGUST 2026 • 7 MIN READ</div>
              <h3 class="font-display blog-title">The Math Behind the Ebbinghaus Retention Curve</h3>
              <p class="blog-snippet">How spacing review intervals exponentially flattens the forgetting curve to guarantee 90%+ long-term recall.</p>
            </article>

            <article class="blog-card">
              <div class="blog-date font-mono">AUGUST 2026 • 4 MIN READ</div>
              <h3 class="font-display blog-title">How to Turn 1,000-Page Medical Textbooks into 3D Flashcards</h3>
              <p class="blog-snippet">Step-by-step workflow for USMLE and NEET aspirants using automated OCR and grounded prompt extraction.</p>
            </article>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // TAB 7: ABOUT PAGE
  // ==========================================================================
  renderAboutTab() {
    return `
      <section class="landing-section reveal-on-scroll">
        <div class="landing-container" style="max-width: 800px;">
          <div class="section-header-wrap">
            <div class="font-label section-tag">ABOUT STUDYPDFAI</div>
            <h1 class="section-title font-display">Study once. Remember forever.</h1>
            <p class="section-subtitle">We believe no student should waste hundreds of hours passively re-reading highlighting markers.</p>
          </div>

          <div class="about-content-body">
            <p>
              StudyPdfAI was built on a single observation: students spend 80% of their study time creating notes and only 20% actually retrieving information from memory. Cognitive science shows that retention only occurs during retrieval, not ingestion.
            </p>
            <p>
              Our mission is to invert that ratio. By instantly generating verified, zero-hallucination Cornell notes, 3D flashcards, mock exams, and mind maps directly from source textbooks, StudyPdfAI lets students focus 100% of their energy on active recall.
            </p>
            <div style="background: var(--bg-surface); border: 1px solid var(--border-glass); border-radius: var(--radius-md); padding: 24px; margin-top: 24px;">
              <h4 class="font-display" style="color: var(--text-white); font-size: 16px; margin-bottom: 6px;">100% Free & Open Vision</h4>
              <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6; margin: 0;">
                By utilizing Google AI Studio's free API tiers (BYOK), StudyPdfAI remains accessible to students, medical residents, and self-learners globally without artificial paywalls.
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // EVENT BINDINGS & LOGIC
  // ==========================================================================
  bindEvents() {
    const triggerAuth = (mode) => {
      if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
        window.pdfForgeApp.authModal.open(mode);
      } else {
        store.emit('modal:auth', mode);
      }
    };

    const triggerUpload = () => {
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
        if (window.pdfForgeApp && window.pdfForgeApp.uploadModal) {
          window.pdfForgeApp.uploadModal.open();
        }
      } else {
        triggerAuth('register');
      }
    };

    // Nav Links (Tab Switching)
    this.container.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = btn.dataset.tab;
        this.activeTab = tab;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Brand Logo -> Go Home
    this.container.querySelector('#brandLogoLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.activeTab = 'home';
      this.render();
    });

    // Theme Toggle Handler
    const themeBtn = this.container.querySelector('#btnThemeToggle');
    themeBtn?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('studypdf_theme', nextTheme);

      const icon = this.container.querySelector('#themeToggleIcon');
      if (icon) icon.textContent = nextTheme === 'light' ? '🌙' : '☀️';
    });

    // Nav Actions
    this.container.querySelector('#btnLandingLogin')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAuth('login');
    });

    this.container.querySelector('#btnNavUpload')?.addEventListener('click', (e) => {
      e.preventDefault();
      triggerUpload();
    });

    this.container.querySelector('#btnNavMyLibrary')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
      } else {
        triggerAuth('login');
      }
    });

    // Output Pills Selection
    this.container.querySelectorAll('.output-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.selectedFormatPill = pill.dataset.format;
        this.container.querySelectorAll('.output-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        store.state.activeGenerationType = this.selectedFormatPill;
      });
    });

    // Try Format Buttons in Showcase
    this.container.querySelectorAll('.btn-try-format').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const format = btn.dataset.targetFormat;
        this.selectedFormatPill = format;
        store.state.activeGenerationType = format;
        triggerUpload();
      });
    });

    // Dropzone Tabs: File vs Paste Text
    this.container.querySelector('#btnDropTabFile')?.addEventListener('click', () => {
      this.isPasteMode = false;
      const fileArea = this.container.querySelector('#dropBoxFileArea');
      const pasteArea = this.container.querySelector('#dropBoxPasteArea');
      if (fileArea) fileArea.style.display = 'block';
      if (pasteArea) pasteArea.style.display = 'none';
      this.container.querySelector('#btnDropTabFile')?.classList.add('active');
      this.container.querySelector('#btnDropTabPaste')?.classList.remove('active');
    });

    this.container.querySelector('#btnDropTabPaste')?.addEventListener('click', () => {
      this.isPasteMode = true;
      const fileArea = this.container.querySelector('#dropBoxFileArea');
      const pasteArea = this.container.querySelector('#dropBoxPasteArea');
      if (fileArea) fileArea.style.display = 'none';
      if (pasteArea) pasteArea.style.display = 'block';
      this.container.querySelector('#btnDropTabFile')?.classList.remove('active');
      this.container.querySelector('#btnDropTabPaste')?.classList.add('active');
    });

    // Generate from Pasted Text
    this.container.querySelector('#btnGenerateFromPaste')?.addEventListener('click', () => {
      const text = this.container.querySelector('#heroPasteInput')?.value.trim();
      if (!text) {
        alert('Please paste some text or study notes first!');
        return;
      }
      triggerUpload();
    });

    // Newsletter Form
    this.container.querySelector('#newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = this.container.querySelector('#newsletterEmailInput')?.value.trim();
      if (email) {
        alert(`🎉 Subscribed! Weekly cognitive study hacks will be sent to: ${email}`);
        this.container.querySelector('#newsletterEmailInput').value = '';
      }
    });

    // Action buttons across subpages
    this.container.querySelector('#btnFeatureStartNow')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnHowItWorksUpload')?.addEventListener('click', triggerUpload);
    this.container.querySelector('#btnPricingStartFree')?.addEventListener('click', triggerUpload);
    this.container.querySelectorAll('.btn-lib-view').forEach(btn => {
      btn.addEventListener('click', triggerUpload);
    });

    // Footer contact/privacy modal triggers
    this.container.querySelector('#btnFooterContact')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Support contact: support@pdfforge.ai — 24/7 Scholar Assistance.');
    });
    this.container.querySelector('#btnFooterPrivacy')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('StudyPdfAI Privacy: Your uploaded documents are 100% private, never sold, and never used to train global AI models.');
    });
    this.container.querySelector('#btnFooterTerms')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Terms of Service: Free educational use for students and researchers.');
    });
    this.container.querySelector('#btnFooterCookies')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Cookie Policy: We use strictly functional cookies for authentication security.');
    });
  }

  initHeroUploadDropzone() {
    const trigger = this.container.querySelector('#heroDragTrigger');
    const fileInput = this.container.querySelector('#heroFileInput');
    const progressBox = this.container.querySelector('#uploadProgressBox');
    const fileNameLabel = this.container.querySelector('#uploadFileNameLabel');
    const progressBar = this.container.querySelector('#uploadProgressBar');
    const percentLabel = this.container.querySelector('#uploadPercentLabel');

    if (!trigger || !fileInput) return;

    trigger.addEventListener('click', () => fileInput.click());

    // Drag and Drop Visual Feedback
    trigger.addEventListener('dragover', (e) => {
      e.preventDefault();
      trigger.classList.add('drag-active');
    });

    trigger.addEventListener('dragleave', () => {
      trigger.classList.remove('drag-active');
    });

    trigger.addEventListener('drop', (e) => {
      e.preventDefault();
      trigger.classList.remove('drag-active');
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        this.simulateHeroUpload(files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        this.simulateHeroUpload(e.target.files[0]);
      }
    });
  }

  simulateHeroUpload(file) {
    const progressBox = this.container.querySelector('#uploadProgressBox');
    const dragTarget = this.container.querySelector('#heroDragTrigger');
    const fileNameLabel = this.container.querySelector('#uploadFileNameLabel');
    const progressBar = this.container.querySelector('#uploadProgressBar');
    const percentLabel = this.container.querySelector('#uploadPercentLabel');

    if (!progressBox) return;

    if (dragTarget) dragTarget.style.display = 'none';
    progressBox.style.display = 'block';
    if (fileNameLabel) fileNameLabel.textContent = file.name;

    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      if (progressBar) progressBar.style.width = `${p}%`;
      if (percentLabel) percentLabel.textContent = `${p}%`;

      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (store.getState().isAuthenticated) {
            store.setView('dashboard');
            if (window.pdfForgeApp && window.pdfForgeApp.uploadModal) {
              window.pdfForgeApp.uploadModal.open();
            }
          } else {
            if (window.pdfForgeApp && window.pdfForgeApp.authModal) {
              window.pdfForgeApp.authModal.open('register');
            } else {
              store.emit('modal:auth', 'register');
            }
          }
        }, 500);
      }
    }, 120);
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
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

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
    }, { threshold: 0.15 });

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

      const duration = 2000;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = Math.floor(easeOut * target);

        el.textContent = `${currentVal.toLocaleString()}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = `${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(updateCount);
    });
  }
}
