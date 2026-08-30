/**
 * StudyPdfAI — Pomodoro Focus Engine & Synthesized Ambient Audio Generator
 * Built with Web Audio API (Zero external MP3 dependencies)
 * Features:
 * - 25m Focus / 50m Deep Work / 5m Break / 15m Long Break
 * - Procedural Ambient Soundscapes: 🌧️ Gentle Rain, ☕ Library Brown Noise, 🧠 40Hz Alpha Waves, 🪵 Campfire
 */

import { Icons } from '../core/icons.js';

export class FocusTimer {
  constructor() {
    this.totalSeconds = 25 * 60;
    this.remainingSeconds = 25 * 60;
    this.isRunning = false;
    this.timerInterval = null;
    this.activeMode = 'pomodoro'; // 'pomodoro' | 'deep' | 'shortBreak' | 'longBreak'
    
    // Audio engine state
    this.audioCtx = null;
    this.activeSoundNode = null;
    this.gainNode = null;
    this.currentSoundType = 'none'; // 'none' | 'rain' | 'brown' | 'binaural' | 'fire'
    this.soundVolume = 0.4;

    this.widgetEl = null;
    this.isExpanded = false;

    this.createDOM();
  }

  createDOM() {
    this.widgetEl = document.createElement('div');
    this.widgetEl.id = 'studyFocusTimerWidget';
    this.widgetEl.className = 'focus-timer-widget';
    this.widgetEl.innerHTML = `
      <!-- Collapsed Pill Trigger -->
      <div class="focus-pill-trigger" id="focusPillTrigger" title="Open Focus Session and Ambient Soundscapes">
        <span style="font-size: 14px;">⏳</span>
        <span class="font-mono font-bold" id="pillTimeDisplay">25:00</span>
        <span class="focus-pulse-dot" id="pillPulseDot"></span>
      </div>

      <!-- Expanded Panel -->
      <div class="focus-timer-panel" id="focusTimerPanel" style="display: none;">
        <div class="focus-panel-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 16px;">⏱️</span>
            <span class="font-display" style="font-weight: 700; font-size: 13.5px; color: var(--ink-primary);">Study Focus Session</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnCloseFocusPanel" style="padding: 2px 6px; font-size: 11px;">✕</button>
        </div>

        <div class="focus-panel-body">
          <!-- Session Type Tabs -->
          <div class="focus-mode-tabs">
            <button class="focus-mode-btn active" data-mode="pomodoro">25m Focus</button>
            <button class="focus-mode-btn" data-mode="deep">50m Deep</button>
            <button class="focus-mode-btn" data-mode="shortBreak">5m Break</button>
            <button class="focus-mode-btn" data-mode="longBreak">15m Rest</button>
          </div>

          <!-- Big Countdown Display -->
          <div class="focus-countdown-wrap">
            <div class="font-mono focus-countdown-time" id="focusCountdownText">25:00</div>
            <div class="font-label" id="focusSessionStatus" style="color: var(--accent-ember); margin-top: 4px;">READY TO FOCUS</div>
          </div>

          <!-- Play/Pause Controls -->
          <div class="focus-controls-row">
            <button class="btn btn-primary" id="btnToggleFocusTimer" style="flex: 1; padding: 8px 16px; font-size: 13px;">
              ▶ Start Session
            </button>
            <button class="btn btn-ghost" id="btnResetFocusTimer" title="Reset Timer" style="padding: 8px 12px;">
              ↻
            </button>
          </div>

          <!-- Ambient Sound Generator Section -->
          <div class="focus-sound-section">
            <div class="font-label" style="margin-bottom: 8px; color: var(--ink-muted); display: flex; justify-content: space-between;">
              <span>🎧 AMBIENT SOUND GENERATOR</span>
              <span id="activeSoundLabel" style="color: var(--accent-ember);">OFF</span>
            </div>

            <div class="sound-preset-grid">
              <button class="sound-preset-btn active" data-sound="none">🔇 Off</button>
              <button class="sound-preset-btn" data-sound="rain">🌧️ Rain</button>
              <button class="sound-preset-btn" data-sound="brown">☕ Library</button>
              <button class="sound-preset-btn" data-sound="binaural">🧠 Alpha</button>
              <button class="sound-preset-btn" data-sound="fire">🪵 Fire</button>
            </div>

            <div style="display: flex; align-items: center; gap: 8px; margin-top: 10px;">
              <span style="font-size: 11px; color: var(--ink-faint);">🔈</span>
              <input type="range" min="0" max="1" step="0.05" value="0.4" id="soundVolSlider" style="flex: 1; accent-color: var(--accent-ember); height: 4px; cursor: pointer;">
              <span style="font-size: 11px; color: var(--ink-faint);">🔊</span>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.widgetEl);
    this.bindEvents();
  }

  bindEvents() {
    const trigger = this.widgetEl.querySelector('#focusPillTrigger');
    const panel = this.widgetEl.querySelector('#focusTimerPanel');
    const closeBtn = this.widgetEl.querySelector('#btnCloseFocusPanel');

    trigger.addEventListener('click', () => {
      this.isExpanded = !this.isExpanded;
      panel.style.display = this.isExpanded ? 'block' : 'none';
    });

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isExpanded = false;
      panel.style.display = 'none';
    });

    // Mode tabs
    this.widgetEl.querySelectorAll('.focus-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        this.setMode(mode);
        this.widgetEl.querySelectorAll('.focus-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Start/Pause
    const toggleBtn = this.widgetEl.querySelector('#btnToggleFocusTimer');
    toggleBtn.addEventListener('click', () => this.toggleTimer());

    // Reset
    const resetBtn = this.widgetEl.querySelector('#btnResetFocusTimer');
    resetBtn.addEventListener('click', () => this.resetTimer());

    // Ambient Sound presets
    this.widgetEl.querySelectorAll('.sound-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sound = btn.dataset.sound;
        this.setAmbientSound(sound);
        this.widgetEl.querySelectorAll('.sound-preset-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Volume Slider
    const volSlider = this.widgetEl.querySelector('#soundVolSlider');
    volSlider.addEventListener('input', (e) => {
      this.soundVolume = parseFloat(e.target.value);
      if (this.gainNode && this.audioCtx) {
        this.gainNode.gain.setValueAtTime(this.soundVolume, this.audioCtx.currentTime);
      }
    });
  }

  setMode(mode) {
    this.activeMode = mode;
    if (this.isRunning) this.pauseTimer();

    if (mode === 'pomodoro') this.totalSeconds = 25 * 60;
    else if (mode === 'deep') this.totalSeconds = 50 * 60;
    else if (mode === 'shortBreak') this.totalSeconds = 5 * 60;
    else if (mode === 'longBreak') this.totalSeconds = 15 * 60;

    this.remainingSeconds = this.totalSeconds;
    this.updateDisplay();

    const statusEl = this.widgetEl.querySelector('#focusSessionStatus');
    if (statusEl) {
      statusEl.textContent = mode.includes('Break') || mode.includes('Rest') ? 'REST & RECHARGE' : 'READY TO FOCUS';
      statusEl.style.color = mode.includes('Break') ? 'var(--mastery-strong)' : 'var(--accent-ember)';
    }
  }

  toggleTimer() {
    if (this.isRunning) {
      this.pauseTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    this.isRunning = true;
    const toggleBtn = this.widgetEl.querySelector('#btnToggleFocusTimer');
    if (toggleBtn) {
      toggleBtn.textContent = '⏸ Pause';
      toggleBtn.classList.remove('btn-primary');
      toggleBtn.classList.add('btn-ghost');
    }

    const pulse = this.widgetEl.querySelector('#pillPulseDot');
    if (pulse) pulse.classList.add('active');

    const statusEl = this.widgetEl.querySelector('#focusSessionStatus');
    if (statusEl) statusEl.textContent = 'FOCUS SESSION IN PROGRESS';

    this.timerInterval = setInterval(() => {
      if (this.remainingSeconds > 0) {
        this.remainingSeconds--;
        this.updateDisplay();
      } else {
        this.onTimerComplete();
      }
    }, 1000);
  }

  pauseTimer() {
    this.isRunning = false;
    if (this.timerInterval) clearInterval(this.timerInterval);

    const toggleBtn = this.widgetEl.querySelector('#btnToggleFocusTimer');
    if (toggleBtn) {
      toggleBtn.textContent = '▶ Resume';
      toggleBtn.classList.remove('btn-ghost');
      toggleBtn.classList.add('btn-primary');
    }

    const pulse = this.widgetEl.querySelector('#pillPulseDot');
    if (pulse) pulse.classList.remove('active');

    const statusEl = this.widgetEl.querySelector('#focusSessionStatus');
    if (statusEl) statusEl.textContent = 'PAUSED';
  }

  resetTimer() {
    this.pauseTimer();
    this.remainingSeconds = this.totalSeconds;
    this.updateDisplay();

    const toggleBtn = this.widgetEl.querySelector('#btnToggleFocusTimer');
    if (toggleBtn) toggleBtn.textContent = '▶ Start Session';

    const statusEl = this.widgetEl.querySelector('#focusSessionStatus');
    if (statusEl) statusEl.textContent = 'READY TO FOCUS';
  }

  updateDisplay() {
    const mins = Math.floor(this.remainingSeconds / 60);
    const secs = this.remainingSeconds % 60;
    const formatted = (mins < 10 ? '0' + mins : mins) + ':' + (secs < 10 ? '0' + secs : secs);

    const pillTime = this.widgetEl.querySelector('#pillTimeDisplay');
    const panelTime = this.widgetEl.querySelector('#focusCountdownText');

    if (pillTime) pillTime.textContent = formatted;
    if (panelTime) panelTime.textContent = formatted;
  }

  onTimerComplete() {
    this.pauseTimer();
    this.playChime();
    alert('🎉 Focus Session Completed! Take a well-deserved break or start your next study milestone.');
    this.setMode('shortBreak');
  }

  playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {}
  }

  initAudioContext() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      this.gainNode = this.audioCtx.createGain();
      this.gainNode.gain.setValueAtTime(this.soundVolume, this.audioCtx.currentTime);
      this.gainNode.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  stopAmbientSound() {
    if (this.activeSoundNode) {
      try {
        if (this.activeSoundNode.stop) this.activeSoundNode.stop();
        if (this.activeSoundNode.disconnect) this.activeSoundNode.disconnect();
      } catch (e) {}
      this.activeSoundNode = null;
    }
    this.currentSoundType = 'none';
    const label = this.widgetEl.querySelector('#activeSoundLabel');
    if (label) label.textContent = 'OFF';
  }

  setAmbientSound(type) {
    this.stopAmbientSound();
    if (type === 'none') return;

    this.initAudioContext();
    this.currentSoundType = type;

    const label = this.widgetEl.querySelector('#activeSoundLabel');
    if (label) label.textContent = type.toUpperCase();

    if (type === 'rain') {
      const bufferSize = this.audioCtx.sampleRate * 2;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        data[i] = (b0 + b1 + b2) * 0.15;
      }
      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.audioCtx.currentTime);

      noise.connect(filter);
      filter.connect(this.gainNode);
      noise.start();
      this.activeSoundNode = noise;

    } else if (type === 'brown') {
      const bufferSize = this.audioCtx.sampleRate * 2;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }
      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      noise.connect(this.gainNode);
      noise.start();
      this.activeSoundNode = noise;

    } else if (type === 'binaural') {
      const osc1 = this.audioCtx.createOscillator();
      const osc2 = this.audioCtx.createOscillator();
      osc1.frequency.setValueAtTime(200, this.audioCtx.currentTime);
      osc2.frequency.setValueAtTime(240, this.audioCtx.currentTime);
      osc1.type = 'sine';
      osc2.type = 'sine';

      const merger = this.audioCtx.createChannelMerger(2);
      osc1.connect(merger, 0, 0);
      osc2.connect(merger, 0, 1);
      merger.connect(this.gainNode);

      osc1.start();
      osc2.start();
      this.activeSoundNode = {
        stop: () => { osc1.stop(); osc2.stop(); },
        disconnect: () => { osc1.disconnect(); osc2.disconnect(); merger.disconnect(); }
      };

    } else if (type === 'fire') {
      const bufferSize = this.audioCtx.sampleRate * 2;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const r = Math.random();
        data[i] = r > 0.992 ? (Math.random() * 2 - 1) * 0.8 : (Math.random() * 2 - 1) * 0.03;
      }
      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      noise.connect(this.gainNode);
      noise.start();
      this.activeSoundNode = noise;
    }
  }
}
