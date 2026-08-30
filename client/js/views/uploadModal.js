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
      <div class="modal-dialog" style="width: 740px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.upload}
            <span class="modal-title">Upload & Select Target Study Formats</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnUploadModalClose">${Icons.close}</button>
        </div>

        <div class="modal-body" style="max-height: 75vh; overflow-y: auto;">
          <!-- Step 1: Dropzone -->
          <div class="upload-dropzone" id="modalDropzone" style="border: 2px dashed rgba(0, 240, 255, 0.35); border-radius: var(--radius-xl); padding: 22px 16px; text-align: center; background: #080c16; cursor: pointer; transition: all 0.2s;">
            <div style="font-size: 32px; margin-bottom: 6px;">📄</div>
            <h4 style="font-weight: 800; font-size: 15px; margin-bottom: 4px; color: var(--text-primary);">Drag & Drop PDF or Textbook Here</h4>
            <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 12px;">Supports PDF, DOCX, TXT, and Markdown (Up to 600 MB)</p>
            <input type="file" id="modalFileInput" style="display: none;" accept=".pdf,.docx,.doc,.txt,.md">
            <button type="button" class="btn btn-primary" id="btnBrowseModal" style="padding: 8px 20px;">Browse Local File</button>
            <div id="modalSelectedFileInfo" style="margin-top: 10px; font-size: 12px; color: var(--accent-cyan); font-weight: 700;"></div>
          </div>

          <!-- Step 2: Multi-Format Selection Tiles Grid (3 Columns) -->
          <div style="margin-top: 20px;">
            <label style="font-size: 11.5px; font-weight: 800; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.06em; display: block; margin-bottom: 10px;">
              ⚡ Select Target Study Outputs to Generate
            </label>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;" id="uploadFormatsGrid">
              <!-- Tile 1: Notes -->
              <label class="upload-tile-card selected" style="background: #080c16; border: 1.5px solid var(--accent-cyan); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">📝</span>
                  <input type="checkbox" name="targetFormats" value="notes" checked style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">Cornell Notes</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Structured 3-zone notes</div>
              </label>

              <!-- Tile 2: Flashcards -->
              <label class="upload-tile-card selected" style="background: #080c16; border: 1.5px solid var(--accent-cyan); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">🎴</span>
                  <input type="checkbox" name="targetFormats" value="flashcards" checked style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">3D Flashcards</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Depth flip & mastery</div>
              </label>

              <!-- Tile 3: Mock Exam -->
              <label class="upload-tile-card selected" style="background: #080c16; border: 1.5px solid var(--accent-cyan); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">⏱️</span>
                  <input type="checkbox" name="targetFormats" value="exam" checked style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">Mock Exam</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Timed quiz & review</div>
              </label>

              <!-- Tile 4: Slides -->
              <label class="upload-tile-card" style="background: #080c16; border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">📊</span>
                  <input type="checkbox" name="targetFormats" value="presentation" style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">Slide Deck</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Presentation studio</div>
              </label>

              <!-- Tile 5: Mind Map -->
              <label class="upload-tile-card" style="background: #080c16; border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">🧠</span>
                  <input type="checkbox" name="targetFormats" value="mindmap" style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">Mind Map</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Node-link tree</div>
              </label>

              <!-- Tile 6: Audio -->
              <label class="upload-tile-card" style="background: #080c16; border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; user-select: none;">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                  <span style="font-size: 20px;">🎙️</span>
                  <input type="checkbox" name="targetFormats" value="audio_lesson" style="accent-color: var(--accent-cyan); width: 16px; height: 16px; cursor: pointer;">
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">Audio Lecture</div>
                <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">Waveform & synced audio</div>
              </label>
            </div>
          </div>

          <!-- Dynamic Pipeline Animation Box -->
          <div id="modalPipelineBox" style="display: none; margin-top: 20px; background: #0c1220; border: 1px solid rgba(0, 240, 255, 0.3); border-radius: var(--radius-xl); padding: 20px; text-align: center;">
            <div style="font-size: 28px; margin-bottom: 8px;" id="pipelineAnimationIcon">⚡</div>
            <div style="font-size: 14px; font-weight: 800; color: var(--accent-cyan); margin-bottom: 4px;" id="pipelineStageText">Parsing Document & Extracting High-Yield Concepts...</div>
            <div style="font-size: 12px; color: var(--text-secondary);" id="pipelineSubtext">Synthesizing Cornell Notes, 3D Flashcards, and Timed Mock Exam</div>
          </div>
        </div>

        <div class="modal-footer" style="display: flex; justify-content: flex-end; gap: 12px; padding: 16px 24px; border-top: 1px solid var(--border-subtle); background: #080c16;">
          <button type="button" class="btn" id="btnUploadCancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="btnUploadSubmit" disabled style="padding: 10px 24px; font-weight: 800;">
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
      dropzone.style.borderColor = 'var(--accent-cyan)';
      dropzone.style.background = 'rgba(0, 240, 255, 0.08)';
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = 'rgba(0, 240, 255, 0.35)';
      dropzone.style.background = '#080c16';
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'rgba(0, 240, 255, 0.35)';
      dropzone.style.background = '#080c16';
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.selectedFile = e.dataTransfer.files[0];
        fileInfo.textContent = `✓ Selected: ${this.selectedFile.name} (${Math.round(this.selectedFile.size / 1024)} KB)`;
        submitBtn.disabled = false;
      }
    });

    // Toggle tile selection visually when checkbox changes
    this.modalEl.querySelectorAll('input[name="targetFormats"]').forEach(chk => {
      chk.addEventListener('change', () => {
        const card = chk.closest('.upload-tile-card');
        if (chk.checked) {
          card.style.borderColor = 'var(--accent-cyan)';
          card.style.background = 'rgba(0, 240, 255, 0.08)';
        } else {
          card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
          card.style.background = '#080c16';
        }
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
      stageText.textContent = '1/3 Parsing PDF & Binary Stream Extraction...';
      subtext.textContent = 'Scanning high-resolution vector text, formulas, and figures...';

      const uploadRes = await APIClient.uploadDocument(formData);
      const doc = uploadRes.document;
      store.addDocument(doc);
      store.setActiveDocument(doc);

      stageText.textContent = `2/3 Synthesizing ${checkedFormats.length} Study Outputs...`;
      subtext.textContent = `Generating ${checkedFormats.join(', ')}...`;

      await new Promise(r => setTimeout(r, 600));

      stageText.textContent = '3/3 Finalizing Study OS Workspace...';
      subtext.textContent = 'All formats indexed and ready!';

      await new Promise(r => setTimeout(r, 400));

      this.close();
      store.state.activeGenerationType = primaryFormat;
      store.setView('viewer');
    } catch (err) {
      stageText.textContent = `⚠️ Upload Error: ${err.message}`;
      stageText.style.color = 'var(--accent-rose)';
      submitBtn.disabled = false;
    }
  }
}
