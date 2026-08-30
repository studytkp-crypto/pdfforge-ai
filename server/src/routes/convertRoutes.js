import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { config } from '../config.js';
import { authenticate } from '../middleware/auth.js';
import { extractTextFromDocument } from '../ai/textExtractor.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, config.uploadDir),
  filename: (req, file, cb) => cb(null, `convert_${Date.now()}_${path.extname(file.originalname)}`)
});

// Up to 600 MB File Uploads Supported
const upload = multer({
  storage,
  limits: { fileSize: 600 * 1024 * 1024 } // 600 MB
});

// Universal Any-File to Ultra-Structured Branded PDF Generator Endpoint
router.post('/to-branded-pdf', authenticate, upload.single('file'), async (req, res) => {
  try {
    let documentTitle = req.body.title || 'Executive Knowledge Document';
    let documentContent = req.body.content || '';
    let category = req.body.category || 'Curated Study Material';
    let extractedImages = [];

    if (req.file) {
      documentTitle = req.body.title || req.file.originalname;
      const extracted = await extractTextFromDocument(req.file.path, req.file.mimetype, req.file.originalname);
      documentContent = extracted.textContent;
      extractedImages = extracted.images || [];
    }

    if (!documentContent || documentContent.trim() === '') {
      return res.status(400).json({ success: false, error: 'No document content provided to convert.' });
    }

    const timestamp = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const docId = `PDF_${Date.now().toString(36).toUpperCase()}`;

    // Structure raw document into high-impact sections & integrate extracted images
    const structuredBodyHtml = formatDocumentIntoStructuredSections(documentContent, extractedImages);

    // Render Ultra-Structured, Publication-Grade HTML Document for High-Resolution PDF Print / Export
    const brandedHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(documentTitle)} — StudyPdfAI Certified Document</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;600&display=swap');
    
    @page {
      size: A4;
      margin: 22mm 18mm 22mm 18mm;
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: 'Inter', sans-serif;
        font-size: 8.5pt;
        color: #64748b;
      }
      @top-left {
        content: "StudyPdfAI • Certified Knowledge Document";
        font-family: 'Inter', sans-serif;
        font-size: 8pt;
        color: #94a3b8;
        font-weight: 600;
        text-transform: uppercase;
      }
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.75;
      font-size: 10.5pt;
      padding: 0;
    }

    /* 1. Header Banner */
    .brand-header-banner {
      border-bottom: 2.5px solid #0284c7;
      padding-bottom: 16px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .brand-title-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-logo-text {
      font-size: 18pt;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.03em;
    }

    .brand-logo-text span {
      color: #0284c7;
      background: linear-gradient(135deg, #0284c7, #6366f1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .brand-tagline {
      font-size: 8.5pt;
      color: #64748b;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .doc-badge-id {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 6px 12px;
      text-align: right;
      font-size: 8.5pt;
    }

    /* 2. Document Executive Meta Header */
    .executive-meta-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 4px solid #0284c7;
      border-radius: 8px;
      padding: 16px 20px;
      margin-bottom: 28px;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 16px;
      break-inside: avoid;
    }

    .meta-col strong {
      display: block;
      font-size: 7.5pt;
      color: #64748b;
      text-transform: uppercase;
      font-weight: 700;
      margin-bottom: 3px;
      letter-spacing: 0.04em;
    }

    .meta-col span {
      font-size: 9.5pt;
      font-weight: 700;
      color: #0f172a;
    }

    /* 3. Document Main Title */
    .document-main-title {
      font-size: 24pt;
      font-weight: 900;
      color: #0f172a;
      line-height: 1.25;
      letter-spacing: -0.02em;
      margin-bottom: 24px;
    }

    /* 4. Structured Sections */
    .content-section {
      margin-bottom: 28px;
      break-inside: avoid;
    }

    .section-heading {
      font-size: 14pt;
      font-weight: 800;
      color: #0f172a;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 6px;
      margin-top: 24px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-heading-badge {
      display: inline-block;
      background: #e0f2fe;
      color: #0369a1;
      font-size: 9pt;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .section-paragraph {
      margin-bottom: 12px;
      font-size: 10.5pt;
      color: #1e293b;
      line-height: 1.8;
      text-align: justify;
    }

    /* 5. Callout Boxes */
    .callout-box {
      border-radius: 8px;
      padding: 14px 18px;
      margin: 18px 0;
      font-size: 10pt;
      line-height: 1.65;
      break-inside: avoid;
    }

    .callout-takeaway {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-left: 4px solid #16a34a;
      color: #14532d;
    }

    .callout-definition {
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-left: 4px solid #2563eb;
      color: #1e3a8a;
    }

    .callout-warning {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-left: 4px solid #d97706;
      color: #78350f;
    }

    /* 6. Extracted & Contextual Figures */
    .figure-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 14px;
      margin: 20px 0;
      text-align: center;
      break-inside: avoid;
    }

    .figure-image {
      max-width: 100%;
      max-height: 380px;
      object-fit: contain;
      border-radius: 6px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      margin: 0 auto 10px auto;
      display: block;
    }

    .figure-caption {
      font-size: 8.5pt;
      font-weight: 600;
      color: #64748b;
      margin-top: 6px;
    }

    /* 7. Bullet Lists & Tables */
    ul.structured-list {
      margin: 12px 0 16px 24px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    ul.structured-list li {
      font-size: 10.5pt;
      color: #1e293b;
      line-height: 1.6;
    }

    table.structured-table {
      width: 100%;
      border-collapse: collapse;
      margin: 18px 0;
      font-size: 9.5pt;
      break-inside: avoid;
    }

    table.structured-table th, table.structured-table td {
      border: 1px solid #e2e8f0;
      padding: 10px 14px;
      text-align: left;
    }

    table.structured-table th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      font-size: 9pt;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    table.structured-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    /* 8. Verification Footer */
    .studypdfai-brand-footer {
      margin-top: 48px;
      border-top: 1.5px solid #e2e8f0;
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8.5pt;
      color: #64748b;
      break-inside: avoid;
    }

    .seal-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 700;
      color: #0284c7;
    }
  </style>
</head>
<body>
  <!-- Header Banner -->
  <div class="brand-header-banner">
    <div class="brand-title-group">
      <div class="brand-logo-text">StudyPdfAI <span>AI</span></div>
      <div class="brand-tagline">| Certified Knowledge Document</div>
    </div>
    <div class="doc-badge-id">
      <div style="font-size: 7.5pt; font-weight: 700; color: #0284c7;">CERTIFIED ID</div>
      <div style="font-family: 'Fira Code', monospace; font-weight: 600;">${docId}</div>
    </div>
  </div>

  <!-- Executive Meta Header -->
  <div class="executive-meta-card">
    <div class="meta-col">
      <strong>Document Subject</strong>
      <span>${escapeHtml(documentTitle)}</span>
    </div>
    <div class="meta-col">
      <strong>Issued Date</strong>
      <span>${timestamp}</span>
    </div>
    <div class="meta-col">
      <strong>Category</strong>
      <span>${escapeHtml(category)}</span>
    </div>
  </div>

  <!-- Document Title -->
  <h1 class="document-main-title">${escapeHtml(documentTitle)}</h1>

  <!-- Structured Formatted Body with Smart Figures & Sections -->
  <div class="document-body-flow">
    ${structuredBodyHtml}
  </div>

  <!-- Verification Seal Footer -->
  <div class="studypdfai-brand-footer">
    <div class="seal-badge">
      ⚡ Verified by StudyPdfAI Knowledge Engine • https://studypdfai.ai
    </div>
    <div>
      Certified Educational & Research Material
    </div>
  </div>
</body>
</html>
    `;

    return res.json({
      success: true,
      documentId: docId,
      title: documentTitle,
      brandedHtml
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Conversion error: ${err.message}` });
  }
});

