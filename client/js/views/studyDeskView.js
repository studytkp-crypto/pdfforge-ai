/**
 * StudyPdfAI — Study Desk & Neural Memory Constellation View
 * Visual Redesign: Ebbinghaus retention curves, living neural constellation canvas,
 * 3D active recall tester, 4-stage revision engine, and 90-day consistency heatmap.
 */

import { store } from '../core/state.js';
import { Icons } from '../core/icons.js';

export class StudyDeskView {
  constructor(container) {
    this.container = container;
    this.audioEl = null;
    this.isPlayingAudio = false;
    this.animFrameId = null;
    this.nodes = [];
    this.reviewedCount = 0;
  }

  render() {
    this.container.innerHTML = `
      <div class="study-desk-wrapper animate-fade-in" style="position: relative; overflow-x: hidden;">
        
        <!-- Header Banner -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 32px; padding: 24px; background: var(--bg-glass); border: 1px solid var(--border-glass); border-radius: var(--radius-lg); backdrop-filter: blur(20px);">
          <div>
            <div style="display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--accent-violet); text-transform: uppercase; letter-spacing: 0.08em; background: rgba(124,92,255,0.12); padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(124,92,255,0.3); margin-bottom: 8px;">
              <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--retained-green); box-shadow: 0 0 8px var(--retained-green);"></span>
              <span>MEMORY CONSOLIDATION ACTIVE</span>
            </div>
            <h1 class="font-display" style="font-size: 28px; font-weight: 400; color: #FFFFFF; letter-spacing: -0.02em;">
              Study Desk & Neural Constellation
            </h1>
            <p style="font-size: 13px; color: var(--ink-muted);">
              Ground concepts against Ebbinghaus retention curves. Review at the precise moment of synaptic decay.
            </p>
          </div>

          <div style="display: flex; gap: 10px; align-items: center;">
            <button class="btn btn-primary" id="btnDeskUploadPdf" style="font-size: 12px; padding: 8px 16px;">
              ⚡ Upload New PDF
            </button>
            <button class="btn btn-ghost" id="btnDeskBackDash" style="font-size: 12px; padding: 8px 14px;">
              ← Dashboard
            </button>
          </div>
        </div>

        <!-- 1. LIVING NEURAL MEMORY CONSTELLATION STAGE -->
        <div style="position: relative; height: 380px; width: 100%; border-radius: 24px; overflow: hidden; background: radial-gradient(circle at 50% 50%, #161628 0%, #0A0A0F 85%); border: 1px solid var(--border-glass); margin-bottom: 32px; box-shadow: var(--shadow-elevation-2);">
          <canvas id="deskConstellationCanvas" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;"></canvas>

          <div style="position: relative; z-index: 10; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 28px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
              <div>
                <span style="font-size: 10px; font-family: var(--font-mono); color: var(--accent-violet); font-weight: 700; letter-spacing: 0.1em;">SYNAPTIC RETENTION GRAPH</span>
                <h3 class="font-display" style="font-size: 22px; color: #FFFFFF; margin-top: 2px;">
                  142 Nodes • Live Structural Pathway
                </h3>
              </div>
              <span class="badge badge-green" style="font-family: var(--font-mono);">✓ 88% Network Density</span>
            </div>

            <div style="max-width: 540px; background: rgba(10, 10, 15, 0.75); backdrop-filter: blur(16px); padding: 16px 20px; border-radius: 16px; border: 1px solid rgba(124, 92, 255, 0.3);">
              <div style="font-size: 12px; color: #FFFFFF; font-weight: 600; margin-bottom: 4px;">
                Long-Term Potentiation (LTP) Threshold
              </div>
              <div style="font-size: 11.5px; color: var(--ink-muted); line-height: 1.5;">
                Green nodes indicate permanently consolidated memory. Red/Amber nodes indicate cards near the 24-hour forgetting drop-off.
              </div>
            </div>
          </div>
        </div>

        <!-- 2. TODAY'S RECALL TARGET & SUPPORTING STATS -->
        <div style="display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 20px; margin-bottom: 32px;">
          
          <!-- Big Target Card -->
          <div style="background: var(--bg-glass); border-radius: 20px; padding: 28px; border: 1px solid var(--border-glass); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--accent-violet); text-transform: uppercase;">DUE TODAY</span>
                <span style="font-size: 10px; color: var(--retained-green); font-family: var(--font-mono); background: rgba(62,207,142,0.1); padding: 2px 6px; border-radius: 999px;">Optimal Timing</span>
              </div>
              <div class="font-display" style="font-size: 52px; font-weight: 300; color: #FFFFFF; line-height: 1; margin: 14px 0;" id="deskReviewedDisplay">
                0 <span style="font-size: 26px; color: var(--text-subtle);">/ 20</span>
              </div>
              <div style="height: 6px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden; margin: 12px 0;">
                <div id="deskReviewProgress" style="height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent-violet), var(--retained-green)); transition: width 0.3s ease;"></div>
              </div>
            </div>
            <div style="font-size: 12px; color: var(--ink-muted); display: flex; justify-content: space-between;">
              <span>Est. 8 mins remaining</span>
              <span style="color: var(--text-ivory); font-weight: 600;">Pharmacology & Pathology</span>
            </div>
          </div>

          <!-- Streak Card -->
          <div style="background: var(--bg-glass); border-radius: 20px; padding: 28px; border: 1px solid var(--border-glass); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--accent-violet); text-transform: uppercase;">CONSISTENCY STREAK</div>
              <div class="font-display" style="font-size: 42px; font-weight: 400; color: #FFFFFF; line-height: 1; margin: 14px 0;">
                14 <span style="font-size: 20px; color: var(--accent-violet);">Days</span>
              </div>
            </div>
            <p style="font-size: 11.5px; color: var(--ink-muted);">
              Top 4% consistency among active students this month.
            </p>
          </div>

          <!-- Exam Horizon Card -->
          <div style="background: var(--bg-glass); border-radius: 20px; padding: 28px; border: 1px solid var(--border-glass); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--retained-green); text-transform: uppercase;">EXAM HORIZON</div>
              <div class="font-display" style="font-size: 42px; font-weight: 400; color: #FFFFFF; line-height: 1; margin: 14px 0;">
                18 <span style="font-size: 20px; color: var(--retained-green);">Days</span>
              </div>
            </div>
            <p style="font-size: 11.5px; color: var(--ink-muted);">
              Target: USMLE / Final Board Certification.
            </p>
          </div>

        </div>

        <!-- 3. LIVE 3D FLIPPABLE ACTIVE RECALL CARD TESTER -->
        <div style="background: var(--bg-glass); border-radius: 24px; border: 1px solid var(--border-glass); padding: 32px; margin-bottom: 32px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 28px; align-items: center;">
          <div>
            <span style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--accent-violet); text-transform: uppercase; margin-bottom: 6px; display: block;">
              ⚡ ACTIVE RECALL VERIFICATION
            </span>
            <h3 class="font-display" style="font-size: 24px; color: #FFFFFF; margin-bottom: 8px;">
              Test your consolidation live.
            </h3>
            <p style="font-size: 13px; color: var(--ink-muted); line-height: 1.6; margin-bottom: 20px;">
              Click the card on the right to flip and reveal the key concept, then grade your recall confidence.
            </p>

            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button class="btn btn-ghost" id="btnGradeWeak" style="font-size: 11.5px; border-color: rgba(255,107,107,0.4); color: var(--weak-red);">
                🔴 Forgot (10m)
              </button>
              <button class="btn btn-ghost" id="btnGradeFading" style="font-size: 11.5px; border-color: rgba(255,179,71,0.4); color: var(--fading-amber);">
                🟡 Hard (1d)
              </button>
              <button class="btn btn-ghost" id="btnGradeRetained" style="font-size: 11.5px; border-color: rgba(62,207,142,0.4); color: var(--retained-green);">
                🟢 Mastered (4d)
              </button>
            </div>
          </div>

          <!-- 3D Card -->
          <div style="perspective: 1000px; height: 220px; cursor: pointer;" id="deskFlashcard">
            <div id="deskFlashcardInner" style="position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275); border-radius: 18px;">
              
              <!-- Front Face -->
              <div style="position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 18px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgba(124,92,255,0.3); background: linear-gradient(145deg, #1A1A2B, #12121E); box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
                <div style="display: flex; justify-content: space-between; font-size: 10px; font-family: var(--font-mono); color: var(--text-subtle); font-weight: 600;">
                  <span>CARD #042 • PHARMACOLOGY</span>
                  <span>CLICK TO FLIP ↻</span>
                </div>
                <div id="deskCardQ" style="font-size: 15px; font-weight: 600; color: #FFFFFF; line-height: 1.5;">
                  "What is the mechanism of action of competitive neuromuscular blockers like Vecuronium?"
                </div>
                <div id="deskCardSource" style="font-size: 11px; color: var(--accent-violet); font-family: var(--font-mono);">
                  🏷️ Source: Page 14 • Robbins Pathology
                </div>
              </div>

              <!-- Back Face -->
              <div id="deskCardBackFace" style="position: absolute; inset: 0; transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 18px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgba(62,207,142,0.4); background: linear-gradient(145deg, #13221B, #101B17); box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
                <div style="display: flex; justify-content: space-between; font-size: 10px; font-family: var(--font-mono); color: var(--retained-green); font-weight: 600;">
                  <span>✓ CONSOLIDATED RECALL</span>
                  <span>FLIPPED</span>
                </div>
                <div id="deskCardA" style="font-size: 13.5px; color: var(--text-ivory); line-height: 1.6;">
                  Competitively antagonizes nicotinic acetylcholine receptors (nAChR) at the motor end plate, preventing depolarization without intrinsic agonist activity.
                </div>
                <div style="font-size: 11px; color: var(--retained-green); font-family: var(--font-mono);">
                  ⚡ Next Spaced Interval: +4 Days
                </div>
              </div>

            </div>
          </div>
        </div>

        <!-- 4. REVISION ENGINE (4 STATES) -->
        <div style="margin-bottom: 32px;">
          <div style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--accent-violet); text-transform: uppercase; margin-bottom: 6px;">
            RETENTION STAGES
          </div>
          <h2 class="font-display" style="font-size: 24px; color: #FFFFFF; margin-bottom: 16px;">
            Four Stages of Consolidation
          </h2>

          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;">
            
            <div style="background: var(--bg-glass); border-radius: 16px; padding: 20px; border: 1px solid rgba(62,207,142,0.3);">
              <div style="font-size: 10px; font-family: var(--font-mono); font-weight: 700; color: var(--retained-green); text-transform: uppercase; margin-bottom: 8px;">
                ● Strong Material
              </div>
              <div class="font-display" style="font-size: 32px; font-weight: 600; color: var(--retained-green); line-height: 1; margin-bottom: 6px;">184</div>
              <div style="font-size: 12px; font-weight: 600; color: #FFFFFF; margin-bottom: 4px;">Consolidated (94%)</div>
              <p style="font-size: 11px; color: var(--ink-muted); line-height: 1.4;">Intervals &gt; 14 days. Stabilized in long-term memory.</p>
            </div>

            <div style="background: var(--bg-glass); border-radius: 16px; padding: 20px; border: 1px solid rgba(255,179,71,0.3);">
              <div style="font-size: 10px; font-family: var(--font-mono); font-weight: 700; color: var(--fading-amber); text-transform: uppercase; margin-bottom: 8px;">
                ● Fading Memory
              </div>
              <div class="font-display" style="font-size: 32px; font-weight: 600; color: var(--fading-amber); line-height: 1; margin-bottom: 6px;">42</div>
              <div style="font-size: 12px; font-weight: 600; color: #FFFFFF; margin-bottom: 4px;">Decay Threshold</div>
              <p style="font-size: 11px; color: var(--ink-muted); line-height: 1.4;">Due in 24–48h. Needs active retrieval trigger.</p>
            </div>

            <div style="background: var(--bg-glass); border-radius: 16px; padding: 20px; border: 1px solid rgba(255,107,107,0.3);">
              <div style="font-size: 10px; font-family: var(--font-mono); font-weight: 700; color: var(--weak-red); text-transform: uppercase; margin-bottom: 8px;">
                ● Weak Concepts
              </div>
              <div class="font-display" style="font-size: 32px; font-weight: 600; color: var(--weak-red); line-height: 1; margin-bottom: 6px;">16</div>
              <div style="font-size: 12px; font-weight: 600; color: #FFFFFF; margin-bottom: 4px;">High Interference</div>
              <p style="font-size: 11px; color: var(--ink-muted); line-height: 1.4;">Logged in Mistake Notebook for AI reteaching.</p>
            </div>

            <div style="background: var(--bg-glass); border-radius: 16px; padding: 20px; border: 1px solid rgba(124,92,255,0.4);">
              <div style="font-size: 10px; font-family: var(--font-mono); font-weight: 700; color: var(--accent-violet); text-transform: uppercase; margin-bottom: 8px;">
                ● Due Today
              </div>
              <div class="font-display" style="font-size: 32px; font-weight: 600; color: var(--accent-violet); line-height: 1; margin-bottom: 6px;">20</div>
              <div style="font-size: 12px; font-weight: 600; color: #FFFFFF; margin-bottom: 4px;">Immediate Priority</div>
              <p style="font-size: 11px; color: var(--ink-muted); line-height: 1.4;">Targeted micro-session for optimal recall.</p>
            </div>

          </div>
        </div>

        <!-- 5. 90-DAY RETENTION HEATMAP MATRIX -->
        <div style="background: var(--bg-glass); border-radius: 24px; padding: 28px; border: 1px solid var(--border-glass); margin-bottom: 40px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px;">
            <div>
              <span style="font-size: 11px; font-weight: 700; font-family: var(--font-mono); color: var(--text-ivory); text-transform: uppercase;">LONGITUDINAL HEATMAP</span>
              <h3 class="font-display" style="font-size: 20px; color: #FFFFFF;">90-Day Study Consistency</h3>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--ink-muted); font-family: var(--font-mono);">
              <span>Decay</span>
              <span style="width: 10px; height: 10px; border-radius: 2px; background: rgba(255,255,255,0.04);"></span>
              <span style="width: 10px; height: 10px; border-radius: 2px; background: rgba(124,92,255,0.3);"></span>
              <span style="width: 10px; height: 10px; border-radius: 2px; background: rgba(124,92,255,0.6);"></span>
              <span style="width: 10px; height: 10px; border-radius: 2px; background: #3ECF8E;"></span>
              <span>Peak</span>
            </div>
          </div>

          <div id="deskHeatmapGrid" style="display: grid; grid-template-columns: repeat(15, 1fr); gap: 6px;"></div>

          <div id="deskInspectorBox" style="margin-top: 20px; padding: 14px 20px; background: rgba(10,10,15,0.8); border-radius: 12px; border: 1px solid rgba(124,92,255,0.3); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-size: 12px; color: #FFFFFF;" id="deskInspectText">
              Sunday, Aug 30 (Today) • 45 Cards Reviewed • 96% Retention Accuracy
            </div>
            <span style="font-family: var(--font-display); font-size: 13px; color: var(--retained-green);">✓ Peak Retention</span>
          </div>
        </div>

        <!-- 6. FIXED BOTTOM-RIGHT LOFI STUDY AUDIO PILL -->
        <div id="deskLofiPill" style="position: fixed; bottom: 24px; right: 24px; z-index: 1000; background: var(--bg-glass); backdrop-filter: blur(20px); border: 1px solid var(--border-glass); padding: 8px 16px; border-radius: 999px; display: flex; align-items: center; gap: 10px; cursor: pointer; box-shadow: var(--shadow-elevation-2); transition: all 0.25s ease;" title="Toggle Lo-Fi Study Audio">
          <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--accent-violet); display: grid; place-items: center;" id="deskLofiIcon">
            <span style="font-size: 11px;">▶</span>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 700; color: #FFFFFF;">Lo-Fi Study Radio</div>
            <div style="font-size: 9px; color: var(--ink-muted);" id="deskLofiStatus">Click to Play</div>
          </div>
        </div>

        <audio id="deskAudioElement" loop preload="auto" src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"></audio>

      </div>
    `;

    this.bindEvents();
    this.initConstellationCanvas();
    this.initHeatmap();
  }

