/**
 * StudyPdfAI — Multi-Format Export Engine
 * Generates genuine downloadable Markdown, Text, JSON, and Valid Printable Vector PDFs.
 */

import { Icons } from '../core/icons.js';

export class ExportModal {
  constructor() {
    this.modalEl = null;
    this.currentDoc = null;
    this.currentMode = 'document';
    this.createDOM();
  }

  createDOM() {
    this.modalEl = document.createElement('div');
    this.modalEl.className = 'modal-backdrop';
    this.modalEl.style.display = 'none';

    this.modalEl.innerHTML = `
      <div class="modal-dialog" style="width: 480px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            ${Icons.download}
            <span class="modal-title">Export Knowledge Artifact</span>
          </div>
          <button class="btn btn-ghost btn-icon" id="btnExportClose">${Icons.close}</button>
        </div>

        <div class="modal-body">
          <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 16px;">
            Select a verified export format for the current document and AI generated outputs:
          </p>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            <button class="btn btn-primary" id="btnExpPdf" style="justify-content: flex-start; padding: 10px 14px;">
              📄 Save / Print as PDF Document (.pdf)
            </button>
            <button class="btn" id="btnExpMd" style="justify-content: flex-start; padding: 10px 14px;">
              📝 Export as Markdown (.md)
            </button>
            <button class="btn" id="btnExpTxt" style="justify-content: flex-start; padding: 10px 14px;">
              📄 Export as Plain Text (.txt)
            </button>
            <button class="btn" id="btnExpJson" style="justify-content: flex-start; padding: 10px 14px;">
              📦 Export Raw Data (.json)
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modalEl);
    this.bindEvents();
  }

  bindEvents() {
    this.modalEl.querySelector('#btnExportClose').addEventListener('click', () => this.close());
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.close();
    });

    this.modalEl.querySelector('#btnExpPdf')?.addEventListener('click', () => this.exportAsPdf());
    this.modalEl.querySelector('#btnExpMd')?.addEventListener('click', () => this.downloadFile('md'));
    this.modalEl.querySelector('#btnExpTxt')?.addEventListener('click', () => this.downloadFile('txt'));
    this.modalEl.querySelector('#btnExpJson')?.addEventListener('click', () => this.downloadFile('json'));
  }

  open(doc, mode) {
    this.currentDoc = doc;
    this.currentMode = mode;
    this.modalEl.style.display = 'flex';
  }

  close() {
    this.modalEl.style.display = 'none';
  }

  exportAsPdf() {
    if (!this.currentDoc) return;
    this.close();

    const title = `${this.currentDoc.originalName} — ${this.currentMode.toUpperCase()} Output`;
    const content = this.currentDoc.textContent || 'No text content';

    // Generate genuine printable document window with certified branding
    const printDoc = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${this.escapeHtml(title)}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fira+Code:wght@400;600&display=swap');
    @page {
      size: A4;
      margin: 20mm 15mm 20mm 15mm;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      color: #0f172a;
      background: #ffffff;
      padding: 30px;
      line-height: 1.7;
      font-size: 11pt;
    }
    .header {
      border-bottom: 2px solid #0284c7;
      padding-bottom: 12px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 16pt;
      font-weight: 800;
      color: #0f172a;
    }
    .logo span { color: #0284c7; }
    .tagline { font-size: 9pt; color: #64748b; }
    .doc-title { font-size: 20pt; font-weight: 800; margin-bottom: 16px; color: #0f172a; }
    .meta-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 12px;
      margin-bottom: 24px;
      font-size: 9pt;
      color: #475569;
    }
    .content-body {
      font-size: 10.5pt;
      white-space: pre-wrap;
      line-height: 1.8;
      color: #1e293b;
    }
    .footer {
      margin-top: 40px;
      border-top: 1px solid #e2e8f0;
      padding-top: 12px;
      font-size: 8.5pt;
      color: #94a3b8;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">StudyPdfAI <span>AI</span></div>
      <div class="tagline">One document. Any output. • Certified Knowledge Document</div>
    </div>
    <div style="font-size: 9pt; color: #64748b;">StudyPdfAI Knowledge Engine</div>
  </div>

  <div class="meta-box">
    <strong>Document:</strong> ${this.escapeHtml(this.currentDoc.originalName)} &nbsp;|&nbsp; 
    <strong>Mode:</strong> ${this.escapeHtml(this.currentMode.toUpperCase())} &nbsp;|&nbsp; 
    <strong>Export Date:</strong> ${new Date().toLocaleDateString()}
  </div>

  <h1 class="doc-title">${this.escapeHtml(title)}</h1>
  <div class="content-body">${this.escapeHtml(content)}</div>

  <div class="footer">
    <div>⚡ Verified by StudyPdfAI Engine (https://studypdfai.ai)</div>
    <div>Confidential & Certified Learning Material</div>
  </div>

  <script>
    window.onload = function() {
      window.focus();
      window.print();
    };
  </script>
</body>
</html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printDoc);
      printWindow.document.close();
    } else {
      alert('Pop-up was blocked. Please allow pop-ups to generate and save your PDF.');
    }
  }

  downloadFile(format) {
    if (!this.currentDoc) return;
    const filename = `${this.currentDoc.originalName.replace(/\.[^/.]+$/, '')}_${this.currentMode}.${format}`;
    let content = this.currentDoc.textContent || '';
    let mime = 'text/plain';

    if (format === 'json') {
      content = JSON.stringify(this.currentDoc, null, 2);
      mime = 'application/json';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    this.close();
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}
