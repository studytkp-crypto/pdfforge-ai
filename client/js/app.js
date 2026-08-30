/**
 * StudyPdfAI — Master Application Bootstrap & Router
 * Positioning: "Study once. Remember forever. My Study OS."
 * Features: 100% Free Platform, Google AI Studio API Key Onboarding & Admin Registry Panel
 */

import { Icons } from './core/icons.js';
import { store } from './core/state.js';
import { APIClient } from './core/api.js';
import { LandingView } from './views/landingView.js';
import { DashboardView } from './views/dashboardView.js';
import { StudyDeskView } from './views/studyDeskView.js';
import { DocumentViewer } from './views/documentViewer.js';
import { AdminView } from './views/adminView.js';
import { AuthModal } from './views/authView.js';
import { UploadModal } from './views/uploadModal.js';
import { BillingModal } from './modules/billingModal.js';
import { CheckoutModal } from './modules/checkoutModal.js';
import { ExportModal } from './modules/export.js';
import { CommandPalette } from './modules/commandPalette.js';
import { QueueVisualizer } from './modules/queueVisualizer.js';
import { PdfConverterModal } from './modules/pdfConverterModal.js';
import { FocusTimer } from './modules/focusTimer.js';
import { MistakeNotebookModal } from './modules/mistakeNotebook.js';

class PDFForgeApp {
  constructor() {
    window.pdfForgeApp = this;

    this.appRoot = document.getElementById('appRoot');
    this.authModal = new AuthModal();
    this.uploadModal = new UploadModal();
    this.billingModal = new BillingModal();
    this.checkoutModal = new CheckoutModal();
    this.exportModal = new ExportModal();
    this.commandPalette = new CommandPalette();
    this.queueVisualizer = new QueueVisualizer();
    this.pdfConverterModal = new PdfConverterModal();
    this.focusTimer = new FocusTimer();
    this.mistakeNotebook = new MistakeNotebookModal();
    this.onboardingModalEl = null;

    // Listen to global modal triggers
    store.on('modal:auth', (mode) => this.authModal.open(mode || 'login'));
    store.on('modal:upload', () => this.uploadModal.open());
    store.on('modal:checkout', (plan) => this.checkoutModal.open(plan || 'pro'));
    store.on('modal:converter', () => this.pdfConverterModal.open());
    store.on('modal:mistakes', () => this.mistakeNotebook.open());

    this.bindGlobalShortcuts();
    this.init();
  }