  bindEvents() {
    this.container.querySelector('#btnDeskBackDash')?.addEventListener('click', () => {
      this.cleanup();
      store.setView('dashboard');
    });

    this.container.querySelector('#btnDeskUploadPdf')?.addEventListener('click', () => {
      store.triggerModal('modal:upload');
    });

    // 3D Card Flipper
    const cardEl = this.container.querySelector('#deskFlashcard');
    const innerEl = this.container.querySelector('#deskFlashcardInner');
    cardEl?.addEventListener('click', () => {
      innerEl.style.transform = innerEl.style.transform === 'rotateY(180deg)' ? 'rotateY(0deg)' : 'rotateY(180deg)';
    });

    // Grade Buttons
    const questions = [
      { q: "What is the primary rate-limiting enzyme in glycolysis?", a: "Phosphofructokinase-1 (PFK-1), allosterically activated by AMP and Fructose 2,6-bisphosphate.", s: "Biochemistry • Harper's Ch. 17" },
      { q: "Which cranial nerve mediates the afferent limb of the corneal reflex?", a: "Cranial Nerve V1 (Ophthalmic branch of Trigeminal Nerve). Efferent limb is CN VII (Facial).", s: "Neuroanatomy • Netter's Atlas" },
      { q: "Define Type I Error in statistical hypothesis testing.", a: "Rejecting a true null hypothesis (false positive rate, alpha).", s: "Biostatistics • First Aid 2026" }
    ];

    const advanceQueue = () => {
      this.reviewedCount = Math.min(20, this.reviewedCount + 1);
      const display = this.container.querySelector('#deskReviewedDisplay');
      const prog = this.container.querySelector('#deskReviewProgress');
      if (display) display.innerHTML = `${this.reviewedCount} <span style="font-size: 26px; color: var(--text-subtle);">/ 20</span>`;
      if (prog) prog.style.width = `${(this.reviewedCount / 20) * 100}%`;

      if (innerEl) innerEl.style.transform = 'rotateY(0deg)';

      const next = questions[this.reviewedCount % questions.length];
      setTimeout(() => {
        const qEl = this.container.querySelector('#deskCardQ');
        const aEl = this.container.querySelector('#deskCardA');
        const sEl = this.container.querySelector('#deskCardSource');
        if (qEl) qEl.textContent = `"${next.q}"`;
        if (aEl) aEl.textContent = next.a;
        if (sEl) sEl.textContent = `🏷️ Source: ${next.s}`;
      }, 250);
    };

    this.container.querySelector('#btnGradeWeak')?.addEventListener('click', advanceQueue);
    this.container.querySelector('#btnGradeFading')?.addEventListener('click', advanceQueue);
    this.container.querySelector('#btnGradeRetained')?.addEventListener('click', advanceQueue);

    // Audio Controller
    const audioEl = this.container.querySelector('#deskAudioElement');
    const pillEl = this.container.querySelector('#deskLofiPill');
    const iconEl = this.container.querySelector('#deskLofiIcon');
    const statusEl = this.container.querySelector('#deskLofiStatus');

    pillEl?.addEventListener('click', () => {
      if (!this.isPlayingAudio) {
        audioEl.play().then(() => {
          this.isPlayingAudio = true;
          pillEl.style.borderColor = '#3ECF8E';
          iconEl.style.background = '#3ECF8E';
          iconEl.innerHTML = `<span style="font-size: 11px;">⏸</span>`;
          statusEl.textContent = 'Playing • 24/7 Study';
        }).catch(() => {});
      } else {
        audioEl.pause();
        this.isPlayingAudio = false;
        pillEl.style.borderColor = 'var(--border-glass)';
        iconEl.style.background = 'var(--accent-violet)';
        iconEl.innerHTML = `<span style="font-size: 11px;">▶</span>`;
        statusEl.textContent = 'Click to Play';
      }
    });
  }

