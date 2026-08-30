/**
 * StudyPdfAI — Scholarly Multi-Format Upload & Extraction Modal
 * Clean hairline aesthetics, document-stack glyph, and linear progress fill.
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';
import { store } from '../core/state.js';

export class UploadModal {
  constructor() {
    this.modalEl = null;
    this.selectedFile = null;
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 720px;">
        <div class="modal-header">
          <div>
            <div class="font-label" style="color: var(--accent-ember); margin-bottom: 2px;">Source Ingestion</div>
            <h2 class="modal-title font-display">Feed Source Document</h2>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnUploadModalClose">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;">
          <!-- Dropzone -->
          <div class="upload-dropzone" id="modalDropzone">
            <div style="font-size: 28px; margin-bottom: 8px;">📚</div>
            <h4 class="font-display" style="font-weight: 700; font-size: 15px; margin-bottom: 4px; color: var(--ink-primary);">
              Drag & Drop Textbook, Slides, or Notes
            </h4>
            <p style="font-size: 12px; color: var(--ink-muted); margin-bottom: 14px;">
              Supports PDF, DOCX, TXT, and Markdown (Up to 600 MB)
            </p>
            <input type="file" id="modalFileInput" style="display: none;" accept=".pdf,.docx,.doc,.txt,.md">
            <button type="button" class="btn btn-primary" id="btnBrowseModal">
              Browse Local File
            </button>
            <div id="modalSelectedFileInfo" class="font-mono" style="margin-top: 12px; font-size: 12px; color: var(--accent-ember); font-weight: 600;"></div>
          </div>

          <!-- Format Selection Grid (3 Columns) -->
          <div style="margin-top: 22px;">
            <div class="font-label" style="margin-bottom: 10px; color: var(--accent-ember);">
              Target Study Outputs to Synthesize
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;" id="uploadFormatsGrid">
              <!-- Cornell Notes -->
              <label class="upload-tile-card selected">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">📝</span>
                  <input type="checkbox" name="targetFormats" value="notes" checked style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Cornell Notes</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">3-Zone structured cues</div>
              </label>

              <!-- 3D Flashcards -->
              <label class="upload-tile-card selected">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">🎴</span>
                  <input type="checkbox" name="targetFormats" value="flashcards" checked style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Active Recall</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">Single-concept cards</div>
              </label>

              <!-- Mock Exam -->
              <label class="upload-tile-card selected">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">⏱️</span>
                  <input type="checkbox" name="targetFormats" value="exam" checked style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Timed Exam</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">Calibrated MCQs</div>
              </label>

              <!-- Slide Deck -->
              <label class="upload-tile-card">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">📊</span>
                  <input type="checkbox" name="targetFormats" value="presentation" style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Slide Deck</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">Parallel bullet facts</div>
              </label>

              <!-- Mind Map -->
              <label class="upload-tile-card">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">🧠</span>
                  <input type="checkbox" name="targetFormats" value="mindmap" style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Mind Map</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">Memory hierarchy</div>
              </label>

              <!-- Audio Lecture -->
              <label class="upload-tile-card">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 18px;">🎙️</span>
                  <input type="checkbox" name="targetFormats" value="audio_lesson" style="accent-color: var(--accent-ember); width: 15px; height: 15px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 12.5px; color: var(--ink-primary);">Audio Lecture</div>
                <div style="font-size: 11px; color: var(--ink-muted); line-height: 1.3;">Spoken lecture script</div>
              </label>
            </div>
          </div>

          <!-- Extraction Progress Bar -->
          <div id="modalPipelineBox" style="display: none; margin-top: 20px; background: var(--bg-base); border: 1px solid var(--line-hairline); border-radius: var(--radius-sm); padding: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <span class="font-label" id="pipelineStageText">Parsing Document & Extracting Concepts...</span>
              <span class="font-mono" style="font-size: 11px; color: var(--accent-ember);">Processing</span>
            </div>
            <div class="linear-progress-track">
              <div class="linear-progress-fill"></div>
            </div>
            <div style="font-size: 11.5px; color: var(--ink-muted); margin-top: 8px;" id="pipelineSubtext">
              Zero-hallucination extraction in progress...
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" id="btnUploadCancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="btnUploadSubmit" disabled>
            ⚡ Ingest & Synthesize
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  bindEvents() {
    this.modalEl.querySelector('#btnUploadModalClose').addEventListener('click', () => this.close());
    this.modalEl.querySelector('#btnUploadCancel').addEventListener('click', () => this.close());

    const dropzone = this.modalEl.querySelector('#modalDropzone');
    const fileInput = this.modalEl.querySelector('#modalFileInput');
    const browseBtn = this.modalEl.querySelector('#btnBrowseModal');
    const submitBtn = this.modalEl.querySelector('#btnUploadSubmit');
    const fileInfo = this.modalEl.querySelector('#modalSelectedFileInfo');

    browseBtn.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        this.selectedFile = e.target.files[0];
        fileInfo.textContent = `✓ ${this.selectedFile.name} [${Math.round(this.selectedFile.size / 1024)} KB]`;
        submitBtn.disabled = false;
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.selectedFile = e.dataTransfer.files[0];
        fileInfo.textContent = `✓ ${this.selectedFile.name} [${Math.round(this.selectedFile.size / 1024)} KB]`;
        submitBtn.disabled = false;
      }
    });

    this.modalEl.querySelectorAll('input[name="targetFormats"]').forEach(chk => {
      chk.addEventListener('change', () => {
        chk.closest('.upload-tile-card').classList.toggle('selected', chk.checked);
      });
    });

    submitBtn.addEventListener('click', async () => {
      if (!this.selectedFile) return;
      await this.handleUploadAndTransform();
    });
  }

  open() {
    this.selectedFile = null;
    this.modalEl.querySelector('#modalSelectedFileInfo').textContent = '';
    this.modalEl.querySelector('#btnUploadSubmit').disabled = true;
    this.modalEl.querySelector('#modalPipelineBox').style.display = 'none';
    this.modalEl.style.display = 'flex';
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  async handleUploadAndTransform() {
    const pipelineBox = this.modalEl.querySelector('#modalPipelineBox');
    const stageText = this.modalEl.querySelector('#pipelineStageText');
    const subtext = this.modalEl.querySelector('#pipelineSubtext');
    const submitBtn = this.modalEl.querySelector('#btnUploadSubmit');

    pipelineBox.style.display = 'block';
    submitBtn.disabled = true;

    const checkedFormats = Array.from(this.modalEl.querySelectorAll('input[name="targetFormats"]:checked')).map(c => c.value);
    const primaryFormat = checkedFormats[0] || 'notes';

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    try {
      stageText.textContent = '1/3 Parsing Source Text & Equations...';
      subtext.textContent = 'Extracting verbatim conceptual structures...';

      const uploadRes = await APIClient.uploadDocument(formData);
      const doc = uploadRes.document;
      store.addDocument(doc);
      store.setActiveDocument(doc);

      stageText.textContent = `2/3 Synthesizing ${checkedFormats.length} Target Format(s)...`;
      subtext.textContent = `Calibrating active recall to source density...`;

      await new Promise(r => setTimeout(r, 600));

      stageText.textContent = '3/3 Memory Workspace Ready';
      subtext.textContent = 'Material indexed for spaced revision.';

      await new Promise(r => setTimeout(r, 400));

      this.close();
      store.state.activeGenerationType = primaryFormat;
      store.setView('viewer');
    } catch (err) {
      stageText.textContent = `⚠️ Error: ${err.message}`;
      stageText.style.color = 'var(--mastery-weak)';
      submitBtn.disabled = false;
    }
  }
}
