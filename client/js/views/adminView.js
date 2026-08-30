/**
 * StudyPdfAI — Admin Portal (User API Keys & System Intelligence)
 * Accessible only by administrators. Displays all registered users and their connected Google AI Studio API Keys.
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class AdminView {
  constructor(container) {
    this.container = container;
    this.users = [];
    this.stats = { totalUsers: 0, connectedApiKeys: 0, totalDocuments: 0 };
  }

  async render() {
    const user = store.getState().user;
    if (!user || user.role !== 'admin') {
      this.container.innerHTML = `
        <div style="padding: 60px 20px; text-align: center; color: var(--mastery-weak);">
          <div style="font-size: 40px; margin-bottom: 12px;">🛡️</div>
          <h2 class="font-display" style="font-size: 20px; font-weight: 800; margin-bottom: 8px;">Administrator Access Required</h2>
          <p style="font-size: 13px; color: var(--ink-muted); margin-bottom: 24px;">This section is restricted to administrative personnel.</p>
          <button class="btn btn-primary" id="btnBackFromAdmin">← Return to Dashboard</button>
        </div>
      `;
      this.container.querySelector('#btnBackFromAdmin')?.addEventListener('click', () => store.setView('dashboard'));
      return;
    }

    this.container.innerHTML = `
      <div style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--line-hairline); padding-bottom: 20px;">
          <div>
            <div class="font-label" style="margin-bottom: 6px; color: var(--accent-ember);">ADMINISTRATIVE COMMAND CENTER</div>
            <h1 class="font-display" style="font-size: 28px; font-weight: 800; color: var(--ink-primary); line-height: 1.15;">
              User Intelligence & API Key Registry
            </h1>
            <p style="font-size: 13px; color: var(--ink-muted); margin-top: 4px;">
              Live ledger of all registered scholars and their configured Google AI Studio API Keys.
            </p>
          </div>

          <div style="display: flex; gap: 10px;">
            <button class="btn btn-ghost" id="btnRefreshAdminData">↻ Refresh Registry</button>
            <button class="btn btn-primary" id="btnAdminBackToDash">← Study Desk</button>
          </div>
        </div>

        <!-- 3 KPI Cards -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px;">Total Registered Scholars</div>
            <div class="font-mono" style="font-size: 32px; font-weight: 800; color: var(--ink-primary);" id="adminKpiUsers">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Active user accounts</div>
          </div>

          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px; color: var(--mastery-strong);">Connected Google AI Keys</div>
            <div class="font-mono" style="font-size: 32px; font-weight: 800; color: var(--mastery-strong);" id="adminKpiKeys">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Google AI Studio keys linked</div>
          </div>

          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px; color: var(--accent-ember);">Total Uploaded Documents</div>
            <div class="font-mono" style="font-size: 32px; font-weight: 800; color: var(--accent-ember);" id="adminKpiDocs">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Indexed across all workspaces</div>
          </div>
        </div>

        <!-- User Accounts & API Keys Table -->
        <div class="dashboard-card" style="padding: 0; overflow: hidden;">
          <div style="padding: 16px 20px; border-bottom: 1px solid var(--line-hairline); display: flex; justify-content: space-between; align-items: center; background: var(--bg-surface-raised);">
            <div class="font-label" style="color: var(--ink-primary);">User API Key Registry</div>
            <input type="text" class="input" id="adminUserSearch" placeholder="Search by email or name..." style="max-width: 260px; font-size: 12px; height: 32px;">
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12.5px; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--line-hairline); background: var(--bg-base); font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted);">
                  <th style="padding: 12px 18px;">Scholar</th>
                  <th style="padding: 12px 18px;">Role</th>
                  <th style="padding: 12px 18px;">Google AI Studio API Key</th>
                  <th style="padding: 12px 18px;">Documents</th>
                  <th style="padding: 12px 18px;">Joined</th>
                </tr>
              </thead>
              <tbody id="adminUsersTableBody">
                <tr><td colspan="5" style="padding: 24px; text-align: center; color: var(--ink-muted);">Loading user intelligence...</td></tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    this.bindEvents();
    await this.loadAdminData();
  }

  bindEvents() {
    this.container.querySelector('#btnAdminBackToDash')?.addEventListener('click', () => {
      store.setView('dashboard');
    });

    this.container.querySelector('#btnRefreshAdminData')?.addEventListener('click', () => {
      this.loadAdminData();
    });

    this.container.querySelector('#adminUserSearch')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      this.renderUserRows(this.users.filter(u => u.email.toLowerCase().includes(q) || u.name.toLowerCase().includes(q)));
    });
  }

  async loadAdminData() {
    try {
      const [statsRes, usersRes] = await Promise.all([
        APIClient.getAdminStats(),
        APIClient.getAdminUsers()
      ]);

      if (statsRes.stats) {
        this.stats = statsRes.stats;
        const kUsers = this.container.querySelector('#adminKpiUsers');
        const kKeys = this.container.querySelector('#adminKpiKeys');
        const kDocs = this.container.querySelector('#adminKpiDocs');
        if (kUsers) kUsers.textContent = this.stats.totalUsers || 0;
        if (kKeys) kKeys.textContent = this.stats.connectedApiKeys || 0;
        if (kDocs) kDocs.textContent = this.stats.totalDocuments || 0;
      }

      if (usersRes.users) {
        this.users = usersRes.users;
        this.renderUserRows(this.users);
      }
    } catch (err) {
      console.warn('[Admin] Failed to load data:', err.message);
    }
  }

  renderUserRows(userList) {
    const tbody = this.container.querySelector('#adminUsersTableBody');
    if (!tbody) return;

    if (userList.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="padding: 24px; text-align: center; color: var(--ink-muted);">No users found matching query.</td></tr>`;
      return;
    }

    tbody.innerHTML = userList.map(u => {
      const hasKey = u.geminiApiKey && u.geminiApiKey.startsWith('AIzaSy');
      return `
        <tr style="border-bottom: 1px solid var(--line-hairline);">
          <td style="padding: 12px 18px;">
            <div style="font-weight: 600; color: var(--ink-primary);">${this.escapeHtml(u.name)}</div>
            <div style="font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">${this.escapeHtml(u.email)}</div>
          </td>

          <td style="padding: 12px 18px;">
            <span class="badge ${u.role === 'admin' ? 'badge-amber' : 'badge-cyan'}" style="font-size: 10.5px; font-family: var(--font-mono); text-transform: uppercase;">
              ${u.role}
            </span>
          </td>

          <td style="padding: 12px 18px;">
            ${hasKey ? `
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="font-mono" style="background: var(--bg-base); border: 1px solid var(--line-hairline); padding: 4px 8px; border-radius: var(--radius-xs); font-size: 11px; color: var(--mastery-strong); max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  ${this.escapeHtml(u.geminiApiKey)}
                </span>
                <button class="btn btn-ghost copy-key-btn" data-key="${this.escapeHtml(u.geminiApiKey)}" style="font-size: 10.5px; padding: 2px 8px;" title="Copy Key">
                  📋 Copy
                </button>
              </div>
            ` : `
              <span style="font-size: 11.5px; color: var(--ink-faint); font-family: var(--font-mono);">(Not Configured)</span>
            `}
          </td>

          <td style="padding: 12px 18px; font-family: var(--font-mono); font-size: 12px;">
            ${u.docCount || 0} Docs
          </td>

          <td style="padding: 12px 18px; font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">
            ${new Date(u.createdAt).toLocaleDateString()}
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.copy-key-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.key;
        navigator.clipboard.writeText(key);
        btn.textContent = '✓ Copied!';
        setTimeout(() => btn.textContent = '📋 Copy', 1500);
      });
    });
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
