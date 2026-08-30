/**
 * PDFForge AI — Asynchronous AI Generation Waiting Queue Visualizer
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';

export class QueueVisualizer {
  constructor() {
    this.modalEl = null;
    this.activeJobId = null;
    this.pollInterval = null;
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 580px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.sparkles}
            <span class="modal-title">PDFForge AI Generation Queue</span>
          </div>
          <span class="badge badge-purple" id="queuePosBadge">Queue Position #1</span>
        </div>

        <div class="modal-body">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="font-size: 28px; margin-bottom: 8px;" id="queueSpinnerIcon">⚡</div>
            <h3 style="font-size: var(--text-base); font-weight: 700; margin-bottom: 4px;" id="queueJobTitle">
              Synthesizing Structured Output...
            </h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary);" id="queueCurrentStageText">
              Ingesting document context & semantic chunks...
            </p>
          </div>

          <!-- Progress Bar -->
          <div style="background: var(--bg-input); height: 8px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: 20px;">
            <div id="queueProgressFill" style="height: 100%; width: 10%; background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple)); border-radius: var(--radius-full); transition: width 0.3s ease;"></div>
          </div>

          <!-- 4 Pipeline Stages Checklist -->
          <div class="pipeline-stages-list">
            <div class="pipeline-stage-item active" id="qStage1">
              <span>⚡</span> <span>1. Ingesting Document Context & Chunks</span>
            </div>
            <div class="pipeline-stage-item" id="qStage2">
              <span>⏳</span> <span>2. Formulating Grounded Prompt & Citations</span>
            </div>
            <div class="pipeline-stage-item" id="qStage3">
              <span>⏳</span> <span>3. Multi-Modal Synthesis Engine Execution</span>
            </div>
            <div class="pipeline-stage-item" id="qStage4">
              <span>⏳</span> <span>4. Final Artifact Verification & Storage</span>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
  }

  startTracking(jobId, onComplete, onError) {
    this.activeJobId = jobId;
    this.modalEl.style.display = 'flex';
    this.updateProgress(10, 'Ingesting document context & semantic chunks...', 1);

    if (this.pollInterval) clearInterval(this.pollInterval);

    this.pollInterval = setInterval(async () => {
      try {
        const res = await APIClient.request(`/queue/jobs/${jobId}`);
        const job = res.job;

        this.updateProgress(job.progress, job.currentStage, job.queuePosition);

        if (job.status === 'completed') {
          clearInterval(this.pollInterval);
          this.updateProgress(100, '✓ Complete! Rendering output...', 0);
          setTimeout(() => {
            this.close();
            if (onComplete) onComplete(job.result);
          }, 500);
        } else if (job.status === 'failed') {
          clearInterval(this.pollInterval);
          this.close();
          if (onError) onError(new Error(job.error || 'Job failed'));
        }
      } catch (err) {
        clearInterval(this.pollInterval);
        this.close();
        if (onError) onError(err);
      }
    }, 400);
  }

  updateProgress(percent, stageText, queuePos) {
    const fill = this.modalEl.querySelector('#queueProgressFill');
    const stageEl = this.modalEl.querySelector('#queueCurrentStageText');
    const posBadge = this.modalEl.querySelector('#queuePosBadge');

    if (fill) fill.style.width = `${percent}%`;
    if (stageEl) stageEl.textContent = stageText;
    if (posBadge) {
      posBadge.textContent = queuePos > 0 ? `Queue Position #${queuePos}` : 'Processing Now ⚡';
      posBadge.className = queuePos > 0 ? 'badge badge-amber' : 'badge badge-emerald';
    }

    // Update Checklist Stages
    if (percent >= 15) this.setChecklistStage(1, 'completed');
    if (percent >= 40) { this.setChecklistStage(1, 'completed'); this.setChecklistStage(2, 'completed'); }
    if (percent >= 70) { this.setChecklistStage(2, 'completed'); this.setChecklistStage(3, 'completed'); }
    if (percent >= 95) { this.setChecklistStage(3, 'completed'); this.setChecklistStage(4, 'completed'); }
  }

  setChecklistStage(num, state) {
    const el = this.modalEl.querySelector(`#qStage${num}`);
    if (el) {
      el.className = `pipeline-stage-item ${state}`;
      el.querySelector('span:first-child').textContent = state === 'completed' ? '✓' : '⚡';
    }
  }

  close() {
    if (this.pollInterval) clearInterval(this.pollInterval);
    this.modalEl.style.display = 'none';
  }
}
