/**
 * StudyPdfAI — Authenticated Dashboard View
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class DashboardView {
  constructor(container) {
    this.container = container;
  }

  async render() {
    const state = store.getState();
    const user = state.user;

    this.container.innerHTML = `
      <div style="max-width: 1200px; margin: 0 auto;">
        <!-- 1. Top Welcome Banner -->
        <div class="dashboard-hero">
          <div>
            <span class="badge badge-cyan" style="margin-bottom: 8px;">StudyPdfAI Workspace</span>
            <h1 class="dashboard-hero-title">Welcome back, ${this.escapeHtml(user.name || 'Scholar')} 👋</h1>
            <p class="dashboard-hero-sub">Transform your documents into Cornell notes, 3D flashcards, timed exams, slides, and audio lectures.</p>
          </div>
          <button class="btn btn-primary" id="btnDashboardUpload" style="padding: 12px 26px; font-size: var(--text-sm);">
            ${Icons.upload} Upload Document
          </button>
        </div>

        <!-- 2. Google Gemini API Key Banner (If not set) -->
        <div id="geminiKeyBanner" style="background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(0, 240, 255, 0.08)); border: 1px solid rgba(139, 92, 246, 0.35); border-radius: var(--radius-xl); padding: 16px 24px; margin-bottom: 32px; display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 38px; height: 38px; border-radius: var(--radius-md); background: var(--accent-violet-subtle); color: var(--accent-violet); display: flex; align-items: center; justify-content: center;">
              ${Icons.key}
            </div>
            <div>
              <div style="font-weight: 700; font-size: var(--text-sm); color: var(--text-primary);">Google Gemini API Key</div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary);">Connect your free AI Studio key for unlimited cloud AI reasoning.</div>
            </div>
          </div>
          <button class="btn btn-violet" id="btnOpenGeminiModal" style="font-size: var(--text-xs); padding: 8px 16px;">
            ${state.geminiApiKey ? '✓ API Key Connected' : 'Connect Key →'}
          </button>
        </div>

        <!-- 3. Quick Action Grid (6 Core Formats) -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <h2 style="font-size: var(--text-base); font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: var(--accent-cyan);">
            ⚡ 6 AI Study Formats
          </h2>
          <span style="font-size: 11.5px; color: var(--text-tertiary);">One document. Every study format.</span>
        </div>

        <div class="quick-actions-grid">
          <div class="quick-action-card" data-action="notes">
            <div class="qa-icon-bubble" style="color: var(--accent-cyan);">📝</div>
            <div class="qa-title">Cornell Notes</div>
            <div class="qa-desc">3-Zone cue & structured summary notes.</div>
          </div>

          <div class="quick-action-card" data-action="flashcards">
            <div class="qa-icon-bubble" style="color: var(--accent-violet);">🎴</div>
            <div class="qa-title">3D Flashcards</div>
            <div class="qa-desc">Spaced repetition with depth & mastery rings.</div>
          </div>

          <div class="quick-action-card" data-action="exam">
            <div class="qa-icon-bubble" style="color: var(--accent-amber);">⏱️</div>
            <div class="qa-title">Mock Exam</div>
            <div class="qa-desc">Timed assessment with review & explanations.</div>
          </div>

          <div class="quick-action-card" data-action="presentation">
            <div class="qa-icon-bubble" style="color: var(--accent-blue);">📊</div>
            <div class="qa-title">Slide Deck</div>
            <div class="qa-desc">Presentation studio & presenter mode.</div>
          </div>

          <div class="quick-action-card" data-action="mindmap">
            <div class="qa-icon-bubble" style="color: var(--accent-emerald);">🧠</div>
            <div class="qa-title">Mind Map</div>
            <div class="qa-desc">Zoomable node-link concept tree.</div>
          </div>

          <div class="quick-action-card" data-action="audio_lesson">
            <div class="qa-icon-bubble" style="color: var(--accent-rose);">🎙️</div>
            <div class="qa-title">Audio Lecture</div>
            <div class="qa-desc">Waveform player with synced karaoke text.</div>
          </div>
        </div>

        <!-- 4. Recent Documents Section -->
        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 40px; margin-bottom: 16px;">
          <h2 style="font-size: var(--text-base); font-weight: 800;">My Document Library</h2>
          <span style="font-size: var(--text-xs); color: var(--text-tertiary);" id="docCountLabel">Loading documents...</span>
        </div>

        <div class="docs-grid" id="dashboardDocsGrid">
          <div style="padding: 30px; text-align: center; color: var(--text-tertiary); grid-column: 1/-1;">Loading library...</div>
        </div>
      </div>
    `;

    this.bindEvents();
    await this.loadDocuments();
  }

  bindEvents() {
    this.container.querySelector('#btnDashboardUpload')?.addEventListener('click', () => {
      window.pdfForgeApp.uploadModal.open();
    });

    this.container.querySelector('#btnOpenGeminiModal')?.addEventListener('click', () => {
      window.pdfForgeApp.openGeminiKeyModal();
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

  async loadDocuments() {
    const grid = this.container.querySelector('#dashboardDocsGrid');
    const countLabel = this.container.querySelector('#docCountLabel');
    if (!grid) return;

    try {
      const res = await APIClient.getDocuments();
      const docs = res.documents || [];
      store.setDocuments(docs);

      if (countLabel) countLabel.textContent = `${docs.length} Document(s)`;

      if (docs.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 48px; background: var(--bg-surface); border: 2px dashed var(--border-default); border-radius: var(--radius-2xl); text-align: center;">
            <div style="font-size: 36px; margin-bottom: 12px;">📚</div>
            <h3 style="font-weight: 800; font-size: var(--text-base); margin-bottom: 6px;">No Documents in Library</h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 20px;">Upload your first textbook, PDF, or notes to generate Cornell notes and flashcards.</p>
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
            <div class="doc-card-summary">${this.escapeHtml(doc.summary || 'Document indexed and ready for study transformation.')}</div>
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
