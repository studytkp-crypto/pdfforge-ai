import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { config } from '../config.js';
import { extractTextFromDocument } from '../ai/textExtractor.js';
import { getCookie } from '../middleware/auth.js';
import jwt from 'jsonwebtoken';
import { db } from '../database.js';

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

/**
 * Optional Authentication Helper
 */
function optionalAuth(req, res, next) {
  let token = getCookie(req, 'auth_token');
  if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (token) {
    try {
      const decoded = jwt.verify(token, config.jwtSecret);
      req.user = db.findUserById(decoded.userId) || (decoded.email ? db.findUserByEmail(decoded.email) : null);
    } catch (e) {}
  }
  next();
}

/**
 * Primary Universal 'Any File to PDF' Conversion Endpoint
 */
router.post('/to-branded-pdf', optionalAuth, upload.single('file'), async (req, res) => {
  try {
    let documentTitle = req.body.title || 'Knowledge Document';
    let documentContent = req.body.content || '';
    let category = req.body.category || 'General';
    let author = req.body.author || (req.user ? req.user.name : 'StudyPdfAI Document Engine');
    let template = req.body.template || 'academic'; // 'academic', 'executive', 'minimal', 'developer'
    let paperSize = req.body.paperSize || 'A4'; // 'A4', 'letter'
    let accentColor = req.body.accentColor || '#0284c7';
    let showSeal = req.body.showSeal !== 'false' && req.body.showSeal !== false;
    let showPageNumbers = req.body.showPageNumbers !== 'false' && req.body.showPageNumbers !== false;
    let extractedImages = [];
    let detectedType = 'text';

    if (req.file) {
      if (!req.body.title || req.body.title === 'Knowledge Document') {
        documentTitle = path.basename(req.file.originalname, path.extname(req.file.originalname));
      }
      const extracted = await extractTextFromDocument(req.file.path, req.file.mimetype, req.file.originalname);
      documentContent = extracted.textContent || documentContent;
      extractedImages = extracted.images || [];
      detectedType = extracted.detectedType || 'text';
    }

    if (!documentContent || documentContent.trim() === '') {
      return res.status(400).json({ success: false, error: 'No document content provided to convert.' });
    }

    const timestamp = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const docId = `SPDF-${Date.now().toString(36).toUpperCase()}`;

    // Render publication-grade printable HTML
    const brandedHtml = renderDocumentHtml({
      documentTitle,
      documentContent,
      category,
      author,
      template,
      paperSize,
      accentColor,
      showSeal,
      showPageNumbers,
      extractedImages,
      detectedType,
      docId,
      timestamp
    });

    return res.json({
      success: true,
      documentId: docId,
      title: documentTitle,
      template,
      detectedType,
      imageCount: extractedImages.length,
      brandedHtml
    });
  } catch (err) {
    console.error('[Convert Error]:', err);
    return res.status(500).json({ success: false, error: `Conversion error: ${err.message}` });
  }
});

/**
 * Quick direct preview endpoint for raw HTML rendering
 */
router.post('/preview-raw', optionalAuth, upload.single('file'), async (req, res) => {
  try {
    let documentTitle = req.body.title || 'Untitled Document';
    let documentContent = req.body.content || '';
    let template = req.body.template || 'academic';

    if (req.file) {
      documentTitle = path.basename(req.file.originalname, path.extname(req.file.originalname));
      const extracted = await extractTextFromDocument(req.file.path, req.file.mimetype, req.file.originalname);
      documentContent = extracted.textContent;
    }

    const brandedHtml = renderDocumentHtml({
      documentTitle,
      documentContent,
      template,
      category: 'Direct Preview',
      author: 'Author',
      docId: `PREV-${Date.now().toString(36).toUpperCase()}`,
      timestamp: new Date().toLocaleDateString('en-US')
    });

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(brandedHtml);
  } catch (e) {
    res.status(500).send(`<h3>Preview Generation Failed</h3><p>${e.message}</p>`);
  }
});

/**
 * Master Template Renderer: Generates Pixel-Perfect CSS @page Printable Documents
 */
