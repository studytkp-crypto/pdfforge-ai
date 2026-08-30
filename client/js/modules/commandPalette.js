/**
 * PDFForge AI — Global Command Palette (Ctrl+K)
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class CommandPalette {
  constructor() {
    this.modalEl = null;
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="command-palette-dialog">
        <div class="command-search-bar">
          ${Icons.search}
          <input type="text" class="command-search-input" id="cmdInput" placeholder="Type a command or search documents (e.g. 'notes', 'physics', 'dark')...">
        </div>
        <div class="command-results-list" id="cmdResultsList"></div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  bindEvents() {
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        this.toggle();
      }
      if (e.key === 'Escape' && this.modalEl.style.display === 'flex') {
        this.close();
      }
    });

    const input = this.modalEl.querySelector('#cmdInput');
    input.addEventListener('input', () => this.filterCommands(input.value.trim()));
  }

  toggle() {
    if (this.modalEl.style.display === 'flex') this.close();
    else this.open();
  }

  open() {
    this.modalEl.style.display = 'flex';
    const input = this.modalEl.querySelector('#cmdInput');
    input.value = '';
    input.focus();
    this.filterCommands('');
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  filterCommands(query) {
    const list = this.modalEl.querySelector('#cmdResultsList');
    const q = query.toLowerCase();
    const docs = store.getState().documents || [];

    const actions = [
      { id: 'act_upload', title: 'Upload New Document', icon: Icons.upload, run: () => window.pdfForgeApp.uploadModal.open() },
      { id: 'act_dash', title: 'Go to Dashboard', icon: Icons.document, run: () => store.setView('dashboard') },
      { id: 'act_theme', title: 'Toggle Dark / Light Theme', icon: Icons.sparkles, run: () => store.toggleTheme() },
      { id: 'act_gemini', title: 'Connect Google Gemini API Key', icon: Icons.key, run: () => window.pdfForgeApp.openGeminiKeyModal() },
      { id: 'act_billing', title: 'Manage Subscription & Credits', icon: Icons.creditCard, run: () => window.pdfForgeApp.billingModal.open() }
    ];

    const filteredActions = actions.filter(a => a.title.toLowerCase().includes(q));
    const filteredDocs = docs.filter(d => d.originalName.toLowerCase().includes(q));

    let html = '';

    if (filteredActions.length > 0) {
      html += `<div style="font-size: 10px; font-weight: 700; color: var(--text-tertiary); text-transform: uppercase; padding: 6px 12px;">Actions</div>`;
      html += filteredActions.map(a => `
        <div class="command-result-item" data-action-id="${a.id}">
          ${a.icon}
          <span style="font-weight: 600;">${a.title}</span>
        </div>
      `).join('');
    }

    if (filteredDocs.length > 0) {
      html += `<div style="font-size: 10px; font-weight: 700; color: var(--text-tertiary); text-transform: uppercase; padding: 6px 12px; margin-top: 6px;">Documents</div>`;
      html += filteredDocs.map(d => `
        <div class="command-result-item" data-doc-id="${d.id}">
          ${Icons.document}
          <span>${d.originalName}</span>
        </div>
      `).join('');
    }

    list.innerHTML = html || `<div style="padding: 20px; text-align: center; color: var(--text-tertiary); font-size: var(--text-xs);">No matching commands or documents found</div>`;

    // Bind action clicks
    list.querySelectorAll('[data-action-id]').forEach(item => {
      item.addEventListener('click', () => {
        const action = actions.find(a => a.id === item.dataset.actionId);
        if (action) {
          this.close();
          action.run();
        }
      });
    });

    list.querySelectorAll('[data-doc-id]').forEach(item => {
      item.addEventListener('click', async () => {
        const docId = item.dataset.docId;
        this.close();
        const fullDocRes = await APIClient.getDocument(docId);
        store.setActiveDocument(fullDocRes.document);
        store.setView('viewer');
      });
    });
  }
}
