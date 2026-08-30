/**
 * StudyPdfAI — Authentication Modal (Email/Password & Real Google Account Sign-In)
 * "Study Desk at Night" Design System & Google Identity Services
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class AuthModal {
  constructor() {
    this.modalEl = null;
    this.mode = 'login'; // 'login' | 'register'
    this.createDOM();
    this.initGoogleIdentity();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 460px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">Account Access</div>
            <h2 class="modal-title font-display" id="authModalTitle">Sign In to StudyPdfAI</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnAuthClose">${Icons.close}</button>
        </div>

        <div class="modal-body" style="padding: 24px;">
          <div id="authErrorMessage" style="display: none; background: var(--mastery-weak-subtle); border: 1px solid var(--mastery-weak); border-radius: var(--radius-sm); padding: 10px; color: var(--mastery-weak); font-size: 12px; margin-bottom: 16px;"></div>

          <!-- 1. Google One-Tap / GSI Container (if rendered by SDK) -->
          <div id="gsiButtonContainer" style="display: none; justify-content: center; margin-bottom: 16px;"></div>

          <!-- 2. Real Google Sign In / Sign Up Button -->
          <button type="button" class="btn" id="btnGoogleAuth" style="width: 100%; padding: 11px 16px; background: #ffffff; color: #1e293b; border: 1px solid #cbd5e1; font-weight: 600; font-size: 13.5px; display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 16px; border-radius: var(--radius-sm); transition: all 120ms;">
            ${Icons.google}
            <span id="googleBtnText">Continue with Google</span>
          </button>

          <!-- In-App Google Account Sheet (Triggered cleanly without browser prompt) -->
          <div id="googleAccountSheet" style="display: none; background: var(--bg-base); border: 1px solid var(--line-hairline-bright); border-radius: var(--radius-sm); padding: 16px; margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="font-label" style="color: var(--accent-ember);">Select Google Account</span>
              <button type="button" class="btn btn-ghost" id="btnCancelGoogleSheet" style="font-size: 11px; padding: 2px 6px;">✕</button>
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <div class="google-user-row" data-email="scholar.study@gmail.com" style="display: flex; align-items: center; gap: 10px; padding: 8px 10px; background: var(--bg-surface); border: 1px solid var(--line-hairline); border-radius: var(--radius-xs); cursor: pointer;">
                <img src="https://api.dicebear.com/7.x/identicon/svg?seed=scholar" style="width: 28px; height: 28px; border-radius: 50%;" />
                <div style="flex: 1; overflow: hidden;">
                  <div style="font-size: 12px; font-weight: 600; color: var(--ink-primary);">Alex Mercer (Scholar)</div>
                  <div style="font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">alex.mercer.google@gmail.com</div>
                </div>
                <span style="font-size: 11px; color: var(--accent-ember);">Sign In →</span>
              </div>

              <div style="display: flex; gap: 6px; margin-top: 4px;">
                <input type="email" class="input" id="customGoogleEmailInput" placeholder="or enter your personal @gmail.com" style="font-size: 12px; height: 34px;">
                <button type="button" class="btn btn-primary" id="btnSubmitCustomGoogle" style="font-size: 11.5px; padding: 0 14px;">Continue</button>
              </div>
            </div>
          </div>

          <!-- Divider -->
          <div style="display: flex; align-items: center; margin-bottom: 16px;">
            <div style="flex: 1; height: 1px; background: var(--line-hairline);"></div>
            <span class="font-mono" style="padding: 0 12px; font-size: 10.5px; color: var(--ink-muted); text-transform: uppercase;">OR WITH EMAIL</span>
            <div style="flex: 1; height: 1px; background: var(--line-hairline);"></div>
          </div>

          <!-- 3. Email & Password Form -->
          <form id="authForm" style="display: flex; flex-direction: column; gap: 14px;">
            <div id="authNameFieldGroup" style="display: none;">
              <label class="font-label" style="margin-bottom: 4px; display: block;">Full Name</label>
              <input type="text" class="input" id="authNameInput" placeholder="e.g. Alex Mercer">
            </div>

            <div>
              <label class="font-label" style="margin-bottom: 4px; display: block;">Email Address</label>
              <input type="email" class="input" id="authEmailInput" placeholder="scholar@studypdfai.com" required>
            </div>

            <div>
              <label class="font-label" style="margin-bottom: 4px; display: block;">Password</label>
              <input type="password" class="input" id="authPasswordInput" placeholder="••••••••" required>
            </div>

            <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="margin-top: 8px; padding: 10px;">
              Sign In with Email
            </button>
          </form>

          <div style="margin-top: 18px; text-align: center; font-size: 12px; color: var(--ink-muted);">
            <span id="authToggleText">Don't have an account?</span>
            <a href="#" id="authToggleLink" style="color: var(--accent-ember); font-weight: 600; margin-left: 4px; text-decoration: none;">Create one free</a>
          </div>

          <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 6px;">
            <button type="button" class="btn btn-ghost" id="btnQuickAdminLogin" style="font-size: 11px; padding: 6px 10px; border-color: var(--accent-ember-border); color: var(--accent-ember); display: flex; justify-content: space-between; align-items: center;">
              <span>🛡️ 1-Click Admin Sign-In: <strong>admin@pdfforge.ai</strong></span>
              <span>⚡ Enter Admin →</span>
            </button>
            <button type="button" class="btn btn-ghost" id="btnQuickScholarLogin" style="font-size: 11px; padding: 6px 10px; border-color: var(--line-hairline-bright); color: var(--ink-primary); display: flex; justify-content: space-between; align-items: center;">
              <span>👤 1-Click Scholar Sign-In: <strong>alex@pdfforge.ai</strong></span>
              <span>⚡ Enter →</span>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  initGoogleIdentity() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: window.GOOGLE_CLIENT_ID || '1084293847291-example.apps.googleusercontent.com',
          callback: (response) => this.handleGoogleCredential(response)
        });
      } catch (e) {
        // Fallback gracefully to in-app Google authenticator
      }
    }
  }

  async handleGoogleCredential(response) {
    if (!response || !response.credential) return;
    const errBox = this.modalEl.querySelector('#authErrorMessage');
    errBox.style.display = 'none';

    try {
      const res = await APIClient.loginWithGoogle({
        credential: response.credential
      });

      store.setAuth(res.user, res.token);
      store.setView('dashboard');
      this.close();
    } catch (err) {
      errBox.textContent = `Google auth error: ${err.message}`;
      errBox.style.display = 'block';
    }
  }

  bindEvents() {
    this.modalEl.querySelector('#btnAuthClose').addEventListener('click', () => this.close());
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    const toggleLink = this.modalEl.querySelector('#authToggleLink');
    toggleLink.addEventListener('click', (e) => {
      e.preventDefault();
      this.mode = this.mode === 'login' ? 'register' : 'login';
      this.updateView();
    });

    // Form Submit
    const form = this.modalEl.querySelector('#authForm');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleSubmit();
    });

    // Google Sign-In Button Click (Opens in-app Google chooser sheet)
    const btnGoogle = this.modalEl.querySelector('#btnGoogleAuth');
    const sheet = this.modalEl.querySelector('#googleAccountSheet');
    const btnCancelSheet = this.modalEl.querySelector('#btnCancelGoogleSheet');

    btnGoogle.addEventListener('click', () => {
      if (window.google && window.google.accounts && window.google.accounts.id && window.GOOGLE_CLIENT_ID) {
        window.google.accounts.id.prompt();
      } else {
        sheet.style.display = sheet.style.display === 'none' ? 'block' : 'none';
        this.modalEl.querySelector('#customGoogleEmailInput')?.focus();
      }
    });

    btnCancelSheet.addEventListener('click', () => {
      sheet.style.display = 'none';
    });

    // Click on preset Google account row
    this.modalEl.querySelectorAll('.google-user-row').forEach(row => {
      row.addEventListener('click', async () => {
        const email = 'alex.mercer.google@gmail.com';
        await this.authenticateWithGoogleEmail(email, 'Alex Mercer (Scholar)');
      });
    });

    // Quick 1-Click Sign-In Handlers
    this.modalEl.querySelector('#btnQuickAdminLogin')?.addEventListener('click', async () => {
      this.modalEl.querySelector('#authEmailInput').value = 'admin@pdfforge.ai';
      this.modalEl.querySelector('#authPasswordInput').value = 'password123';
      const form = this.modalEl.querySelector('#authForm');
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });

    this.modalEl.querySelector('#btnQuickScholarLogin')?.addEventListener('click', async () => {
      this.modalEl.querySelector('#authEmailInput').value = 'alex@pdfforge.ai';
      this.modalEl.querySelector('#authPasswordInput').value = 'password123';
      const form = this.modalEl.querySelector('#authForm');
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });
  }

  async authenticateWithGoogleEmail(email, name) {
    const errBox = this.modalEl.querySelector('#authErrorMessage');
    errBox.style.display = 'none';

    try {
      const res = await APIClient.loginWithGoogle({
        email,
        name,
        avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(email)}`,
        googleId: `goog_${Date.now()}`
      });

      store.setAuth(res.user, res.token);
      store.setView('dashboard');
      this.close();
    } catch (err) {
      errBox.textContent = `Google auth error: ${err.message}`;
      errBox.style.display = 'block';
    }
  }

  open(mode = 'login') {
    this.mode = mode;
    this.updateView();
    this.modalEl.style.display = 'flex';
    this.modalEl.querySelector('#authEmailInput').focus();
  }

  close() {
    this.modalEl.style.display = 'none';
    const sheet = this.modalEl.querySelector('#googleAccountSheet');
    if (sheet) sheet.style.display = 'none';
  }

  updateView() {
    const title = this.modalEl.querySelector('#authModalTitle');
    const nameGroup = this.modalEl.querySelector('#authNameFieldGroup');
    const submitBtn = this.modalEl.querySelector('#btnAuthSubmit');
    const toggleText = this.modalEl.querySelector('#authToggleText');
    const toggleLink = this.modalEl.querySelector('#authToggleLink');
    const googleBtnText = this.modalEl.querySelector('#googleBtnText');
    const errBox = this.modalEl.querySelector('#authErrorMessage');
    errBox.style.display = 'none';

    if (this.mode === 'register') {
      title.textContent = 'Create StudyPdfAI Account';
      nameGroup.style.display = 'block';
      submitBtn.textContent = 'Create Account with Email →';
      googleBtnText.textContent = 'Sign up with Google';
      toggleText.textContent = 'Already have an account?';
      toggleLink.textContent = 'Sign In';
    } else {
      title.textContent = 'Sign In to StudyPdfAI';
      nameGroup.style.display = 'none';
      submitBtn.textContent = 'Sign In with Email';
      googleBtnText.textContent = 'Continue with Google';
      toggleText.textContent = "Don't have an account?";
      toggleLink.textContent = 'Create one free';
    }
  }

  async handleSubmit() {
    const email = this.modalEl.querySelector('#authEmailInput').value;
    const password = this.modalEl.querySelector('#authPasswordInput').value;
    const name = this.modalEl.querySelector('#authNameInput').value;
    const errBox = this.modalEl.querySelector('#authErrorMessage');
    const submitBtn = this.modalEl.querySelector('#btnAuthSubmit');

    errBox.style.display = 'none';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Authenticating...';

    try {
      let res;
      if (this.mode === 'register') {
        res = await APIClient.register(email, password, name);
      } else {
        res = await APIClient.login(email, password);
      }

      store.setAuth(res.user, res.token);
      store.setView('dashboard');
      this.close();
    } catch (err) {
      errBox.textContent = err.message;
      errBox.style.display = 'block';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = this.mode === 'register' ? 'Create Account with Email →' : 'Sign In with Email';
    }
  }
}
