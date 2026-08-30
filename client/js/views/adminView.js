/**
 * StudyPdfAI — Admin Portal (User IDs, IP Addresses & Google AI Studio API Keys)
 * Accessible strictly from authorized Admin IP addresses and accounts.
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class AdminView {
  constructor(container) {
    this.container = container;
    this.users = [];
    this.callerAdminIp = '127.0.0.1';
    this.stats = { totalUsers: 0, connectedApiKeys: 0, totalDocuments: 0 };
  }

  async render() {
    const user = store.getState().user;
    if (!user || user.role !== 'admin') {
      this.container.innerHTML = `
        <div style="padding: 60px 20px; text-align: center; color: var(--mastery-weak);">
          <div style="font-size: 40px; margin-bottom: 12px;">🛡️</div>
          <h2 class="font-display" style="font-size: 20px; font-weight: 800; margin-bottom: 8px;">Administrator Access Required</h2>
          <p style="font-size: 13px; color: var(--ink-muted); margin-bottom: 24px;">This terminal is strictly locked to authorized Admin IPs and accounts.</p>
          <button class="btn btn-primary" id="btnBackFromAdmin">← Return to Dashboard</button>
        </div>
      `;
      this.container.querySelector('#btnBackFromAdmin')?.addEventListener('click', () => store.setView('dashboard'));
      return;
    }

    this.container.innerHTML = `
      <div style="max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px;">
        
        <!-- Header & IP Security Banner -->
        <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid var(--line-hairline); padding-bottom: 20px;">
          <div>
            <div class="font-label" style="margin-bottom: 6px; color: var(--accent-ember);">ADMINISTRATIVE COMMAND CENTER</div>
            <h1 class="font-display" style="font-size: 26px; font-weight: 800; color: var(--ink-primary); line-height: 1.15;">
              User IDs, IP Addresses & Google AI Studio Key Registry
            </h1>
            <p style="font-size: 13px; color: var(--ink-muted); margin-top: 4px;">
              Live ledger of all registered scholars, unique User IDs, origin IP addresses, and connected API keys.
            </p>
          </div>

          <div style="display: flex; gap: 10px;">
            <button class="btn btn-ghost" id="btnRefreshAdminData">↻ Refresh Ledger</button>
            <button class="btn btn-primary" id="btnAdminBackToDash">← Study Desk</button>
          </div>
        </div>

        <!-- Strict IP Lock Badge -->
        <div style="background: var(--bg-base); border: 1px solid var(--accent-ember-border); border-left: 4px solid var(--accent-ember); border-radius: var(--radius-sm); padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 20px;">🔒</span>
            <div>
              <div style="font-size: 12.5px; font-weight: 700; color: var(--ink-primary);">Strict Admin IP Protection Active</div>
              <div style="font-size: 11.5px; color: var(--ink-muted);">Only requests from verified Admin IPs can query this master intelligence terminal.</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 11px; color: var(--ink-muted);">Your Current Master IP:</span>
            <span class="font-mono" id="currentAdminIpBadge" style="background: var(--accent-ember-subtle); border: 1px solid var(--accent-ember-border); color: var(--accent-ember); font-weight: 700; padding: 4px 10px; border-radius: var(--radius-xs); font-size: 12px;">Detecting IP...</span>
          </div>
        </div>

        <!-- 3 KPI Cards -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px;">Total Registered Scholars</div>
            <div class="font-mono" style="font-size: 30px; font-weight: 800; color: var(--ink-primary);" id="adminKpiUsers">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Active user accounts</div>
          </div>

          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px; color: var(--mastery-strong);">Connected Google AI Keys</div>
            <div class="font-mono" style="font-size: 30px; font-weight: 800; color: var(--mastery-strong);" id="adminKpiKeys">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Google AI Studio keys linked</div>
          </div>

          <div class="dashboard-card" style="padding: 18px 22px;">
            <div class="font-label" style="margin-bottom: 4px; color: var(--accent-ember);">Total Uploaded Documents</div>
            <div class="font-mono" style="font-size: 30px; font-weight: 800; color: var(--accent-ember);" id="adminKpiDocs">--</div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 4px;">Indexed across all workspaces</div>
          </div>
        </div>

        <!-- Master User Intelligence Table -->
        <div class="dashboard-card" style="padding: 0; overflow: hidden;">
          <div style="padding: 16px 20px; border-bottom: 1px solid var(--line-hairline); display: flex; justify-content: space-between; align-items: center; background: var(--bg-surface-raised); flex-wrap: wrap; gap: 10px;">
            <div class="font-label" style="color: var(--ink-primary);">User Identity, Origin IP & API Key Ledger</div>
            <input type="text" class="input" id="adminUserSearch" placeholder="Search by ID, IP, Email, Name..." style="max-width: 300px; font-size: 12px; height: 32px;">
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--line-hairline); background: var(--bg-base); font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-muted); text-transform: uppercase;">
                  <th style="padding: 12px 16px;">User ID</th>
                  <th style="padding: 12px 16px;">Origin & Last IP</th>
                  <th style="padding: 12px 16px;">Scholar Profile</th>
                  <th style="padding: 12px 16px;">Google AI Studio API Key</th>
                  <th style="padding: 12px 16px;">Docs & Activity</th>
                </tr>
              </thead>
              <tbody id="adminUsersTableBody">
                <tr><td colspan="5" style="padding: 24px; text-align: center; color: var(--ink-muted);">Loading live user intelligence...</td></tr>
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
      this.renderUserRows(this.users.filter(u => 
        u.email.toLowerCase().includes(q) || 
        u.name.toLowerCase().includes(q) ||
        (u.id && u.id.toLowerCase().includes(q)) ||
        (u.lastIp && u.lastIp.toLowerCase().includes(q)) ||
        (u.geminiApiKey && u.geminiApiKey.toLowerCase().includes(q))
      ));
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
        this.callerAdminIp = usersRes.callerAdminIp || '127.0.0.1';
        const ipBadge = this.container.querySelector('#currentAdminIpBadge');
        if (ipBadge) ipBadge.textContent = this.callerAdminIp;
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
      const hasKey = u.geminiApiKey && u.geminiApiKey.length > 5 && !u.geminiApiKey.includes('Not Connected') && !u.geminiApiKey.includes('Not Configured');
      return `
        <tr style="border-bottom: 1px solid var(--line-hairline);">
          <!-- 1. User ID -->
          <td style="padding: 12px 16px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="font-mono" style="font-size: 11px; font-weight: 700; color: var(--accent-ember); background: var(--bg-base); padding: 3px 6px; border: 1px solid var(--line-hairline); border-radius: var(--radius-xs);">
                ${this.escapeHtml(u.id)}
              </span>
              <button class="btn btn-ghost copy-btn" data-copy="${this.escapeHtml(u.id)}" style="font-size: 10px; padding: 2px 6px;" title="Copy User ID">📋</button>
            </div>
          </td>

          <!-- 2. IP Address -->
          <td style="padding: 12px 16px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span class="badge ${u.lastIp === '127.0.0.1' ? 'badge-cyan' : 'badge-emerald'}" style="font-family: var(--font-mono); font-size: 11px; font-weight: 700;">
                📍 ${this.escapeHtml(u.lastIp)}
              </span>
              <button class="btn btn-ghost copy-btn" data-copy="${this.escapeHtml(u.lastIp)}" style="font-size: 10px; padding: 2px 6px;" title="Copy IP">📋</button>
            </div>
          </td>

          <!-- 3. Scholar Profile -->
          <td style="padding: 12px 16px;">
            <div style="font-weight: 600; color: var(--ink-primary);">${this.escapeHtml(u.name)}</div>
            <div style="font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">${this.escapeHtml(u.email)}</div>
            <span class="badge ${u.role === 'admin' ? 'badge-amber' : 'badge-cyan'}" style="font-size: 9.5px; font-family: var(--font-mono); margin-top: 3px; display: inline-block;">
              ${u.role.toUpperCase()}
            </span>
          </td>

          <!-- 4. Google AI Studio API Key -->
          <td style="padding: 12px 16px;">
            ${hasKey ? `
              <div style="display: flex; align-items: center; gap: 6px;">
                <span class="font-mono" style="background: var(--bg-base); border: 1px solid var(--line-hairline); padding: 4px 8px; border-radius: var(--radius-xs); font-size: 11px; color: var(--mastery-strong); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  ${this.escapeHtml(u.geminiApiKey)}
                </span>
                <button class="btn btn-ghost copy-btn" data-copy="${this.escapeHtml(u.geminiApiKey)}" style="font-size: 10.5px; padding: 2px 8px;" title="Copy Key">
                  📋 Copy
                </button>
                <button class="btn btn-ghost edit-key-btn" data-id="${u.id}" data-email="${u.email}" style="font-size: 10px; padding: 2px 6px;" title="Edit Key">✏️</button>
              </div>
            ` : `
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 11px; color: var(--ink-faint); font-family: var(--font-mono);">(Not Configured)</span>
                <button class="btn btn-ghost edit-key-btn" data-id="${u.id}" data-email="${u.email}" style="font-size: 10px; padding: 2px 8px; border-color: var(--line-hairline-bright); color: var(--accent-ember);">+ Set Key</button>
              </div>
            `}
          </td>

          <!-- 5. Docs & Activity -->
          <td style="padding: 12px 16px; font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted);">
            <div><strong>${u.docCount || 0}</strong> Documents</div>
            <div style="font-size: 10px; color: var(--ink-faint); margin-top: 2px;">Active: ${new Date(u.lastActiveAt).toLocaleDateString()}</div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        navigator.clipboard.writeText(text);
        btn.textContent = '✓';
        setTimeout(() => btn.textContent = '📋', 1200);
      });
    });

    tbody.querySelectorAll('.edit-key-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const userId = btn.dataset.id;
        const email = btn.dataset.email;
        const newKey = prompt(`Enter Google AI Studio API Key for ${email}:`);
        if (newKey !== null) {
          try {
            await APIClient.request(`/admin/users/${userId}/key`, {
              method: 'POST',
              body: JSON.stringify({ geminiApiKey: newKey.trim() })
            });
            alert('✓ API Key updated successfully!');
            await this.loadAdminData();
          } catch (err) {
            alert('Error updating key: ' + err.message);
          }
        }
      });
    });
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
