/**
 * StudyPdfAI — Lo-Fi Study Audio Player Module
 * Ambient study music controller with persistent playback state and waveform visuals.
 */

export class LofiPlayer {
  constructor(container = document.body) {
    this.container = container;
    this.audio = null;
    this.buttonEl = null;
    this.isPlaying = false;
    this.audioSrc = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3';

    // Singleton check
    if (window._studypdfLofiPlayer) {
      return window._studypdfLofiPlayer;
    }
    window._studypdfLofiPlayer = this;

    this.init();
  }

  init() {
    if (document.getElementById('lofiGlobalPlayerPill')) return;

    // Create Audio Element
    this.audio = document.createElement('audio');
    this.audio.id = 'lofiGlobalAudio';
    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.audio.src = this.audioSrc;
    document.body.appendChild(this.audio);

    // Create Fixed Glass Pill Button
    this.buttonEl = document.createElement('button');
    this.buttonEl.id = 'lofiGlobalPlayerPill';
    this.buttonEl.className = 'lofi-pill-player';
    this.buttonEl.setAttribute('aria-label', 'Toggle Lo-Fi Study Music');
    this.buttonEl.title = 'Lo-Fi Study Radio (Space to toggle)';
    this.buttonEl.tabIndex = 0;

    this.buttonEl.innerHTML = `
      <div class="lofi-play-btn" id="lofiPlayBtnIcon">
        <svg viewBox="0 0 24 24" id="lofiPlaySvg"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <svg viewBox="0 0 24 24" id="lofiPauseSvg" style="display:none;"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
      </div>
      <div style="display: flex; flex-direction: column; text-align: left; line-height: 1.2;">
        <span style="font-size: 11px; font-weight: 700; color: #FFFFFF;">Lo-Fi Radio</span>
        <span style="font-size: 9.5px; color: var(--text-secondary);" id="lofiStatusLabel">Click to Play</span>
      </div>
      <div class="lofi-waveform">
        <div class="lofi-wave-bar"></div>
        <div class="lofi-wave-bar"></div>
        <div class="lofi-wave-bar"></div>
        <div class="lofi-wave-bar"></div>
      </div>
    `;

    document.body.appendChild(this.buttonEl);
    this.bindEvents();

    // Restore persistent playback state if previously enabled
    const savedState = localStorage.getItem('studypdf_lofi_playing');
    if (savedState === 'true') {
      // Auto-play on subsequent visits (handled safely on user interaction if autoplay blocked)
      const tryAutoPlay = () => {
        this.play();
        window.removeEventListener('click', tryAutoPlay);
        window.removeEventListener('keydown', tryAutoPlay);
      };
      window.addEventListener('click', tryAutoPlay, { once: true });
      window.addEventListener('keydown', tryAutoPlay, { once: true });
    }
  }

  bindEvents() {
    this.buttonEl.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    this.buttonEl.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        this.toggle();
      }
    });
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    if (!this.audio) return;
    this.audio.play().then(() => {
      this.isPlaying = true;
      localStorage.setItem('studypdf_lofi_playing', 'true');
      this.updateUI();
    }).catch(err => {
      console.warn('[LofiPlayer] Autoplay prevented by browser:', err.message);
    });
  }

  pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
    localStorage.setItem('studypdf_lofi_playing', 'false');
    this.updateUI();
  }

  updateUI() {
    if (!this.buttonEl) return;
    const playSvg = this.buttonEl.querySelector('#lofiPlaySvg');
    const pauseSvg = this.buttonEl.querySelector('#lofiPauseSvg');
    const statusLabel = this.buttonEl.querySelector('#lofiStatusLabel');

    if (this.isPlaying) {
      this.buttonEl.classList.add('playing');
      if (playSvg) playSvg.style.display = 'none';
      if (pauseSvg) pauseSvg.style.display = 'block';
      if (statusLabel) statusLabel.textContent = 'Playing • 24/7';
    } else {
      this.buttonEl.classList.remove('playing');
      if (playSvg) playSvg.style.display = 'block';
      if (pauseSvg) pauseSvg.style.display = 'none';
      if (statusLabel) statusLabel.textContent = 'Paused';
    }
  }
}
