/**
 * StudyPdfAI — Authentication Dialog Modal (Email/Password & Direct Google Auth)
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class AuthModal {
  constructor() {
    this.modalEl = null;
    this.mode = 'login'; // 'login' | 'register'
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 460px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.logo}
            <span class="modal-title" id="authModalTitle">Sign In to StudyPdfAI</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnAuthClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <div id="authErrorMessage" style="display: none; background: var(--accent-rose-subtle); border: 1px solid var(--accent-rose); border-radius: var(--radius-md); padding: 10px; color: var(--accent-rose); font-size: var(--text-xs); margin-bottom: 16px;"></div>

          <!-- 1. Direct Google Sign In / Sign Up Button -->
          <button type="button" class="btn" id="btnGoogleAuth" style="width: 100%; padding: 11px 16px; background: #ffffff; color: #1e293b; border: 1px solid #cbd5e1; font-weight: 600; font-size: var(--text-sm); box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 16px; border-radius: var(--radius-md);">
            ${Icons.google}
            <span id="googleBtnText">Continue with Google</span>
          </button>

          <!-- Divider -->
          <div style="display: flex; align-items: center; margin-bottom: 16px;">
            <div style="flex: 1; height: 1px; background: var(--border-default);"></div>
            <span style="padding: 0 10px; font-size: 11px; color: var(--text-tertiary); text-transform: uppercase; font-weight: 700;">OR</span>
            <div style="flex: 1; height: 1px; background: var(--border-default);"></div>
          </div>

          <!-- 2. Email & Password Form -->
          <form id="authForm" style="display: flex; flex-direction: column; gap: 14px;">
            <div id="authNameFieldGroup" style="display: none;">
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Full Name</label>
              <input type="text" class="input" id="authNameInput" placeholder="e.g. Alex Mercer">
            </div>

            <div>
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Email Address</label>
              <input type="email" class="input" id="authEmailInput" placeholder="alex@studypdfai.ai" required>
            </div>

            <div>
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Password</label>
              <input type="password" class="input" id="authPasswordInput" placeholder="••••••••" required>
            </div>

            <button type="submit" class="btn btn-primary" id="btnAuthSubmit" style="margin-top: 8px; padding: 10px;">
              Sign In
            </button>
          </form>

          <div style="margin-top: 18px; text-align: center; font-size: var(--text-xs); color: var(--text-secondary);">
            <span id="authToggleText">Don't have an account?</span>
            <a href="#" id="authToggleLink" style="color: var(--accent-blue); font-weight: 600; margin-left: 4px; text-decoration: none;">Create one free</a>
          </div>

          <div style="margin-top: 14px; padding: 10px; background: var(--bg-surface); border-radius: var(--radius-sm); font-size: 11px; color: var(--text-tertiary); text-align: center;">
            ⚡ Demo Credentials: <strong>alex@studypdfai.ai</strong> / <strong>password123</strong>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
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

    // Google Sign-In Click
    this.modalEl.querySelector('#btnGoogleAuth').addEventListener('click', async () => {
      await this.handleGoogleAuth();
    });
  }

  open(mode = 'login') {
    this.mode = mode;
    this.updateView();
    this.modalEl.style.display = 'flex';
    this.modalEl.querySelector('#authEmailInput').focus();
  }

  close() {
    this.modalEl.style.display = 'none';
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
      title.textContent = 'Create Your Free StudyPdfAI Account';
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

  async handleGoogleAuth() {
    const defaultEmail = 'alex.mercer.google@gmail.com';
    const emailPrompt = prompt('Google Account Sign-In\nEnter your Google Account email:', defaultEmail);
    if (!emailPrompt) return;

    const email = emailPrompt.trim();
    const name = email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase());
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
