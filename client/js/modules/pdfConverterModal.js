/**
 * StudyPdfAI — Universal Any-File-to-Branded-PDF Converter Tool
 */

import { Icons } from '../core/icons.js';
import { APIClient } from '../core/api.js';

export class PdfConverterModal {
  constructor() {
    this.modalEl = null;
    this.currentBrandedHtml = null;
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 780px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.document}
            <span class="modal-title">Universal StudyPdfAI Branded PDF Converter</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnConverterClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 14px;">
            Convert any file, notes, research paper, DOCX, TXT, or markdown (up to 600 MB) into a certified, publication-grade PDF with official StudyPdfAI branding, page numbering, and verification seal.
          </p>

          <form id="convertPdfForm" style="display: flex; flex-direction: column; gap: 14px;">
            <div>
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Document Title</label>
              <input type="text" class="input" id="convTitleInput" placeholder="e.g. Master Study Guide" required>
            </div>

            <div>
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Select File to Convert (Optional, Max 600 MB)</label>
              <input type="file" id="convFileInput" class="input" accept=".pdf,.docx,.doc,.txt,.md,.csv">
            </div>

            <div>
              <label style="font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); margin-bottom: 4px; display: block;">Or Paste Text / Markdown / Code</label>
              <textarea class="input" id="convTextInput" rows="5" placeholder="Paste or type content here to format into a branded PDF..."></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 8px;">
              <button type="button" class="btn" id="btnConvCancel">Cancel</button>
              <button type="submit" class="btn btn-primary" id="btnConvGenerate">
                ⚡ Convert to Branded PDF
              </button>
            </div>
          </form>

          <!-- Result Area -->
          <div id="convResultArea" style="display: none; margin-top: 20px; border-top: 1px solid var(--border-subtle); padding-top: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="badge badge-emerald">✓ Branded Document Ready!</span>
              <button class="btn btn-primary" id="btnConvPrintNow" style="font-size: var(--text-xs); padding: 8px 16px;">
                🖨️ Open Print & Save as PDF
              </button>
            </div>
            <iframe id="convPreviewFrame" style="width: 100%; height: 300px; border: 1px solid var(--border-default); border-radius: var(--radius-md); background: #ffffff;"></iframe>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  bindEvents() {
    this.modalEl.querySelector('#btnConverterClose').addEventListener('click', () => this.close());
    this.modalEl.querySelector('#btnConvCancel').addEventListener('click', () => this.close());
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    const form = this.modalEl.querySelector('#convertPdfForm');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleConvert();
    });

    this.modalEl.querySelector('#btnConvPrintNow')?.addEventListener('click', () => {
      if (!this.currentBrandedHtml) return;
      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.write(this.currentBrandedHtml);
        printWin.document.close();
        printWin.focus();
        setTimeout(() => printWin.print(), 300);
      } else {
        const frame = this.modalEl.querySelector('#convPreviewFrame');
        if (frame && frame.contentWindow) {
          frame.contentWindow.print();
        }
      }
    });
  }

  open(defaultTitle = '', defaultContent = '') {
    this.modalEl.querySelector('#convTitleInput').value = defaultTitle;
    this.modalEl.querySelector('#convTextInput').value = defaultContent;
    this.modalEl.querySelector('#convFileInput').value = '';
    this.modalEl.querySelector('#convResultArea').style.display = 'none';
    this.currentBrandedHtml = null;
    this.modalEl.style.display = 'flex';
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  async handleConvert() {
    const title = this.modalEl.querySelector('#convTitleInput').value;
    const textContent = this.modalEl.querySelector('#convTextInput').value;
    const fileInput = this.modalEl.querySelector('#convFileInput');
    const submitBtn = this.modalEl.querySelector('#btnConvGenerate');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Formatting & Branding (up to 600MB)...';

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', textContent);
    if (fileInput.files && fileInput.files.length > 0) {
      formData.append('file', fileInput.files[0]);
    }

    try {
      const res = await APIClient.request('/convert/to-branded-pdf', {
        method: 'POST',
        body: formData
      });

      this.currentBrandedHtml = res.brandedHtml;
      const resultArea = this.modalEl.querySelector('#convResultArea');
      const frame = this.modalEl.querySelector('#convPreviewFrame');

      resultArea.style.display = 'block';
      frame.srcdoc = res.brandedHtml;
    } catch (err) {
      alert(`Conversion error: ${err.message}`);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '⚡ Convert to Branded PDF';
    }
  }
}
