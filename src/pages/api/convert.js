import { extractTextFromDocument } from '../../../server/src/ai/textExtractor.js';
import { renderDocumentHtml } from '../../../server/src/routes/convertRoutes.js';

export const prerender = false;

export async function POST({ request }) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let title = 'Knowledge Document';
    let author = 'StudyPdfAI';
    let template = 'academic';
    let paperSize = 'A4';
    let accentColor = '#0284c7';
    let showSeal = true;
    let showPageNumbers = true;
    let rawContent = '';
    let extractedText = '';
    let extractedImages = [];

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      title = formData.get('title') || title;
      author = formData.get('author') || author;
      template = formData.get('template') || template;
      paperSize = formData.get('paperSize') || paperSize;
      accentColor = formData.get('accentColor') || accentColor;
      showSeal = formData.get('showSeal') === 'true' || formData.get('showSeal') === true;
      showPageNumbers = formData.get('showPageNumbers') === 'true' || formData.get('showPageNumbers') === true;
      rawContent = formData.get('content') || '';

      const file = formData.get('file');
      if (file && typeof file === 'object' && file.name) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const extracted = await extractTextFromDocument(buffer, file.type, file.name);
        extractedText = extracted.textContent || extracted.text || '';
        extractedImages = extracted.images || [];
        if (!title || title === 'Knowledge Document') {
          title = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        }
      }
    } else {
      const body = await request.json();
      title = body.title || title;
      author = body.author || author;
      template = body.template || template;
      paperSize = body.paperSize || paperSize;
      accentColor = body.accentColor || accentColor;
      showSeal = body.showSeal !== false;
      showPageNumbers = body.showPageNumbers !== false;
      rawContent = body.content || '';
    }

    const finalContent = (extractedText ? extractedText + '\n\n' : '') + (rawContent || '');

    if (!finalContent.trim() && extractedImages.length === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'No readable content or images found in the uploaded file.'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const docId = 'SPDF-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    const brandedHtml = renderDocumentHtml({
      documentTitle: title,
      documentContent: finalContent,
      author,
      extractedImages,
      template,
      paperSize,
      accentColor,
      showSeal,
      showPageNumbers,
      docId
    });

    return new Response(JSON.stringify({
      success: true,
      documentId: docId,
      title,
      template,
      paperSize,
      brandedHtml
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      success: false,
      error: err.message || 'Internal conversion error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