/**
 * Intelligent Document Sectionizer & Image Placement Formatter
 */
function formatDocumentIntoStructuredSections(rawText, extractedImages = []) {
  const paragraphs = rawText.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  let html = '';
  let sectionIndex = 1;
  let imageIndex = 0;

  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i].trim();

    // 1. Heading Detection
    if (p.startsWith('# ') || p.startsWith('## ') || p.startsWith('### ') || (p.length < 60 && !p.endsWith('.'))) {
      const cleanHeading = p.replace(/^#+\s*/, '');
      html += `
        <div class="section-heading">
          <span class="section-heading-badge">0${sectionIndex}</span>
          <span>${escapeHtml(cleanHeading)}</span>
        </div>
      `;
      sectionIndex++;
      continue;
    }

    // 2. Callout Detection (Definitions / Takeaways)
    if (p.toLowerCase().includes('definition:') || p.toLowerCase().includes('key concept:') || p.toLowerCase().includes('rule:')) {
      html += `
        <div class="callout-box callout-definition">
          <strong>📖 Essential Principle:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    } else if (p.toLowerCase().includes('important:') || p.toLowerCase().includes('note:') || p.toLowerCase().includes('takeaway:')) {
      html += `
        <div class="callout-box callout-takeaway">
          <strong>💡 Key Takeaway:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    } else if (p.toLowerCase().includes('warning:') || p.toLowerCase().includes('danger:') || p.toLowerCase().includes('pitfall:')) {
      html += `
        <div class="callout-box callout-warning">
          <strong>⚠️ Critical Precaution:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    }

    // 3. Standard Paragraph Text
    html += `<p class="section-paragraph">${escapeHtml(p)}</p>`;

    // 4. Smart In-Context Image Placement (Places extracted images right after relevant sections)
    if (imageIndex < extractedImages.length && (i === 1 || i % 4 === 0)) {
      const img = extractedImages[imageIndex];
      html += `
        <div class="figure-card">
          <img src="${img.dataUri}" class="figure-image" alt="Figure 0${imageIndex + 1}">
          <div class="figure-caption">Figure 0${imageIndex + 1}: Extracted Source Illustration & Technical Diagram</div>
        </div>
      `;
      imageIndex++;
    }
  }

  // If there are leftover extracted images, append them in a visual gallery section
  while (imageIndex < extractedImages.length) {
    const img = extractedImages[imageIndex];
    html += `
      <div class="figure-card">
        <img src="${img.dataUri}" class="figure-image" alt="Figure 0${imageIndex + 1}">
        <div class="figure-caption">Figure 0${imageIndex + 1}: Contextual Reference Illustration</div>
      </div>
    `;
    imageIndex++;
  }

  return html;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default router;