  initConstellationCanvas() {
    const canvas = this.container.querySelector('#deskConstellationCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const updateSize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    updateSize();

    this.nodes = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      this.nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 2,
        color: rand > 0.3 ? '#3ECF8E' : rand > 0.1 ? '#7C5CFF' : '#FF6B6B',
        glow: rand > 0.3 ? 'rgba(62,207,142,0.4)' : 'rgba(124,92,255,0.4)'
      });
    }

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < this.nodes.length; i++) {
        const n = this.nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = n.glow;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < this.nodes.length; j++) {
          const m = this.nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(124, 92, 255, ${1 - dist / 100 * 0.8})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      this.animFrameId = requestAnimationFrame(draw);
    };

    draw();
  }

  initHeatmap() {
    const grid = this.container.querySelector('#deskHeatmapGrid');
    const textEl = this.container.querySelector('#deskInspectText');
    if (!grid) return;

    for (let i = 89; i >= 0; i--) {
      const cell = document.createElement('div');
      const randLvl = Math.random() > 0.15 ? Math.floor(Math.random() * 4) + 1 : 0;
      cell.style.aspectRatio = '1';
      cell.style.borderRadius = '4px';
      cell.style.background = randLvl === 0 ? 'rgba(255,255,255,0.04)' : randLvl === 1 ? 'rgba(124,92,255,0.25)' : randLvl === 2 ? 'rgba(124,92,255,0.55)' : randLvl === 3 ? 'rgba(62,207,142,0.7)' : '#3ECF8E';
      cell.style.cursor = 'pointer';
      cell.style.transition = 'transform 0.2s ease';

      cell.addEventListener('mouseenter', () => {
        cell.style.transform = 'scale(1.4)';
        if (textEl) {
          textEl.textContent = `Day -${i} • ${randLvl * 12 + 6} Cards Reviewed • ${85 + randLvl * 3}% Accuracy`;
        }
      });
      cell.addEventListener('mouseleave', () => {
        cell.style.transform = 'scale(1)';
      });

      grid.appendChild(cell);
    }
  }

  cleanup() {
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    const audio = this.container.querySelector('#deskAudioElement');
    if (audio) audio.pause();
  }
}
