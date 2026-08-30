/**
 * StudyPdfAI — Study Desk & Neural Memory Constellation Landing Experience
 * Visual Redesign: Living neural constellation canvas, Ebbinghaus retention curves,
 * 3D active recall tester, 4-stage revision engine, and 90-day consistency heatmap.
 */

import { Icons } from '../core/icons.js';
import { store } from '../core/state.js';

export class LandingView {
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
      <div class="landing-study-desk animate-fade-in" style="background: var(--bg-void); color: var(--text-ivory); min-height: 100vh; position: relative; font-family: var(--font-ui);">
        
        <!-- Top Scroll Progress Bar -->
        <div id="deskScrollProgress" style="position: fixed; top: 0; left: 0; height: 3px; width: 0%; background: linear-gradient(90deg, #7C5CFF, #3ECF8E); z-index: 1000; box-shadow: 0 0 12px #7C5CFF;"></div>

        <!-- 1. SLIM GLASS TOPBAR -->
        <header style="position: fixed; top: 16px; left: 50%; transform: translateX(-50%); width: calc(100% - 32px); max-width: 1200px; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 10px 22px; border-radius: 999px; background: rgba(22, 22, 34, 0.75); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(232, 230, 240, 0.1); box-shadow: 0 8px 32px rgba(0,0,0,0.4);">
          <a href="#" class="brand" id="btnLandingBrand" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #FFFFFF;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #7C5CFF, #4A33B3); display: grid; place-items: center; box-shadow: 0 0 16px rgba(124,92,255,0.4);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <div style="font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; letter-spacing: -0.02em;">
              StudyPdf<span style="color: #7C5CFF; font-family: var(--font-ui); font-size: 0.75rem; font-weight: 700; background: rgba(124,92,255,0.15); padding: 2px 8px; border-radius: 999px; margin-left: 6px; border: 1px solid rgba(124,92,255,0.3);">Study Desk</span>
            </div>
          </a>

          <nav class="hidden md:flex" style="display: flex; align-items: center; gap: 8px;">
            <a href="#constellation" style="color: #8E8B9E; text-decoration: none; font-size: 0.85rem; font-weight: 600; padding: 6px 14px; border-radius: 999px; transition: color 0.2s;">Neural Map</a>
            <a href="#target" style="color: #8E8B9E; text-decoration: none; font-size: 0.85rem; font-weight: 600; padding: 6px 14px; border-radius: 999px; transition: color 0.2s;">Today's Target</a>
            <a href="#revision" style="color: #8E8B9E; text-decoration: none; font-size: 0.85rem; font-weight: 600; padding: 6px 14px; border-radius: 999px; transition: color 0.2s;">Revision Engine</a>
            <a href="#matrix" style="color: #8E8B9E; text-decoration: none; font-size: 0.85rem; font-weight: 600; padding: 6px 14px; border-radius: 999px; transition: color 0.2s;">Retention Matrix</a>
          </nav>

          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="btn btn-ghost" id="btnLandingUploadPdf" style="font-size: 0.85rem; font-weight: 600; padding: 8px 16px; border-radius: 999px; display: inline-flex; align-items: center; gap: 6px;">
              ⚡ <span>Upload PDF</span>
            </button>
            <button class="btn btn-primary" id="btnLandingAuth" style="background: linear-gradient(135deg, #7C5CFF, #5D3DF2); font-size: 0.85rem; font-weight: 600; padding: 8px 18px; border-radius: 999px; box-shadow: 0 0 20px -4px rgba(124,92,255,0.4);">
              <span>Enter Study OS</span>
              <span>→</span>
            </button>
          </div>
        </header>

        <!-- 2. HERO SECTION -->
        <section style="min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 140px 24px 80px; position: relative; background: radial-gradient(circle at 50% 20%, rgba(124, 92, 255, 0.12) 0%, transparent 65%);">
          <div style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 999px; background: rgba(124, 92, 255, 0.1); border: 1px solid rgba(124, 92, 255, 0.3); font-size: 0.8rem; font-weight: 600; color: #7C5CFF; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 24px; box-shadow: 0 0 20px -5px rgba(124,92,255,0.35);">
            <div style="width: 7px; height: 7px; border-radius: 50%; background: #3ECF8E; box-shadow: 0 0 10px #3ECF8E; animation: pulseGreen 2s infinite ease-in-out;"></div>
            <span>Memory Consolidation Engine Live</span>
          </div>