  bindGlobalShortcuts() {
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.commandPalette.open();
      }
    });
  }

  async init() {
    document.documentElement.setAttribute('data-theme', store.getState().theme);

    if (store.getState().token) {
      try {
        const res = await APIClient.getProfile();
        store.setAuth(res.user, store.getState().token);
        store.setView('dashboard');
        this.checkApiKeyOnboarding(res.user);
      } catch (e) {
        store.logout();
      }
    }

    // Strict IP-Based Auto-Authentication Check (Auto-logs in Master Admin for your IP only)
    if (!store.getState().isAuthenticated) {
      try {
        const ipRes = await APIClient.checkIpAutoLogin();
        if (ipRes && ipRes.autoLoggedIn && ipRes.user) {
          store.setAuth(ipRes.user, ipRes.token);
          store.setView('dashboard');
          this.checkApiKeyOnboarding(ipRes.user);
          console.log(`⚡ [IP Security] Authorized Admin IP (${ipRes.clientIp}) verified. Auto-logged in as Master Administrator.`);
        } else {
          store.setView('landing');
        }
      } catch (e) {
        store.setView('landing');
      }
    }

    store.on('view:changed', (view) => this.renderView(view));
    store.on('document:selected', () => this.renderView(store.getState().activeView));
    store.on('auth:success', (user) => {
      this.checkApiKeyOnboarding(user);
    });

    this.renderView(store.getState().activeView);
  }

  checkApiKeyOnboarding(user) {
    const savedKey = localStorage.getItem('pdfforge_gemini_key');
    if (!savedKey && user && !user.geminiKeySet) {
      setTimeout(() => this.openGoogleAiStudioOnboarding(), 600);
    }
  }

  openGoogleAiStudioOnboarding() {
    if (this.onboardingModalEl) this.onboardingModalEl.remove();

    this.onboardingModalEl = document.createElement('div');
    this.onboardingModalEl.className = 'modal-backdrop';
    this.onboardingModalEl.innerHTML = `
      <div class="modal-dialog" style="width: 540px; border-top: 4px solid var(--accent-ember);">
        <div class="modal-header">
          <div>
            <span class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">100% FREE LIFETIME PLATFORM</span>
            <h2 class="modal-title font-display" style="font-size: 20px;">Connect Google AI Studio API Key</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseOnboardModal">${Icons.close}</button>
        </div>

        <div class="modal-body" style="padding: 24px;">
          <p style="font-size: 13px; color: var(--ink-muted); line-height: 1.6; margin-bottom: 20px;">
            StudyPdfAI is <strong>100% Free Forever</strong>. To power your zero-hallucination Cornell Notes, 3D Flashcards, and NotebookLM Audio deep dives, connect your free Google AI Studio key:
          </p>

          <!-- Step 1: Link -->
          <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-sm); padding: 14px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 12px; font-weight: 700; color: var(--ink-primary);">1. Get Free API Key (30 Seconds)</div>
              <div style="font-size: 11px; color: var(--ink-muted);">Free from Google AI Studio</div>
            </div>
            <a href="https://aistudio.google.com/app/apikey" target="_blank" class="btn btn-primary" style="font-size: 11.5px; padding: 6px 12px; text-decoration: none;">
              🔑 Get API Key →
            </a>
          </div>

          <!-- Step 2: Input -->
          <div style="margin-bottom: 20px;">
            <label class="font-label" style="display: block; margin-bottom: 6px;">2. Paste Your Gemini API Key</label>
            <input type="password" class="input" id="onboardGeminiKeyInput" placeholder="AIzaSy..." style="font-family: var(--font-mono); font-size: 13px;" required>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center;">
            <button class="btn btn-ghost" id="btnSkipOnboarding" style="font-size: 12px; color: var(--ink-muted);">
              Use Demo Engine For Now
            </button>
            <button class="btn btn-primary" id="btnSaveOnboardKey" style="font-size: 13px; padding: 8px 20px;">
              ⚡ Save & Activate Free Studios
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.onboardingModalEl);

    this.onboardingModalEl.querySelector('#btnCloseOnboardModal')?.addEventListener('click', () => this.onboardingModalEl.remove());
    this.onboardingModalEl.querySelector('#btnSkipOnboarding')?.addEventListener('click', () => this.onboardingModalEl.remove());
    
    this.onboardingModalEl.querySelector('#btnSaveOnboardKey')?.addEventListener('click', async () => {
      const key = this.onboardingModalEl.querySelector('#onboardGeminiKeyInput').value.trim();
      if (!key) {
        alert('Please paste your Google AI Studio API key (starts with AIzaSy...)');
        return;
      }

      store.setGeminiApiKey(key);
      try {
        await APIClient.updateProfile({ geminiApiKey: key });
      } catch (e) {
        console.warn('Could not sync key to profile:', e.message);
      }

      alert('🎉 Google AI Studio Key Connected! All 6 AI Study Studios are now fully activated for free!');
      this.onboardingModalEl.remove();
    });
  }

  renderView(viewName) {
    const user = store.getState().user;

    if (!user || viewName === 'landing') {
      const landing = new LandingView(this.appRoot);
      landing.render();
      return;
    }

    this.renderAuthenticatedShell(viewName);
  }

  renderAuthenticatedShell(activeView) {
    const state = store.getState();
    const user = state.user;
    const isAdmin = user && user.role === 'admin';

    this.appRoot.innerHTML = `
      <div class="app-shell">
        <!-- Mobile Backdrop -->
        <div class="sidebar-mobile-backdrop" id="sidebarMobileBackdrop"></div>

        <!-- 1. Left Sidebar -->
        <aside class="app-sidebar" id="appSidebar">
          <div class="sidebar-brand-header">
            <a href="#" class="brand-logo" id="sidebarBrandLink">
              ${Icons.logo}
              <span>StudyPdf<span class="brand-gradient-text">AI</span></span>
            </a>
            <button class="btn btn-ghost btn-icon mobile-sidebar-close" id="btnMobileSidebarClose" title="Close Menu" style="display: none;">
              ${Icons.close}
            </button>
          </div>

          <div style="flex: 1; overflow-y: auto;">
            <!-- Core Navigation -->
            <div class="sidebar-nav-section">
              <div class="sidebar-heading">My Study OS</div>
              <button class="sidebar-nav-btn ${activeView === 'dashboard' ? 'active' : ''}" id="navDashBtn">
                <div class="sidebar-btn-left">📊 <span>Dashboard</span></div>
              </button>
              <button class="sidebar-nav-btn ${activeView === 'studydesk' ? 'active' : ''}" id="navDeskBtn" style="color: var(--accent-violet);">
                <div class="sidebar-btn-left">🌌 <span>Study Desk & Memory</span></div>
                <span class="badge badge-violet">New</span>
              </button>
              <button class="sidebar-nav-btn" id="navUploadBtn">
                <div class="sidebar-btn-left">⚡ <span>Upload PDF</span></div>
              </button>
              <button class="sidebar-nav-btn" id="navTutorBtn" style="color: var(--accent-violet);">
                <div class="sidebar-btn-left">🎓 <span>AI Tutor Mode</span></div>
                <span class="badge badge-violet">Free</span>
              </button>
              <button class="sidebar-nav-btn" id="navConvertPdfBtn" style="color: var(--accent-cyan);">
                <div class="sidebar-btn-left">✨ <span>Convert to PDF</span></div>
              </button>
              
              <!-- Admin Only Navigation Item -->
              ${isAdmin ? `
                <button class="sidebar-nav-btn ${activeView === 'admin' ? 'active' : ''}" id="navAdminBtn" style="color: var(--accent-amber); margin-top: 6px; border: 1px solid var(--accent-ember-border);">
                  <div class="sidebar-btn-left">🛡️ <span>Admin Registry</span></div>
                  <span class="badge badge-amber">Admin</span>
                </button>
              ` : ''}
            </div>

            <!-- 6 Study Formats -->
            <div class="sidebar-nav-section">
              <div class="sidebar-heading">6 AI Study Studios (100% Free)</div>
              <button class="sidebar-nav-btn" data-gen="notes">
                <div class="sidebar-btn-left">📝 <span>Cornell Notes</span></div>
              </button>
              <button class="sidebar-nav-btn" data-gen="flashcards">
                <div class="sidebar-btn-left">🎴 <span>3D Flashcards</span></div>
              </button>
              <button class="sidebar-nav-btn" data-gen="exam">
                <div class="sidebar-btn-left">⏱️ <span>Mock Exam</span></div>
              </button>
              <button class="sidebar-nav-btn" data-gen="presentation">
                <div class="sidebar-btn-left">📊 <span>Slide Deck</span></div>
              </button>
              <button class="sidebar-nav-btn" data-gen="mindmap">
                <div class="sidebar-btn-left">🧠 <span>Mind Map</span></div>
              </button>
              <button class="sidebar-nav-btn" data-gen="audio_lesson">
                <div class="sidebar-btn-left">🎙️ <span>Audio Classroom</span></div>
              </button>
            </div>

            <!-- Preferences (API Key & Theme Changer) -->
            <div class="sidebar-nav-section">
              <div class="sidebar-heading">Preferences</div>
              <button class="sidebar-nav-btn" id="sidebarApiKeyBtn">
                <div class="sidebar-btn-left">🔑 <span>API Key Settings</span></div>
              </button>
              <button class="sidebar-nav-btn" id="sidebarThemeToggleBtn">
                <div class="sidebar-btn-left"><span id="sidebarThemeIcon">${state.theme === 'light' ? '☀️' : '🌙'}</span> <span>${state.theme === 'light' ? 'Light Theme' : 'Dark Theme'}</span></div>
              </button>
            </div>
          </div>

          <!-- Bottom User Footprint -->
          <div class="sidebar-footer">
            <div class="credit-counter-card" style="border-left: 3px solid var(--mastery-strong);">
              <div class="credit-counter-label">
                <span style="color: var(--mastery-strong); font-weight: 700;">100% Free Platform</span>
                <span class="font-mono">Unlimited</span>
              </div>
              <div style="font-size: 11px; color: var(--ink-muted); margin-top: 4px;">Google AI Studio Powered</div>
            </div>

            <div class="sidebar-user-row">
              <div class="user-avatar">${user.name ? user.name.charAt(0).toUpperCase() : 'U'}</div>
              <div style="flex: 1; overflow: hidden;">
                <div style="font-size: var(--text-xs); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${this.escapeHtml(user.name || 'Scholar')}</div>
                <div style="font-size: 10px; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${this.escapeHtml(user.email)}</div>
              </div>
              <button class="btn btn-ghost btn-icon" id="btnLogoutBtn" title="Sign Out">
                ${Icons.close}
              </button>
            </div>
          </div>
        </aside>

        <!-- 2. Mobile Top Header Bar -->
        <header class="mobile-top-header" id="mobileTopHeader">
          <button class="btn btn-ghost btn-icon" id="btnToggleMobileSidebar" aria-label="Open Navigation">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <a href="#" class="brand-logo" id="mobileBrandHomeLink" style="font-size: 16px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF6B35" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <span>StudyPdf<span class="brand-gradient-text">AI</span></span>
          </a>
          <button class="btn btn-primary" id="btnMobileQuickFeed" style="padding: 6px 12px; font-size: 11.5px;">+ Feed</button>
        </header>

        <!-- 3. Main Content View Area -->
        <main class="app-main-viewport" id="appMainViewport"></main>
      </div>
    `;

    this.bindShellEvents();

    const viewport = document.getElementById('appMainViewport');
    if (activeView === 'dashboard') {
      const dash = new DashboardView(viewport);
      dash.render();
    } else if (activeView === 'studydesk') {
      const desk = new StudyDeskView(viewport);
      desk.render();
    } else if (activeView === 'viewer') {
      const viewer = new DocumentViewer(viewport);
      viewer.render();
    } else if (activeView === 'admin') {
      const admin = new AdminView(viewport);
      admin.render();
    }
  }

  bindShellEvents() {
    const sidebar = document.getElementById('appSidebar');
    const backdrop = document.getElementById('sidebarMobileBackdrop');
    const toggleMobileSidebar = (open) => {
      if (sidebar) sidebar.classList.toggle('mobile-open', open);
      if (backdrop) backdrop.classList.toggle('active', open);
    };

    document.getElementById('btnToggleMobileSidebar')?.addEventListener('click', () => toggleMobileSidebar(true));
    document.getElementById('btnMobileSidebarClose')?.addEventListener('click', () => toggleMobileSidebar(false));
    backdrop?.addEventListener('click', () => toggleMobileSidebar(false));
    document.getElementById('btnMobileQuickFeed')?.addEventListener('click', () => this.uploadModal.open());
    document.getElementById('mobileBrandHomeLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      store.setView('dashboard');
    });

    // Auto-close sidebar on mobile after clicking navigation items
    sidebar?.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.innerWidth <= 850) {
          toggleMobileSidebar(false);
        }
      });
    });

    document.getElementById('sidebarBrandLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      store.setView('dashboard');
    });

    document.getElementById('navDashBtn')?.addEventListener('click', () => store.setView('dashboard'));
    document.getElementById('navDeskBtn')?.addEventListener('click', () => store.setView('studydesk'));
    document.getElementById('navUploadBtn')?.addEventListener('click', () => this.uploadModal.open());
    document.getElementById('navConvertPdfBtn')?.addEventListener('click', () => this.pdfConverterModal.open());
    document.getElementById('navAdminBtn')?.addEventListener('click', () => store.setView('admin'));

    document.getElementById('navTutorBtn')?.addEventListener('click', () => {
      store.setView('dashboard');
      setTimeout(() => {
        const dash = new DashboardView(document.getElementById('appMainViewport'));
        dash.openTutorModal();
      }, 100);
    });

    document.getElementById('sidebarApiKeyBtn')?.addEventListener('click', () => {
      this.openGoogleAiStudioOnboarding();
    });

    document.getElementById('sidebarThemeToggleBtn')?.addEventListener('click', () => {
      store.toggleTheme();
      const currentTheme = store.getState().theme;
      localStorage.setItem('studypdf_theme', currentTheme);
      localStorage.setItem('pdfforge_theme', currentTheme);
      this.renderAuthenticatedShell(store.getState().activeView);
    });

    document.getElementById('btnLogoutBtn')?.addEventListener('click', () => {
      store.logout();
      store.setView('landing');
    });

    // Generator shortcuts in sidebar
    document.querySelectorAll('[data-gen]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.gen;
        store.state.activeGenerationType = type;
        if (store.getState().activeDocument) {
          store.setView('viewer');
        } else {
          this.uploadModal.open();
        }
      });
    });
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}

// Bootstrap on DOM Ready
window.addEventListener('DOMContentLoaded', () => {
  new PDFForgeApp();
});