function renderDocumentHtml(options) {
  const {
    documentTitle = 'Knowledge Document',
    documentContent = '',
    category = 'General',
    author = 'StudyPdfAI Engine',
    template = 'academic',
    paperSize = 'A4',
    accentColor = '#0284c7',
    showSeal = true,
    showPageNumbers = true,
    extractedImages = [],
    detectedType = 'text',
    docId = 'SPDF-001',
    timestamp = new Date().toLocaleDateString('en-US')
  } = options;

  const bodyHtml = formatContentToHtml(documentContent, extractedImages, template);

  // Template-specific style injections
  let templateStyles = '';
  if (template === 'executive') {
    templateStyles = `
      body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; line-height: 1.7; font-size: 10pt; }
      .header-card { background: #0f172a; color: #ffffff; border-radius: 8px; padding: 22px 24px; margin-bottom: 24px; }
      .header-card h1 { color: #ffffff; font-size: 20pt; margin: 6px 0; font-weight: 800; letter-spacing: -0.02em; }
      .header-card .meta-row { display: flex; gap: 20px; font-size: 8.5pt; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; }
      .executive-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-bottom: 24px; }
      .executive-grid .col-label { font-size: 7.5pt; font-weight: 700; color: #64748b; text-transform: uppercase; }
      .executive-grid .col-val { font-size: 9.5pt; font-weight: 700; color: #0f172a; }
      .section-h2 { font-size: 13pt; font-weight: 800; color: #0f172a; border-bottom: 2px solid ${accentColor}; padding-bottom: 4px; margin: 24px 0 12px 0; }
    `;
  } else if (template === 'minimal') {
    templateStyles = `
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Georgia, serif; color: #1e293b; line-height: 1.85; font-size: 10.5pt; }
      .minimal-title { font-size: 24pt; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; margin-bottom: 8px; }
      .minimal-meta { font-size: 9pt; color: #64748b; margin-bottom: 30px; border-bottom: 1px solid #e2e8f0; padding-bottom: 14px; }
      .section-h2 { font-size: 14pt; font-weight: 700; color: #0f172a; margin: 28px 0 12px 0; }
    `;
  } else if (template === 'developer') {
    templateStyles = `
      body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; line-height: 1.65; font-size: 9.5pt; }
      .dev-header { background: #1e293b; color: #f8fafc; border-radius: 6px; padding: 16px 20px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
      .dev-title { font-family: 'JetBrains Mono', 'Fira Code', monospace; font-size: 16pt; font-weight: 700; color: #38bdf8; }
      pre, code { font-family: 'JetBrains Mono', 'Fira Code', monospace; }
      pre { background: #0f172a; color: #f8fafc; border-radius: 6px; padding: 14px; font-size: 8.5pt; overflow-x: auto; line-height: 1.5; margin: 16px 0; border-left: 4px solid ${accentColor}; }
      .section-h2 { font-size: 12.5pt; font-weight: 800; color: #0f172a; background: #f1f5f9; padding: 6px 12px; border-radius: 4px; border-left: 4px solid ${accentColor}; margin: 20px 0 10px 0; }
    `;
  } else {
    // Default: Academic & Study Guide
    templateStyles = `
      body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; line-height: 1.75; font-size: 10pt; }
      .academic-banner { border-bottom: 2.5px solid ${accentColor}; padding-bottom: 14px; margin-bottom: 22px; display: flex; justify-content: space-between; align-items: center; }
      .academic-brand { font-size: 16pt; font-weight: 900; color: #0f172a; letter-spacing: -0.02em; }
      .academic-brand span { color: ${accentColor}; }
      .doc-meta-card { background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid ${accentColor}; border-radius: 6px; padding: 12px 18px; margin-bottom: 24px; display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 14px; }
      .meta-label { font-size: 7.5pt; font-weight: 700; color: #64748b; text-transform: uppercase; }
      .meta-val { font-size: 9.5pt; font-weight: 700; color: #0f172a; }
      .main-h1 { font-size: 22pt; font-weight: 900; color: #0f172a; line-height: 1.25; margin-bottom: 20px; letter-spacing: -0.02em; }
      .section-h2 { font-size: 13pt; font-weight: 800; color: #0f172a; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; margin: 24px 0 12px 0; display: flex; align-items: center; gap: 8px; }
      .section-badge { background: #e0f2fe; color: #0369a1; font-size: 8.5pt; font-weight: 800; padding: 2px 7px; border-radius: 4px; }
    `;
  }

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(documentTitle)} — Any File to PDF</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&family=Sora:wght@600;700;800&display=swap');
    
    @page {
      size: ${paperSize};
      margin: 20mm 18mm 20mm 18mm;
      ${showPageNumbers ? `
      @bottom-right {
        content: "Page " counter(page) " of " counter(pages);
        font-family: 'Inter', sans-serif;
        font-size: 8pt;
        color: #64748b;
      }
      ` : ''}
      @top-left {
        content: "StudyPdfAI • Any File to PDF";
        font-family: 'Inter', sans-serif;
        font-size: 7.5pt;
        color: #94a3b8;
        font-weight: 600;
        text-transform: uppercase;
      }
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    ${templateStyles}

    /* Universal Content Components */
    p { margin-bottom: 12px; text-align: justify; }
    
    .callout-box {
      border-radius: 6px;
      padding: 12px 16px;
      margin: 16px 0;
      font-size: 9.5pt;
      line-height: 1.6;
      break-inside: avoid;
    }
    .callout-takeaway { background: #f0fdf4; border: 1px solid #bbf7d0; border-left: 4px solid #16a34a; color: #14532d; }
    .callout-definition { background: #eff6ff; border: 1px solid #bfdbfe; border-left: 4px solid #2563eb; color: #1e3a8a; }
    .callout-warning { background: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #d97706; color: #78350f; }

    .figure-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 10px;
      margin: 18px 0;
      text-align: center;
      break-inside: avoid;
    }
    .figure-image {
      max-width: 100%;
      max-height: 380px;
      object-fit: contain;
      border-radius: 4px;
      display: block;
      margin: 0 auto 8px auto;
    }
    .figure-caption {
      font-size: 8pt;
      font-weight: 600;
      color: #64748b;
    }

    table.styled-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
      font-size: 9pt;
      break-inside: avoid;
    }
    table.styled-table th, table.styled-table td {
      border: 1px solid #cbd5e1;
      padding: 8px 12px;
      text-align: left;
    }
    table.styled-table th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
      font-size: 8.5pt;
      text-transform: uppercase;
    }
    table.styled-table tr:nth-child(even) td {
      background: #f8fafc;
    }

    ul, ol {
      margin: 10px 0 14px 22px;
    }
    li {
      margin-bottom: 5px;
      line-height: 1.6;
    }

    .doc-footer-seal {
      margin-top: 40px;
      border-top: 1.5px solid #e2e8f0;
      padding-top: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8pt;
      color: #64748b;
      break-inside: avoid;
    }
    .seal-text {
      font-weight: 700;
      color: ${accentColor};
    }
  </style>
</head>
<body>

  <!-- Academic Template Header -->
  ${template === 'academic' ? `
  <div class="academic-banner">
    <div class="academic-brand">StudyPdfAI <span>PDF</span></div>
    <div style="font-size: 8pt; background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 8px; font-family: 'JetBrains Mono', monospace; font-weight: 600;">
      ID: ${docId}
    </div>
  </div>
  <div class="doc-meta-card">
    <div>
      <div class="meta-label">Subject / Title</div>
      <div class="meta-val">${escapeHtml(documentTitle)}</div>
    </div>
    <div>
      <div class="meta-label">Author / Source</div>
      <div class="meta-val">${escapeHtml(author)}</div>
    </div>
    <div>
      <div class="meta-label">Date Generated</div>
      <div class="meta-val">${timestamp}</div>
    </div>
  </div>
  <h1 class="main-h1">${escapeHtml(documentTitle)}</h1>
  ` : ''}

  <!-- Executive Template Header -->
  ${template === 'executive' ? `
  <div class="header-card">
    <div class="meta-row">
      <span>Official Publication</span>
      <span>•</span>
      <span>Document ID: ${docId}</span>
    </div>
    <h1>${escapeHtml(documentTitle)}</h1>
    <div class="meta-row">
      <span>Author: ${escapeHtml(author)}</span>
      <span>•</span>
      <span>Date: ${timestamp}</span>
    </div>
  </div>
  <div class="executive-grid">
    <div>
      <div class="col-label">Category</div>
      <div class="col-val">${escapeHtml(category)}</div>
    </div>
    <div>
      <div class="col-label">Classification</div>
      <div class="col-val">Certified Document</div>
    </div>
    <div>
      <div class="col-label">Format</div>
      <div class="col-val">Publication PDF</div>
    </div>
  </div>
  ` : ''}

  <!-- Minimal Template Header -->
  ${template === 'minimal' ? `
  <h1 class="minimal-title">${escapeHtml(documentTitle)}</h1>
  <div class="minimal-meta">${escapeHtml(author)} • ${timestamp} • ${escapeHtml(category)}</div>
  ` : ''}

  <!-- Developer Template Header -->
  ${template === 'developer' ? `
  <div class="dev-header">
    <div>
      <div class="dev-title">${escapeHtml(documentTitle)}</div>
      <div style="font-size: 8pt; color: #94a3b8; margin-top: 4px;">// Generated from ${escapeHtml(detectedType)} • ${timestamp}</div>
    </div>
    <div style="font-family: 'JetBrains Mono', monospace; font-size: 8pt; background: #0f172a; padding: 4px 8px; border-radius: 4px; color: #38bdf8;">
      REF: ${docId}
    </div>
  </div>
  ` : ''}

  <!-- Formatted Body Content -->
  <div class="document-content-wrapper">
    ${bodyHtml}
  </div>

  <!-- Verification Seal Footer -->
  ${showSeal ? `
  <div class="doc-footer-seal">
    <div class="seal-text">
      ⚡ Certified & Exported by StudyPdfAI • Any File to PDF Engine
    </div>
    <div>
      ${docId} • ${timestamp}
    </div>
  </div>
  ` : ''}

</body>
</html>
  `;
}

function formatContentToHtml(rawText, extractedImages = [], template = 'academic') {
  let html = '';
  let sectionIndex = 1;
  let imageIndex = 0;

  // Standalone image document or gallery
  if (extractedImages && extractedImages.length > 0 && (!rawText || rawText.trim().length === 0 || rawText.includes('[Image Document:'))) {
    extractedImages.forEach((img, idx) => {
      html += `
        <div class="figure-card standalone-figure-card">
          <img src="${img.dataUri}" class="figure-image" alt="Figure ${idx + 1}" />
          ${img.name ? `<div class="figure-caption">Visual Reference: ${escapeHtml(img.name)}</div>` : ''}
        </div>
      `;
    });
    return html;
  }

  if (!rawText || rawText.trim().length === 0) {
    if (extractedImages && extractedImages.length > 0) {
      extractedImages.forEach((img, idx) => {
        html += `
          <div class="figure-card standalone-figure-card">
            <img src="${img.dataUri}" class="figure-image" alt="Figure ${idx + 1}" />
            ${img.name ? `<div class="figure-caption">Visual Reference: ${escapeHtml(img.name)}</div>` : ''}
          </div>
        `;
      });
      return html;
    }
    return '<p>No content available.</p>';
  }

  // Check if rawText contains markdown code blocks
  if (rawText.includes('```')) {
    rawText = formatCodeBlocks(rawText);
  }

  // Check for markdown tables
  if (rawText.includes('|') && rawText.includes('---')) {
    rawText = formatMarkdownTables(rawText);
  }


  const paragraphs = rawText.split(/\n\s*\n/).filter(p => p.trim().length > 0);

  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i].trim();

    // Already converted HTML block (e.g. table or pre)
    if (p.startsWith('<pre') || p.startsWith('<table')) {
      html += p;
      continue;
    }

    // 1. Heading Detection
    if (p.startsWith('# ') || p.startsWith('## ') || p.startsWith('### ') || (p.length < 65 && !p.endsWith('.') && !p.includes('\n') && (p.startsWith('Section') || p.startsWith('Chapter') || p.endsWith(':')))) {
      const cleanHeading = p.replace(/^#+\s*/, '').replace(/:$/, '');
      const badge = template === 'academic' ? `<span class="section-badge">0${sectionIndex}</span>` : '';
      html += `
        <h2 class="section-h2">
          ${badge}
          <span>${escapeHtml(cleanHeading)}</span>
        </h2>
      `;
      sectionIndex++;
      continue;
    }

    // 2. Callout Detection (Definitions, Takeaways, Warnings)
    if (p.toLowerCase().includes('definition:') || p.toLowerCase().includes('key concept:') || p.toLowerCase().includes('principle:')) {
      html += `
        <div class="callout-box callout-definition">
          <strong>📖 Essential Definition:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    } else if (p.toLowerCase().includes('takeaway:') || p.toLowerCase().includes('key point:') || p.toLowerCase().includes('summary:')) {
      html += `
        <div class="callout-box callout-takeaway">
          <strong>💡 Key Takeaway:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    } else if (p.toLowerCase().includes('warning:') || p.toLowerCase().includes('caution:') || p.toLowerCase().includes('danger:')) {
      html += `
        <div class="callout-box callout-warning">
          <strong>⚠️ Warning & Pitfall:</strong> ${escapeHtml(p)}
        </div>
      `;
      continue;
    }

    // 3. Bullet list detection
    if (p.split('\n').every(line => line.trim().startsWith('- ') || line.trim().startsWith('* ') || /^\d+\.\s/.test(line.trim()))) {
      const listItems = p.split('\n').map(line => `<li>${escapeHtml(line.replace(/^[-*]\s+|\d+\.\s+/, ''))}</li>`).join('');
      html += `<ul>${listItems}</ul>`;
      continue;
    }

    // 4. Standard Paragraph
    html += `<p>${escapeHtml(p)}</p>`;

    // 5. Image Placement
    if (imageIndex < extractedImages.length && (i === 0 || i % 3 === 0)) {
      const img = extractedImages[imageIndex];
      html += `
        <div class="figure-card">
          <img src="${img.dataUri}" class="figure-image" alt="Figure 0${imageIndex + 1}">
          <div class="figure-caption">Figure 0${imageIndex + 1}: ${escapeHtml(img.name || 'Extracted Visual Graphic')}</div>
        </div>
      `;
      imageIndex++;
    }
  }

  // Append any leftover images
  while (imageIndex < extractedImages.length) {
    const img = extractedImages[imageIndex];
    html += `
      <div class="figure-card">
        <img src="${img.dataUri}" class="figure-image" alt="Figure 0${imageIndex + 1}">
        <div class="figure-caption">Figure 0${imageIndex + 1}: ${escapeHtml(img.name || 'Visual Reference')}</div>
      </div>
    `;
    imageIndex++;
  }

  return html;
}

function formatCodeBlocks(text) {
  return text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre><code>${escapeHtml(code.trim())}</code></pre>`;
  });
}

function formatMarkdownTables(text) {
  return text.replace(/((?:\|[^\n]+\|\r?\n)+)/g, (match) => {
    const rows = match.trim().split(/\r?\n/);
    if (rows.length < 2) return match;

    const headers = rows[0].split('|').map(c => c.trim()).filter(Boolean);
    let tableHtml = '<table class="styled-table"><thead><tr>';
    headers.forEach(h => { tableHtml += `<th>${escapeHtml(h)}</th>`; });
    tableHtml += '</tr></thead><tbody>';

    for (let r = 2; r < rows.length; r++) {
      const cells = rows[r].split('|').map(c => c.trim()).filter(Boolean);
      if (cells.length > 0) {
        tableHtml += '<tr>';
        cells.forEach(cell => { tableHtml += `<td>${escapeHtml(cell)}</td>`; });
        tableHtml += '</tr>';
      }
    }
    tableHtml += '</tbody></table>';
    return tableHtml;
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export { renderDocumentHtml };
export default router;