          <h1 class="font-display" style="font-size: clamp(2.8rem, 7vw, 5.2rem); font-weight: 400; line-height: 1.08; letter-spacing: -0.03em; max-width: 960px; margin-bottom: 24px; color: #FFFFFF;">
            Turn fragile short-term recall into <em style="font-style: italic; color: #7C5CFF; text-shadow: 0 0 30px rgba(124,92,255,0.4);">permanent memory.</em>
          </h1>

          <p style="font-size: clamp(1rem, 2vw, 1.25rem); color: #8E8B9E; max-width: 640px; margin-bottom: 40px; line-height: 1.6;">
            Ground every concept from your textbooks, lecture notes, and PDFs against the Ebbinghaus retention curve. Review at the precise moment of decay.
          </p>

          <div style="display: flex; flex-wrap: wrap; gap: 16px; justify-content: center;">
            <button class="btn btn-primary" id="btnHeroUpload" style="background: linear-gradient(135deg, #7C5CFF, #5D3DF2); padding: 14px 32px; font-size: 1rem; border-radius: 999px; font-weight: 700; box-shadow: 0 0 28px rgba(124,92,255,0.45);">
              ⚡ Upload Document & Build Constellation
            </button>
            <button class="btn btn-ghost" id="btnHeroTarget" style="padding: 14px 26px; font-size: 1rem; border-radius: 999px; border: 1px solid rgba(232, 230, 240, 0.15);">
              Explore Today's 20 Cards
            </button>
          </div>
        </section>

        <!-- 3. SCROLL-DRIVEN MEMORY CONSTELLATION -->
        <section id="constellation" style="position: relative; min-height: 120vh; background: radial-gradient(circle at 50% 50%, #12121D 0%, #0A0A0F 80%); padding: 80px 24px;">
          <div style="max-width: 1200px; margin: 0 auto; position: relative;">
            
            <div style="height: 480px; width: 100%; border-radius: 28px; overflow: hidden; position: relative; border: 1px solid rgba(232,230,240,0.1); box-shadow: 0 16px 48px -8px rgba(0,0,0,0.6); margin-bottom: 40px;">
              <canvas id="landingConstellationCanvas" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;"></canvas>

              <div style="position: relative; z-index: 10; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 36px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: gap; gap: 16px;">
                  <div>
                    <span style="font-size: 11px; font-family: var(--font-mono); color: #7C5CFF; font-weight: 700; letter-spacing: 0.1em;">EBBINGHAUS SYNAPTIC NETWORK</span>
                    <h2 class="font-display" style="font-size: clamp(1.8rem, 3.5vw, 2.8rem); color: #FFFFFF; margin-top: 4px;" id="landingConstellationTitle">
                      Scattered thoughts consolidating into structure.
                    </h2>
                  </div>
                  <span class="badge badge-green" style="font-family: var(--font-mono); font-size: 12px;">✓ 88% Network Density</span>
                </div>

                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 650px; background: rgba(16, 16, 26, 0.85); backdrop-filter: blur(20px); padding: 20px 24px; border-radius: 20px; border: 1px solid rgba(124, 92, 255, 0.35);">
                  <div>
                    <div class="font-display" style="font-size: 26px; color: #FFFFFF; font-weight: 600;">142</div>
                    <div style="font-size: 10px; color: #8E8B9E; text-transform: uppercase; font-family: var(--font-mono);">Active Nodes</div>
                  </div>
                  <div>
                    <div class="font-display" style="font-size: 26px; color: #3ECF8E; font-weight: 600;">380</div>
                    <div style="font-size: 10px; color: #8E8B9E; text-transform: uppercase; font-family: var(--font-mono);">Synaptic Links</div>
                  </div>
                  <div>
                    <div class="font-display" style="font-size: 26px; color: #7C5CFF; font-weight: 600;">94.2%</div>
                    <div style="font-size: 10px; color: #8E8B9E; text-transform: uppercase; font-family: var(--font-mono);">Recall Stability</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <!-- 4. TODAY'S RECALL TARGET & LIVE 3D FLASHCARD -->
        <section id="target" style="max-width: 1200px; margin: 0 auto; padding: 80px 24px;">
          <div style="text-align: center; max-width: 700px; margin: 0 auto 50px;">
            <div style="display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #3ECF8E; background: rgba(62, 207, 142, 0.1); border: 1px solid rgba(62, 207, 142, 0.25); padding: 4px 12px; border-radius: 999px; margin-bottom: 14px;">
              DAILY SPACED REPETITION
            </div>
            <h2 class="font-display" style="font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 400; color: #FFFFFF;">
              Today's Recall Target
            </h2>
            <p style="color: #8E8B9E; font-size: 1rem;">
              Prevent memory decay before the critical 24-hour drop-off threshold.
            </p>
          </div>

