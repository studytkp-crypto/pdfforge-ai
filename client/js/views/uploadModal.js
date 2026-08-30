/**
 * StudyPdfAI — Multi-Format Upload & Generative Pipeline Modal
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
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.upload}
            <span class="modal-title">Upload & Select Target Study Formats</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnUploadModalClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <!-- Step 1: Dropzone -->
          <div class="upload-dropzone" id="modalDropzone">
            <div style="font-size: 36px; margin-bottom: 8px;">📄</div>
            <h4 style="font-weight: 700; margin-bottom: 4px;">Drag & Drop PDF or Textbook Here</h4>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 12px;">Supports PDF, DOCX, TXT, and Markdown (Up to 600 MB)</p>
            <input type="file" id="modalFileInput" style="display: none;" accept=".pdf,.docx,.doc,.txt,.md">
            <button type="button" class="btn btn-primary" id="btnBrowseModal">Browse Local File</button>
            <div id="modalSelectedFileInfo" style="margin-top: 12px; font-size: var(--text-xs); color: var(--accent-cyan); font-weight: 600;"></div>
          </div>

          <!-- Step 2: Multi-Format Selection Tiles -->
          <div style="margin-top: 20px;">
            <label style="font-size: var(--text-xs); font-weight: 700; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 10px;">
              ⚡ Select Target Study Outputs to Generate
            </label>
            <div class="format-picker-grid" style="margin: 0; grid-template-columns: repeat(3, 1fr);">
              <label class="format-tile-card selected" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">📝</span>
                  <input type="checkbox" name="targetFormats" value="notes" checked>
                </div>
                <div class="format-name">Cornell Notes</div>
                <div class="format-desc">Structured 3-zone notes</div>
              </label>

              <label class="format-tile-card selected" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">🎴</span>
                  <input type="checkbox" name="targetFormats" value="flashcards" checked>
                </div>
                <div class="format-name">3D Flashcards</div>
                <div class="format-desc">Depth flip & mastery</div>
              </label>

              <label class="format-tile-card selected" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">⏱️</span>
                  <input type="checkbox" name="targetFormats" value="exam" checked>
                </div>
                <div class="format-name">Mock Exam</div>
                <div class="format-desc">Timed quiz & explanations</div>
              </label>

              <label class="format-tile-card" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">📊</span>
                  <input type="checkbox" name="targetFormats" value="presentation">
                </div>
                <div class="format-name">Slide Deck</div>
                <div class="format-desc">Presentation studio</div>
              </label>

              <label class="format-tile-card" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">🧠</span>
                  <input type="checkbox" name="targetFormats" value="mindmap">
                </div>
                <div class="format-name">Mind Map</div>
                <div class="format-desc">Node-link tree</div>
              </label>

              <label class="format-tile-card" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; width: 100%;">
                  <span style="font-size: 20px;">🎙️</span>
                  <input type="checkbox" name="targetFormats" value="audio_lesson">
                </div>
                <div class="format-name">Audio Lecture</div>
                <div class="format-desc">Waveform & synced audio</div>
              </label>
            </div>
          </div>

          <!-- Dynamic Pipeline Animation Box -->
          <div id="modalPipelineBox" style="display: none; margin-top: 20px; background: var(--bg-card); border: 1px solid var(--border-default); border-radius: var(--radius-xl); padding: 20px; text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;" id="pipelineAnimationIcon">⚡</div>
            <div style="font-size: var(--text-sm); font-weight: 700; color: var(--accent-cyan); margin-bottom: 4px;" id="pipelineStageText">Parsing Document & Extracting High-Yield Concepts...</div>
            <div style="font-size: 11.5px; color: var(--text-secondary);" id="pipelineSubtext">Synthesizing Cornell Notes, 3D Flashcards, and Timed Mock Exam</div>
          </div>
        </div>

        <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 10px; padding: 16px 24px; border-top: 1px solid var(--border-subtle);">
          <button type="button" class="btn" id="btnUploadCancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="btnUploadSubmit" disabled>
            ⚡ Transform into Study Formats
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
        fileInfo.textContent = `✓ Selected: ${this.selectedFile.name} (${Math.round(this.selectedFile.size / 1024)} KB)`;
        submitBtn.disabled = false;
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.selectedFile = e.dataTransfer.files[0];
        fileInfo.textContent = `✓ Selected: ${this.selectedFile.name} (${Math.round(this.selectedFile.size / 1024)} KB)`;
        submitBtn.disabled = false;
      }
    });

    // Toggle tile selection visually when checkbox changes
    this.modalEl.querySelectorAll('input[name="targetFormats"]').forEach(chk => {
      chk.addEventListener('change', () => {
        chk.closest('.format-tile-card').classList.toggle('selected', chk.checked);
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
    const submitBtn = this.modalEl.querySelector('#btnUploadSubmit');
    const pipelineBox = this.modalEl.querySelector('#modalPipelineBox');
    const stageText = this.modalEl.querySelector('#pipelineStageText');
    const stageIcon = this.modalEl.querySelector('#pipelineAnimationIcon');

    submitBtn.disabled = true;
    pipelineBox.style.display = 'block';

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    try {
      stageIcon.textContent = '📄';
      stageText.textContent = 'Extracting Text, Semantic Hierarchy & Images...';

      const uploadRes = await APIClient.uploadDocument(formData);
      const doc = uploadRes.document;

      // Update active document in state
      store.setActiveDocument(doc);

      // Pre-synthesize the primary requested format
      stageIcon.textContent = '⚡';
      stageText.textContent = 'Generating Formatted Study Workspace...';

      // Switch directly to workspace
      setTimeout(() => {
        this.close();
        store.setView('viewer');
      }, 600);
    } catch (err) {
      alert(`Upload error: ${err.message}`);
      pipelineBox.style.display = 'none';
      submitBtn.disabled = false;
    }
  }
}
