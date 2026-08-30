/**
 * StudyPdfAI — Master Application Bootstrap & Router
 * Positioning: "Study once. Remember forever. My Study OS."
 */

import { Icons } from './core/icons.js';
import { store } from './core/state.js';
import { APIClient } from './core/api.js';
import { LandingView } from './views/landingView.js';
import { DashboardView } from './views/dashboardView.js';
import { DocumentViewer } from './views/documentViewer.js';
import { AuthModal } from './views/authView.js';
import { UploadModal } from './views/uploadModal.js';
import { BillingModal } from './modules/billingModal.js';
import { CheckoutModal } from './modules/checkoutModal.js';
import { ExportModal } from './modules/export.js';
import { CommandPalette } from './modules/commandPalette.js';
import { QueueVisualizer } from './modules/queueVisualizer.js';
import { PdfConverterModal } from './modules/pdfConverterModal.js';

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
    this.geminiModalEl = null;

    // Listen to global modal triggers
    store.on('modal:auth', (mode) => this.authModal.open(mode || 'login'));
    store.on('modal:upload', () => this.uploadModal.open());
    store.on('modal:checkout', (plan) => this.checkoutModal.open(plan || 'pro'));
    store.on('modal:converter', () => this.pdfConverterModal.open());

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
    this.createGeminiKeyModal();

    if (store.getState().token) {
      try {
        const res = await APIClient.getProfile();
        store.setAuth(res.user, store.getState().token);
        store.setView('dashboard');
      } catch (e) {
        store.logout();
      }
    } else {
      store.setView('landing');
    }

    store.on('view:changed', (view) => this.renderView(view));
    store.on('document:selected', () => this.renderView(store.getState().activeView));

    this.renderView(store.getState().activeView);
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
    const usage = state.usage || { creditsUsedThisMonth: 12, plan: { monthlyAiCredits: 500 } };
    const creditPercent = Math.min(100, Math.round((usage.creditsUsedThisMonth / (usage.plan?.monthlyAiCredits || 500)) * 100));

    this.appRoot.innerHTML = `
      <div class="app-shell">
        <!-- 1. Left Sidebar -->
        <aside class="app-sidebar" id="appSidebar">
          <div class="sidebar-brand-header">
            <a href="#" class="brand-logo" id="sidebarBrandLink">
              ${Icons.logo}
              <span>StudyPdf<span class="brand-gradient-text">AI</span></span>
            </a>
          </div>

          <div style="flex: 1; overflow-y: auto;">
            <!-- Core Navigation -->
            <div class="sidebar-nav-section">
              <div class="sidebar-heading">My Study OS</div>
              <button class="sidebar-nav-btn ${activeView === 'dashboard' ? 'active' : ''}" id="navDashBtn">
                <div class="sidebar-btn-left">📊 <span>Dashboard</span></div>
              </button>
              <button class="sidebar-nav-btn" id="navUploadBtn">
                <div class="sidebar-btn-left">⚡ <span>Upload PDF</span></div>
              </button>
              <button class="sidebar-nav-btn" id="navTutorBtn" style="color: var(--accent-violet);">
                <div class="sidebar-btn-left">🎓 <span>AI Tutor Mode</span></div>
                <span class="badge badge-violet">Hot</span>
              </button>
              <button class="sidebar-nav-btn" id="navConvertPdfBtn" style="color: var(--accent-cyan);">
                <div class="sidebar-btn-left">✨ <span>Convert to PDF</span></div>
              </button>
            </div>

            <!-- 6 Study Formats -->
            <div class="sidebar-nav-section">
              <div class="sidebar-heading">6 AI Study Studios</div>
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
          </div>

          <!-- Bottom User & Credit Footprint -->
          <div class="sidebar-footer">
            <div class="credit-counter-card">
              <div class="credit-counter-label">
                <span>AI Credits</span>
                <span>${usage.creditsUsedThisMonth} / ${usage.plan?.monthlyAiCredits || 500}</span>
              </div>
              <div class="credit-progress-bar">
                <div class="credit-progress-fill" style="width: ${creditPercent}%;"></div>
              </div>
              <button class="btn btn-ghost" id="btnUpgradeSidebar" style="width: 100%; font-size: 11px; padding: 4px 8px; margin-top: 6px;">
                ⚡ Upgrade Plan
              </button>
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

        <!-- 2. Main Content View Area -->
        <main class="app-main-viewport" id="appMainViewport"></main>
      </div>
    `;

    this.bindShellEvents();

    const viewport = document.getElementById('appMainViewport');
    if (activeView === 'dashboard') {
      const dash = new DashboardView(viewport);
      dash.render();
    } else if (activeView === 'viewer') {
      const viewer = new DocumentViewer(viewport);
      viewer.render();
    }
  }

  bindShellEvents() {
    document.getElementById('sidebarBrandLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      store.setView('dashboard');
    });

    document.getElementById('navDashBtn')?.addEventListener('click', () => store.setView('dashboard'));
    document.getElementById('navUploadBtn')?.addEventListener('click', () => this.uploadModal.open());
    document.getElementById('navConvertPdfBtn')?.addEventListener('click', () => this.pdfConverterModal.open());
    document.getElementById('btnUpgradeSidebar')?.addEventListener('click', () => this.billingModal.open());

    document.getElementById('navTutorBtn')?.addEventListener('click', () => {
      store.setView('dashboard');
      setTimeout(() => {
        const dash = new DashboardView(document.getElementById('appMainViewport'));
        dash.openTutorModal();
      }, 100);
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

  createGeminiKeyModal() {
    this.geminiModalEl = document.createElement('div');
    this.geminiModalEl.className = 'modal-backdrop';
    this.geminiModalEl.style.display = 'none';

    this.geminiModalEl.innerHTML = `
      <div class="modal-dialog" style="width: 480px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.sparkles}
            <span class="modal-title">Connect Google Gemini API Key</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnGeminiClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 14px;">
            Enter your free Google AI Studio Gemini API key to activate full grounded AI reasoning:
          </p>

          <div style="margin-bottom: 14px;">
            <input type="password" class="input" id="geminiKeyInputField" placeholder="AIzaSy...">
          </div>

          <div id="geminiKeySuccess" style="display: none; background: var(--accent-emerald-subtle); border: 1px solid var(--accent-emerald); border-radius: var(--radius-md); padding: 8px 12px; color: var(--accent-emerald); font-size: var(--text-xs); margin-bottom: 14px;">
            ✓ Gemini API Key verified and saved!
          </div>

          <button class="btn btn-primary" id="btnSaveGeminiKey" style="width: 100%;">
            Save & Connect Gemini Key
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(this.geminiModalEl);

    this.geminiModalEl.querySelector('#btnGeminiClose')?.addEventListener('click', () => this.closeGeminiKeyModal());
    this.geminiModalEl.addEventListener('click', (e) => {
      if (e.target === this.geminiModalEl) this.closeGeminiKeyModal();
    });

    this.geminiModalEl.querySelector('#btnSaveGeminiKey')?.addEventListener('click', async () => {
      const key = this.geminiModalEl.querySelector('#geminiKeyInputField').value.trim();
      store.setGeminiApiKey(key);
      await APIClient.updateProfile({ geminiApiKey: key });

      const succ = this.geminiModalEl.querySelector('#geminiKeySuccess');
      succ.style.display = 'block';
      setTimeout(() => this.closeGeminiKeyModal(), 1200);
    });
  }

  openGeminiKeyModal() {
    if (this.geminiModalEl) {
      this.geminiModalEl.querySelector('#geminiKeyInputField').value = store.getState().geminiApiKey;
      this.geminiModalEl.querySelector('#geminiKeySuccess').style.display = 'none';
      this.geminiModalEl.style.display = 'flex';
    }
  }

  closeGeminiKeyModal() {
    if (this.geminiModalEl) this.geminiModalEl.style.display = 'none';
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}

function bootstrap() {
  window.pdfForgeApp = new PDFForgeApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
