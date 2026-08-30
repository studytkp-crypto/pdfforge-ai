/**
 * StudyPdfAI — Subscription, AI Credits & Cryptographic Security Ledger Modal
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
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.creditCard}
            <span class="modal-title">Subscription & Security Credit Ledger</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnBillingClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <div id="billingSuccessMsg" style="display: none; background: var(--accent-emerald-subtle); border: 1px solid var(--accent-emerald); border-radius: var(--radius-md); padding: 10px; color: var(--accent-emerald); font-size: var(--text-xs); margin-bottom: 16px;"></div>

          <!-- Current Balance Card -->
          <div style="background: linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(168, 85, 247, 0.12)); border: 1px solid var(--accent-blue); border-radius: var(--radius-lg); padding: 16px 20px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-size: 11px; font-weight: 700; color: var(--accent-blue); text-transform: uppercase;">Available AI Credits</div>
              <div style="font-size: 28px; font-weight: 800;" id="billingAvailCredits">-- / --</div>
              <div style="font-size: 11px; color: var(--text-secondary);" id="billingPlanName">Plan: Pro Scholar</div>
            </div>
            <div style="text-align: right;">
              <span class="badge badge-emerald">🔒 Tamper-Proof HMAC-SHA256</span>
              <div style="font-size: 10px; color: var(--text-tertiary); margin-top: 4px;">Zero-Trust Server Validation</div>
            </div>
          </div>

          <!-- Pricing Tier Grid -->
          <h4 style="font-weight: 700; font-size: var(--text-sm); margin-bottom: 12px;">Upgrade Tier</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-bottom: 24px;">
            <!-- Free -->
            <div style="background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <h4 style="font-weight: 700; font-size: var(--text-sm);">Free Starter</h4>
                <div style="font-size: 18px; font-weight: 800; margin: 6px 0;">₹0</div>
                <ul style="list-style: none; font-size: 11px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 4px;">
                  <li>✓ 50 AI Credits / mo</li>
                  <li>✓ 5 Docs / mo</li>
                </ul>
              </div>
              <button class="btn" style="margin-top: 14px; font-size: 11px;" id="btnChooseFree">Free Plan</button>
            </div>

            <!-- Pro -->
            <div style="background: var(--bg-surface); border: 1px solid var(--accent-blue); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: var(--shadow-neon);">
              <div>
                <span class="badge badge-blue" style="font-size: 10px; margin-bottom: 4px;">Recommended</span>
                <h4 style="font-weight: 700; font-size: var(--text-sm);">Pro Scholar</h4>
                <div style="font-size: 18px; font-weight: 800; margin: 6px 0;">₹299 <span style="font-size: 10px; font-weight: 400; color: var(--text-tertiary);">/ mo</span></div>
                <ul style="list-style: none; font-size: 11px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 4px;">
                  <li>✓ 500 AI Credits / mo</li>
                  <li>✓ All 12 Output Modes</li>
                </ul>
              </div>
              <button class="btn btn-primary" style="margin-top: 14px; font-size: 11px;" id="btnChoosePro">
                💳 Pay & Upgrade to Pro (₹299)
              </button>
            </div>

            <!-- Pro+ -->
            <div style="background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <h4 style="font-weight: 700; font-size: var(--text-sm);">Pro+ Master</h4>
                <div style="font-size: 18px; font-weight: 800; margin: 6px 0;">₹599 <span style="font-size: 10px; font-weight: 400; color: var(--text-tertiary);">/ mo</span></div>
                <ul style="list-style: none; font-size: 11px; color: var(--text-secondary); display: flex; flex-direction: column; gap: 4px;">
                  <li>✓ 2,000 AI Credits / mo</li>
                  <li>✓ Priority GPU Cloud</li>
                </ul>
              </div>
              <button class="btn btn-primary" style="margin-top: 14px; font-size: 11px;" id="btnChooseProPlus">
                💳 Pay & Upgrade to Pro+ (₹599)
              </button>
            </div>
          </div>

          <!-- Cryptographic Audit Ledger Table -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <h4 style="font-weight: 700; font-size: var(--text-sm);">Audit Ledger & Transaction History</h4>
            <span style="font-size: 10px; color: var(--text-tertiary);">Verified by Backend Signature</span>
          </div>

          <div style="max-height: 180px; overflow-y: auto; background: var(--bg-input); border: 1px solid var(--border-default); border-radius: var(--radius-md);">
            <table style="width: 100%; border-collapse: collapse; font-size: 11px; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--border-subtle); color: var(--text-tertiary); background: var(--bg-surface);">
                  <th style="padding: 8px 12px;">Transaction</th>
                  <th style="padding: 8px 12px;">Action</th>
                  <th style="padding: 8px 12px;">Change</th>
                  <th style="padding: 8px 12px;">Balance</th>
                  <th style="padding: 8px 12px;">Timestamp</th>
                </tr>
              </thead>
              <tbody id="ledgerTableBody">
                <tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-tertiary);">Loading ledger...</td></tr>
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

    // Wire Real Checkout Payment Flow
    this.modalEl.querySelector('#btnChoosePro')?.addEventListener('click', () => {
      this.close();
      window.pdfForgeApp.checkoutModal.open('pro', async (verifyRes) => {
        this.open();
        const msg = this.modalEl.querySelector('#billingSuccessMsg');
        msg.textContent = `✓ ${verifyRes.message}`;
        msg.style.display = 'block';
        await this.loadLedgerAndUsage();
      });
    });

    this.modalEl.querySelector('#btnChooseProPlus')?.addEventListener('click', () => {
      this.close();
      window.pdfForgeApp.checkoutModal.open('pro_plus', async (verifyRes) => {
        this.open();
        const msg = this.modalEl.querySelector('#billingSuccessMsg');
        msg.textContent = `✓ ${verifyRes.message}`;
        msg.style.display = 'block';
        await this.loadLedgerAndUsage();
      });
    });
  }

  async open() {
    this.modalEl.style.display = 'flex';
    await this.loadLedgerAndUsage();
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  async loadLedgerAndUsage() {
    const credEl = this.modalEl.querySelector('#billingAvailCredits');
    const planEl = this.modalEl.querySelector('#billingPlanName');
    const tbody = this.modalEl.querySelector('#ledgerTableBody');

    try {
      const res = await APIClient.getUsage();
      credEl.textContent = `${res.usage.remainingCredits} / ${res.usage.totalCredits}`;
      planEl.textContent = `Plan: ${res.usage.plan.name}`;

      const ledgerRes = await APIClient.request('/usage/ledger');
      const transactions = ledgerRes.ledger || [];

      if (transactions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-tertiary);">No transactions recorded yet</td></tr>`;
        return;
      }

      tbody.innerHTML = transactions.map(tx => `
        <tr style="border-bottom: 1px solid var(--border-subtle);">
          <td style="padding: 8px 12px; font-family: var(--font-mono); color: var(--accent-blue);">${tx.id}</td>
          <td style="padding: 8px 12px; font-weight: 600;">${tx.actionType.replace('_', ' ')}</td>
          <td style="padding: 8px 12px; color: ${tx.creditsChanged < 0 ? 'var(--accent-rose)' : 'var(--accent-emerald)'}; font-weight: 700;">
            ${tx.creditsChanged > 0 ? '+' : ''}${tx.creditsChanged}
          </td>
          <td style="padding: 8px 12px; font-weight: 600;">${tx.balanceAfter}</td>
          <td style="padding: 8px 12px; color: var(--text-tertiary);">${new Date(tx.timestamp).toLocaleTimeString()}</td>
        </tr>
      `).join('');
    } catch (e) {
      tbody.innerHTML = `<tr><td colspan="5" style="padding: 12px; color: var(--accent-rose);">Failed to load audit ledger: ${e.message}</td></tr>`;
    }
  }
}