          <div style="display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 24px; margin-bottom: 36px;">
            
            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 24px; padding: 36px; border: 1px solid rgba(232, 230, 240, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-size: 0.85rem; font-weight: 700; color: #7C5CFF; text-transform: uppercase; font-family: var(--font-mono);">DUE FOR REVIEW</span>
                  <span style="font-size: 0.75rem; color: #3ECF8E; font-weight: 600; background: rgba(62,207,142,0.1); padding: 2px 8px; border-radius: 999px;">Optimal Timing</span>
                </div>
                <div class="font-display" style="font-size: clamp(3.5rem, 6vw, 5.2rem); font-weight: 300; color: #FFFFFF; line-height: 0.95; margin: 16px 0;" id="landingReviewedDisplay">
                  0 <span style="color: #5C586E; font-size: 0.6em;">/ 20</span>
                </div>
                <div style="height: 8px; background: rgba(255,255,255,0.08); border-radius: 999px; overflow: hidden; margin: 16px 0;">
                  <div id="landingReviewProgress" style="height: 100%; width: 0%; background: linear-gradient(90deg, #7C5CFF, #3ECF8E); border-radius: 999px; transition: width 0.3s ease;"></div>
                </div>
              </div>
              <div style="font-size: 0.85rem; color: #8E8B9E; display: flex; justify-content: space-between;">
                <span>Est. 8 mins remaining</span>
                <span style="color: #E8E6F0; font-weight: 600;">Pharmacology & Neuro</span>
              </div>
            </div>

            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 24px; padding: 32px; border: 1px solid rgba(232, 230, 240, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="font-size: 0.8rem; font-weight: 700; color: #8E8B9E; text-transform: uppercase; font-family: var(--font-mono);">CONSISTENCY STREAK</div>
                <div class="font-display" style="font-size: 2.8rem; font-weight: 400; color: #FFFFFF; line-height: 1.1; margin: 12px 0;">
                  14 <span style="font-size: 0.5em; color: #7C5CFF;">Days</span>
                </div>
              </div>
              <p style="font-size: 0.8rem; color: #5C586E;">
                Top 4% consistency among active students this month.
              </p>
            </div>

            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 24px; padding: 32px; border: 1px solid rgba(232, 230, 240, 0.08); display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="font-size: 0.8rem; font-weight: 700; color: #3ECF8E; text-transform: uppercase; font-family: var(--font-mono);">EXAM HORIZON</div>
                <div class="font-display" style="font-size: 2.8rem; font-weight: 400; color: #FFFFFF; line-height: 1.1; margin: 12px 0;">
                  18 <span style="font-size: 0.5em; color: #3ECF8E;">Days</span>
                </div>
              </div>
              <p style="font-size: 0.8rem; color: #5C586E;">
                Target: USMLE / Final Board Certification.
              </p>
            </div>

          </div>

          <!-- Live Interactive 3D Recall Flipper -->
          <div style="background: rgba(22, 22, 34, 0.75); border-radius: 28px; border: 1px solid rgba(232, 230, 240, 0.08); padding: 36px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; align-items: center; box-shadow: 0 16px 48px -8px rgba(0,0,0,0.6);">
            <div>
              <div style="font-size: 0.75rem; font-weight: 700; color: #7C5CFF; text-transform: uppercase; margin-bottom: 8px; font-family: var(--font-mono);">
                ⚡ LIVE ACTIVE RECALL TEST
              </div>
              <h3 class="font-display" style="font-size: 1.8rem; font-weight: 400; color: #FFFFFF; margin-bottom: 12px;">
                Test your neural consolidation right now.
              </h3>
              <p style="font-size: 0.9rem; color: #8E8B9E; line-height: 1.6; margin-bottom: 20px;">
                Click the flashcard on the right to flip and reveal the key concept, then grade your recall confidence.
              </p>
              <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn btn-ghost" id="btnLandingGradeWeak" style="border-color: rgba(255,107,107,0.4); color: #FF6B6B;">
                  🔴 Forgot (10m)
                </button>
                <button class="btn btn-ghost" id="btnLandingGradeFading" style="border-color: rgba(255,179,71,0.4); color: #FFB347;">
                  🟡 Hard (1d)
                </button>
                <button class="btn btn-ghost" id="btnLandingGradeRetained" style="border-color: rgba(62,207,142,0.4); color: #3ECF8E;">
                  🟢 Mastered (4d)
                </button>
              </div>
            </div>

            <!-- 3D Card -->
            <div style="perspective: 1000px; height: 260px; cursor: pointer;" id="landingDemoCard">
              <div id="landingDemoCardInner" style="position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275); border-radius: 20px;">
                
                <div style="position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgba(124, 92, 255, 0.3); background: linear-gradient(145deg, #1A1A2B, #12121E); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);">
                  <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #5C586E; font-weight: 600; font-family: var(--font-mono);">
                    <span>CARD #042 • PHARMACOLOGY</span>
                    <span>CLICK TO FLIP ↻</span>
                  </div>
                  <div id="landingCardQ" style="font-size: 1.15rem; font-weight: 600; color: #FFFFFF; line-height: 1.5;">
                    "What is the mechanism of action of competitive neuromuscular blockers like Vecuronium?"
                  </div>
                  <div id="landingCardSource" style="font-size: 0.75rem; color: #7C5CFF; font-weight: 600; font-family: var(--font-mono);">
                    🏷️ Source: Page 14 • Robbins Pathology
                  </div>
                </div>

                <div style="position: absolute; inset: 0; transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 20px; padding: 28px; display: flex; flex-direction: column; justify-content: space-between; border: 1px solid rgba(62, 207, 142, 0.4); background: linear-gradient(145deg, #13221B, #101B17); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);">
                  <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #3ECF8E; font-weight: 600; font-family: var(--font-mono);">
                    <span>✓ CONSOLIDATED RECALL</span>
                    <span>FLIPPED</span>
                  </div>
                  <div id="landingCardA" style="font-size: 0.95rem; color: #E8E6F0; line-height: 1.6;">
                    Competitively antagonizes nicotinic acetylcholine receptors (nAChR) at the motor end plate, preventing depolarization without intrinsic agonist activity.
                  </div>
                  <div style="font-size: 0.75rem; color: #3ECF8E; font-weight: 600; font-family: var(--font-mono);">
                    ⚡ Next Spaced Interval: +4 Days
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        <!-- 5. REVISION ENGINE (4 STATES) -->
        <section id="revision" style="max-width: 1200px; margin: 0 auto; padding: 40px 24px;">
          <div style="text-align: center; max-width: 700px; margin: 0 auto 40px;">
            <div style="display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7C5CFF; background: rgba(124,92,255,0.1); border: 1px solid rgba(124,92,255,0.3); padding: 4px 12px; border-radius: 999px; margin-bottom: 14px;">
              RETENTION ENGINE
            </div>
            <h2 class="font-display" style="font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 400; color: #FFFFFF;">
              Four Stages of Consolidation
            </h2>
          </div>

          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;">
            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 20px; padding: 24px; border: 1px solid rgba(62, 207, 142, 0.3);">
              <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #3ECF8E; margin-bottom: 12px; font-family: var(--font-mono);">● Strong Material</div>
              <div class="font-display" style="font-size: 2.4rem; font-weight: 600; color: #3ECF8E; line-height: 1; margin-bottom: 8px;">184</div>
              <div style="font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 6px;">Consolidated (94%)</div>
              <p style="font-size: 0.78rem; color: #8E8B9E; line-height: 1.5;">Intervals &gt; 14 days. Stabilized in long-term memory store.</p>
            </div>

            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 20px; padding: 24px; border: 1px solid rgba(255, 179, 71, 0.3);">
              <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #FFB347; margin-bottom: 12px; font-family: var(--font-mono);">● Fading Memory</div>
              <div class="font-display" style="font-size: 2.4rem; font-weight: 600; color: #FFB347; line-height: 1; margin-bottom: 8px;">42</div>
              <div style="font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 6px;">Decay Threshold</div>
              <p style="font-size: 0.78rem; color: #8E8B9E; line-height: 1.5;">Due in 24–48h. Needs active retrieval before pruning.</p>
            </div>

            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 20px; padding: 24px; border: 1px solid rgba(255, 107, 107, 0.3);">
              <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #FF6B6B; margin-bottom: 12px; font-family: var(--font-mono);">● Weak Concepts</div>
              <div class="font-display" style="font-size: 2.4rem; font-weight: 600; color: #FF6B6B; line-height: 1; margin-bottom: 8px;">16</div>
              <div style="font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 6px;">High Interference</div>
              <p style="font-size: 0.78rem; color: #8E8B9E; line-height: 1.5;">Logged in Mistake Notebook for AI reteaching.</p>
            </div>

            <div style="background: rgba(22, 22, 34, 0.72); border-radius: 20px; padding: 24px; border: 1px solid rgba(124, 92, 255, 0.4);">
              <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #7C5CFF; margin-bottom: 12px; font-family: var(--font-mono);">● Due Today</div>
              <div class="font-display" style="font-size: 2.4rem; font-weight: 600; color: #7C5CFF; line-height: 1; margin-bottom: 8px;">20</div>
              <div style="font-size: 0.85rem; font-weight: 600; color: #FFFFFF; margin-bottom: 6px;">Immediate Priority</div>
              <p style="font-size: 0.78rem; color: #8E8B9E; line-height: 1.5;">Targeted micro-session calibrated to strengthen synapses.</p>
            </div>
          </div>
        </section>

        <!-- 6. 90-DAY HEATMAP MATRIX -->
        <section id="matrix" style="max-width: 1200px; margin: 0 auto; padding: 40px 24px 100px;">
          <div style="background: rgba(22, 22, 34, 0.72); border-radius: 28px; padding: 40px; border: 1px solid rgba(232, 230, 240, 0.08); box-shadow: 0 16px 48px -8px rgba(0,0,0,0.6);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
              <div>
                <span style="font-size: 0.75rem; font-weight: 700; font-family: var(--font-mono); color: #E8E6F0; text-transform: uppercase;">LONGITUDINAL HEATMAP</span>
                <h3 class="font-display" style="font-size: 22px; color: #FFFFFF;">90-Day Study Consistency</h3>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; font-size: 0.75rem; color: #8E8B9E; font-family: var(--font-mono);">
                <span>Decay</span>
                <span style="width: 12px; height: 12px; border-radius: 3px; background: rgba(255,255,255,0.04);"></span>
                <span style="width: 12px; height: 12px; border-radius: 3px; background: rgba(124,92,255,0.25);"></span>
                <span style="width: 12px; height: 12px; border-radius: 3px; background: rgba(124,92,255,0.55);"></span>
                <span style="width: 12px; height: 12px; border-radius: 3px; background: #3ECF8E;"></span>
                <span>Peak Recall</span>
              </div>
            </div>

            <div id="landingHeatmapGrid" style="display: grid; grid-template-columns: repeat(15, 1fr); gap: 6px; padding: 10px 0;"></div>

            <div id="landingInspectorBox" style="margin-top: 24px; padding: 18px 24px; background: rgba(22, 22, 34, 0.95); border-radius: 16px; border: 1px solid rgba(124, 92, 255, 0.45); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 10px; height: 10px; border-radius: 50%; background: #3ECF8E; box-shadow: 0 0 10px #3ECF8E;"></div>
                <div>
                  <div style="font-weight: 700; font-size: 0.9rem; color: #FFFFFF;" id="landingInspectDate">Sunday, Aug 30 (Today)</div>
                  <div style="font-size: 0.75rem; color: #8E8B9E;" id="landingInspectDetail">45 Cards Reviewed • 96% Retention Accuracy • 32m Focus Time</div>
                </div>
              </div>
              <span style="font-family: var(--font-display); font-size: 1.2rem; color: #3ECF8E;">✓ Peak Retention</span>
            </div>
          </div>
        </section>

        <!-- 7. FIXED LOFI AMBIENT AUDIO TOGGLE PILL -->
        <div id="landingLofiPill" style="position: fixed; bottom: 24px; right: 24px; z-index: 999; display: flex; align-items: center; gap: 12px; padding: 10px 18px 10px 14px; border-radius: 999px; background: rgba(22, 22, 34, 0.85); backdrop-filter: blur(20px); border: 1px solid rgba(232, 230, 240, 0.1); box-shadow: 0 16px 48px rgba(0,0,0,0.6); cursor: pointer; transition: all 0.25s ease;" title="Toggle Lo-Fi Study Audio">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: #7C5CFF; display: grid; place-items: center;" id="landingLofiIcon">
            <span style="font-size: 12px; color: #FFFFFF;">▶</span>
          </div>
          <div>
            <div style="font-size: 0.8rem; font-weight: 700; color: #FFFFFF;">Lo-Fi Study Radio</div>
            <div style="font-size: 0.68rem; color: #8E8B9E;" id="landingLofiStatus">Click to Play Ambient</div>
          </div>
        </div>

        <audio id="landingAudioElement" loop preload="auto" src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"></audio>

      </div>
    `;

    this.bindEvents();
    this.initConstellation();
    this.initHeatmap();
  }

  bindEvents() {
    const scrollBar = this.container.querySelector('#deskScrollProgress');
    window.addEventListener('scroll', () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      if (scrollBar) scrollBar.style.width = progress + '%';
    });

    this.container.querySelector('#btnLandingBrand')?.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    this.container.querySelector('#btnLandingUploadPdf')?.addEventListener('click', () => {
      store.triggerModal('modal:upload');
    });

    this.container.querySelector('#btnHeroUpload')?.addEventListener('click', () => {
      store.triggerModal('modal:upload');
    });

    this.container.querySelector('#btnHeroTarget')?.addEventListener('click', () => {
      document.getElementById('target')?.scrollIntoView({ behavior: 'smooth' });
    });

    this.container.querySelector('#btnLandingAuth')?.addEventListener('click', () => {
      if (store.getState().isAuthenticated) {
        store.setView('dashboard');
      } else {
        store.triggerModal('modal:auth');
      }
    });

    // 3D Card Flipper
    const card = this.container.querySelector('#landingDemoCard');
    const inner = this.container.querySelector('#landingDemoCardInner');
    card?.addEventListener('click', () => {
      inner.style.transform = inner.style.transform === 'rotateY(180deg)' ? 'rotateY(0deg)' : 'rotateY(180deg)';
    });

    const sampleQs = [
      { q: "What is the primary rate-limiting enzyme in glycolysis?", a: "Phosphofructokinase-1 (PFK-1), allosterically activated by AMP and Fructose 2,6-bisphosphate.", s: "Biochemistry • Harper's Ch. 17" },
      { q: "Which cranial nerve mediates the afferent limb of the corneal reflex?", a: "Cranial Nerve V1 (Ophthalmic branch of Trigeminal Nerve). Efferent limb is CN VII (Facial).", s: "Neuroanatomy • Netter's Atlas" },
      { q: "Define Type I Error in statistical hypothesis testing.", a: "Rejecting a true null hypothesis (false positive rate, alpha).", s: "Biostatistics • First Aid 2026" }
    ];

    const advanceQueue = () => {
      this.reviewedCount = Math.min(20, this.reviewedCount + 1);
      const display = this.container.querySelector('#landingReviewedDisplay');
      const prog = this.container.querySelector('#landingReviewProgress');
      if (display) display.innerHTML = `${this.reviewedCount} <span style="color: #5C586E; font-size: 0.6em;">/ 20</span>`;
      if (prog) prog.style.width = `${(this.reviewedCount / 20) * 100}%`;

      if (inner) inner.style.transform = 'rotateY(0deg)';

      const next = sampleQs[this.reviewedCount % sampleQs.length];
      setTimeout(() => {
        const qEl = this.container.querySelector('#landingCardQ');
        const aEl = this.container.querySelector('#landingCardA');
        const sEl = this.container.querySelector('#landingCardSource');
        if (qEl) qEl.textContent = `"${next.q}"`;
        if (aEl) aEl.textContent = next.a;
        if (sEl) sEl.textContent = `🏷️ Source: ${next.s}`;
      }, 250);
    };

    this.container.querySelector('#btnLandingGradeWeak')?.addEventListener('click', advanceQueue);
    this.container.querySelector('#btnLandingGradeFading')?.addEventListener('click', advanceQueue);
    this.container.querySelector('#btnLandingGradeRetained')?.addEventListener('click', advanceQueue);

    // Audio Controller
    const audio = this.container.querySelector('#landingAudioElement');
    const pill = this.container.querySelector('#landingLofiPill');
    const icon = this.container.querySelector('#landingLofiIcon');
    const status = this.container.querySelector('#landingLofiStatus');

    pill?.addEventListener('click', () => {
      if (!this.isPlayingAudio) {
        audio.play().then(() => {
          this.isPlayingAudio = true;
          pill.style.borderColor = '#3ECF8E';
          icon.style.background = '#3ECF8E';
          icon.innerHTML = `<span style="font-size: 12px; color: #FFFFFF;">⏸</span>`;
          status.textContent = 'Playing • 24/7 Deep Study';
        }).catch(() => {});
      } else {
        audio.pause();
        this.isPlayingAudio = false;
        pill.style.borderColor = 'rgba(232, 230, 240, 0.1)';
        icon.style.background = '#7C5CFF';
        icon.innerHTML = `<span style="font-size: 12px; color: #FFFFFF;">▶</span>`;
        status.textContent = 'Click to Play Ambient';
      }
    });
  }

  initConstellation() {
    const canvas = this.container.querySelector('#landingConstellationCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();

    this.nodes = [];
    for (let i = 0; i < 50; i++) {
      const rand = Math.random();
      this.nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 2,
        color: rand > 0.35 ? '#3ECF8E' : rand > 0.12 ? '#7C5CFF' : '#FF6B6B',
        glow: rand > 0.35 ? 'rgba(62,207,142,0.5)' : 'rgba(124,92,255,0.5)'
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
        ctx.shadowBlur = 12;
        ctx.shadowColor = n.glow;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < this.nodes.length; j++) {
          const m = this.nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(124, 92, 255, ${1 - dist / 120 * 0.75})`;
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
    const grid = this.container.querySelector('#landingHeatmapGrid');
    const dateEl = this.container.querySelector('#landingInspectDate');
    const detailEl = this.container.querySelector('#landingInspectDetail');
    if (!grid) return;

    for (let i = 89; i >= 0; i--) {
      const cell = document.createElement('div');
      const randLvl = Math.random() > 0.15 ? Math.floor(Math.random() * 4) + 1 : 0;
      cell.style.aspectRatio = '1';
      cell.style.borderRadius = '6px';
      cell.style.background = randLvl === 0 ? 'rgba(255,255,255,0.04)' : randLvl === 1 ? 'rgba(124,92,255,0.25)' : randLvl === 2 ? 'rgba(124,92,255,0.55)' : randLvl === 3 ? 'rgba(62,207,142,0.75)' : '#3ECF8E';
      cell.style.cursor = 'pointer';
      cell.style.transition = 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';

      cell.addEventListener('mouseenter', () => {
        cell.style.transform = 'scale(1.5)';
        if (dateEl && detailEl) {
          dateEl.textContent = `Day -${i}`;
          detailEl.textContent = `${randLvl * 12 + 6} Cards Reviewed • ${85 + randLvl * 3}% Retention Accuracy`;
        }
      });
      cell.addEventListener('mouseleave', () => {
        cell.style.transform = 'scale(1)';
      });

      grid.appendChild(cell);
    }
  }
}
