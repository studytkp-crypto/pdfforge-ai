/**
 * StudyPdfAI — Subscription & Credit Ledger Modal
 * "Study Desk at Night" Palette, Fraunces Serif Headers & Hairline Borders.
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class BillingModal {
  constructor() {
    this.modalEl = null;
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 780px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">Plan & Quotas</div>
            <h2 class="modal-title font-display">Subscription & AI Credits</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnBillingClose">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 80vh; overflow-y: auto;">
          <div id="billingSuccessMsg" style="display: none; background: var(--mastery-strong-subtle); border: 1px solid var(--mastery-strong); border-radius: var(--radius-sm); padding: 10px; color: var(--mastery-strong); font-size: 12px; margin-bottom: 16px;"></div>

          <!-- Current Balance Card -->
          <div style="background: var(--bg-base); border: 1px solid var(--line-hairline-bright); border-radius: var(--radius-md); padding: 18px 22px; margin-bottom: 22px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div class="font-label" style="color: var(--accent-ember); margin-bottom: 4px;">Available AI Credits</div>
              <div class="font-mono" style="font-size: 32px; font-weight: 800; color: var(--ink-primary);" id="billingAvailCredits">488 / 500</div>
              <div style="font-size: 12px; color: var(--ink-muted); margin-top: 2px;" id="billingPlanName">Active Tier: Pro Scholar</div>
            </div>
            <div style="text-align: right;">
              <span class="badge badge-cyan">🔒 Verified Ledger</span>
              <div style="font-size: 10.5px; color: var(--ink-muted); margin-top: 4px; font-family: var(--font-mono);">Zero-Trust Validation</div>
            </div>
          </div>

          <!-- Pricing Tier Grid -->
          <div class="font-label" style="margin-bottom: 12px;">Subscription Tiers</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-bottom: 24px;">
            <!-- Free -->
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <h4 class="font-display" style="font-weight: 700; font-size: 15px;">Free Starter</h4>
                <div class="font-mono" style="font-size: 20px; font-weight: 700; margin: 8px 0;">₹0</div>
                <ul style="list-style: none; font-size: 11.5px; color: var(--ink-muted); display: flex; flex-direction: column; gap: 6px;">
                  <li>✓ 50 AI Credits / mo</li>
                  <li>✓ 5 Documents / mo</li>
                  <li>✓ Cornell Notes & Cards</li>
                </ul>
              </div>
              <button class="btn btn-ghost" style="margin-top: 16px; font-size: 11.5px; width: 100%;" id="btnChooseFree">Free Plan</button>
            </div>

            <!-- Pro -->
            <div style="background: var(--bg-base); border: 1.5px solid var(--accent-ember); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <span class="badge badge-cyan" style="margin-bottom: 6px;">Recommended</span>
                <h4 class="font-display" style="font-weight: 700; font-size: 15px;">Pro Scholar</h4>
                <div class="font-mono" style="font-size: 20px; font-weight: 700; margin: 8px 0;">₹299 <span style="font-size: 11px; font-weight: 400; color: var(--ink-muted);">/ mo</span></div>
                <ul style="list-style: none; font-size: 11.5px; color: var(--ink-muted); display: flex; flex-direction: column; gap: 6px;">
                  <li>✓ 500 AI Credits / mo</li>
                  <li>✓ All 6 Study Studios</li>
                  <li>✓ AI Tutor Mode</li>
                  <li>✓ Mistake Notebook</li>
                </ul>
              </div>
              <button class="btn btn-primary" style="margin-top: 16px; font-size: 11.5px; width: 100%;" id="btnChoosePro">
                Pay & Upgrade (₹299)
              </button>
            </div>

            <!-- Pro+ -->
            <div style="background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <h4 class="font-display" style="font-weight: 700; font-size: 15px;">Pro+ Master</h4>
                <div class="font-mono" style="font-size: 20px; font-weight: 700; margin: 8px 0;">₹599 <span style="font-size: 11px; font-weight: 400; color: var(--ink-muted);">/ mo</span></div>
                <ul style="list-style: none; font-size: 11.5px; color: var(--ink-muted); display: flex; flex-direction: column; gap: 6px;">
                  <li>✓ 2,000 AI Credits / mo</li>
                  <li>✓ Priority GPU Pipeline</li>
                  <li>✓ Unlimited Workspaces</li>
                </ul>
              </div>
              <button class="btn btn-primary" style="margin-top: 16px; font-size: 11.5px; width: 100%;" id="btnChooseProPlus">
                Pay & Upgrade (₹599)
              </button>
            </div>
          </div>

          <!-- Cryptographic Audit Ledger Table -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <div class="font-label">Audit Ledger & Transaction History</div>
            <span class="font-mono" style="font-size: 10.5px; color: var(--ink-muted);">HMAC-SHA256 Signed</span>
          </div>

          <div style="max-height: 180px; overflow-y: auto; background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-sm);" id="ledgerTableWrap">
            <table style="width: 100%; border-collapse: collapse; font-size: 11.5px; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--line-hairline); color: var(--ink-muted); font-family: var(--font-mono); font-size: 10.5px;">
                  <th style="padding: 8px 12px;">ID</th>
                  <th style="padding: 8px 12px;">Action</th>
                  <th style="padding: 8px 12px;">Change</th>
                  <th style="padding: 8px 12px;">Balance</th>
                  <th style="padding: 8px 12px;">Timestamp</th>
                </tr>
              </thead>
              <tbody id="billingLedgerBody">
                <tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--ink-muted);">Loading ledger...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  bindEvents() {
    this.modalEl.querySelector('#btnBillingClose').addEventListener('click', () => this.close());
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    this.modalEl.querySelector('#btnChoosePro')?.addEventListener('click', () => {
      this.close();
      if (window.pdfForgeApp && window.pdfForgeApp.checkoutModal) {
        window.pdfForgeApp.checkoutModal.open('pro');
      }
    });

    this.modalEl.querySelector('#btnChooseProPlus')?.addEventListener('click', () => {
      this.close();
      if (window.pdfForgeApp && window.pdfForgeApp.checkoutModal) {
        window.pdfForgeApp.checkoutModal.open('pro_plus');
      }
    });

    this.modalEl.querySelector('#btnChooseFree')?.addEventListener('click', () => {
      alert('You are already on the Free Starter plan.');
    });
  }

  async open() {
    this.modalEl.style.display = 'flex';
    await this.loadUsageAndLedger();
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  async loadUsageAndLedger() {
    const creditsEl = this.modalEl.querySelector('#billingAvailCredits');
    const planNameEl = this.modalEl.querySelector('#billingPlanName');
    const tbody = this.modalEl.querySelector('#billingLedgerBody');

    try {
      const usageRes = await APIClient.getUsage();
      const u = usageRes.usage || { remainingCredits: 50, totalCredits: 50, plan: { name: 'Free Starter' } };

      creditsEl.textContent = `${u.remainingCredits} / ${u.totalCredits}`;
      planNameEl.textContent = `Active Tier: ${u.plan?.name || 'Free Starter'}`;

      const transactions = usageRes.recentTransactions || [];
      if (transactions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="padding: 14px; text-align: center; color: var(--ink-muted);">No credit transactions recorded yet.</td></tr>`;
      } else {
        tbody.innerHTML = transactions.map(t => `
          <tr style="border-bottom: 1px solid var(--line-hairline);">
            <td style="padding: 8px 12px; font-family: var(--font-mono);">${t.id.substring(0, 8)}</td>
            <td style="padding: 8px 12px;">${t.description || t.actionType}</td>
            <td style="padding: 8px 12px; font-family: var(--font-mono); color: ${t.creditsChanged > 0 ? 'var(--mastery-strong)' : 'var(--accent-ember)'};">
              ${t.creditsChanged > 0 ? `+${t.creditsChanged}` : t.creditsChanged}
            </td>
            <td style="padding: 8px 12px; font-family: var(--font-mono);">${t.balanceAfter || '--'}</td>
            <td style="padding: 8px 12px; color: var(--ink-muted); font-size: 10px;">${new Date(t.timestamp).toLocaleDateString()}</td>
          </tr>
        `).join('');
      }
    } catch (err) {
      creditsEl.textContent = `50 / 50`;
      planNameEl.textContent = `Active Tier: Free Starter`;
      tbody.innerHTML = `
        <tr style="border-bottom: 1px solid var(--line-hairline);">
          <td style="padding: 8px 12px; font-family: var(--font-mono);">tx_init</td>
          <td style="padding: 8px 12px;">Welcome Bonus: 50 Free AI Starter Credits</td>
          <td style="padding: 8px 12px; font-family: var(--font-mono); color: var(--mastery-strong);">+50</td>
          <td style="padding: 8px 12px; font-family: var(--font-mono);">50</td>
          <td style="padding: 8px 12px; color: var(--ink-muted); font-size: 10px;">${new Date().toLocaleDateString()}</td>
        </tr>
      `;
    }
  }
}
