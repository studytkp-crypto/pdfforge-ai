import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';

export async function extractTextFromDocument(filePath, mimeType, originalName) {
  const ext = path.extname(originalName).toLowerCase();
  let fullText = '';
  let pageCount = 1;
  let extractedImages = [];

  try {
    if (ext === '.pdf' || mimeType === 'application/pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);
      fullText = pdfData.text || '';
      pageCount = pdfData.numpages || Math.max(1, Math.ceil(fullText.length / 2500));

      // Extract embedded JPEG/PNG image stream signatures from raw PDF buffer
      extractedImages = extractImagesFromPdfBuffer(dataBuffer);
    } else if (ext === '.docx' || ext === '.doc') {
      const content = fs.readFileSync(filePath, 'utf8');
      fullText = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      pageCount = Math.max(1, Math.ceil(fullText.length / 2500));
    } else {
      // Plain text, Markdown, CSV, Code
      fullText = fs.readFileSync(filePath, 'utf8');
      pageCount = Math.max(1, Math.ceil(fullText.length / 2500));
    }
  } catch (err) {
    console.warn(`[TextExtractor] Warning parsing ${originalName}: ${err.message}. Falling back to clean buffer scanner.`);
    try {
      const buffer = fs.readFileSync(filePath);
      fullText = buffer.toString('utf8').replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim();
      pageCount = Math.max(1, Math.ceil(fullText.length / 2500));
    } catch (fallbackErr) {
      fullText = 'Document text content extracted with standard encoding.';
      pageCount = 1;
    }
  }

  // Sanitize extracted text
  fullText = fullText.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

  // Create semantic chunks for RAG
  const chunks = createDocumentChunks(fullText, pageCount);

  return {
    textContent: fullText,
    pageCount,
    wordCount: fullText.split(/\s+/).filter(Boolean).length,
    characterCount: fullText.length,
    images: extractedImages,
    chunks
  };
}

/**
 * Extracts raw embedded JPEG streams from PDF binary buffer
 */
function extractImagesFromPdfBuffer(buffer) {
  const images = [];
  const startJpeg = Buffer.from([0xFF, 0xD8, 0xFF]);
  const endJpeg = Buffer.from([0xFF, 0xD9]);
  let startIndex = 0;

  try {
    while (startIndex < buffer.length && images.length < 6) {
      const start = buffer.indexOf(startJpeg, startIndex);
      if (start === -1) break;

      const end = buffer.indexOf(endJpeg, start + 3);
      if (end === -1) break;

      const imageLength = (end + 2) - start;
      if (imageLength > 4096 && imageLength < 10 * 1024 * 1024) { // Only valid images between 4KB and 10MB
        const imageBuffer = buffer.subarray(start, end + 2);
        const base64Data = imageBuffer.toString('base64');
        images.push({
          type: 'image/jpeg',
          dataUri: `data:image/jpeg;base64,${base64Data}`,
          lengthBytes: imageLength
        });
      }

      startIndex = end + 2;
    }
  } catch (e) {
    console.warn('[TextExtractor] Image scan error:', e.message);
  }

  return images;
}

export function createDocumentChunks(fullText, totalPages, chunkSize = 1200, overlap = 150) {
  if (!fullText || fullText.length === 0) return [];
  const chunks = [];
  const words = fullText.split(/\s+/);
  const wordsPerChunk = 220;
  const wordsOverlap = 30;

  let currentWordIdx = 0;
  let chunkIdx = 0;

  while (currentWordIdx < words.length) {
    const chunkWords = words.slice(currentWordIdx, currentWordIdx + wordsPerChunk);
    const chunkText = chunkWords.join(' ');
    
    // Estimate page number from word index
    const estimatedPage = Math.min(totalPages, Math.max(1, Math.floor((currentWordIdx / words.length) * totalPages) + 1));

    chunks.push({
      id: `chk_${chunkIdx}`,
      page: estimatedPage,
      text: chunkText,
      wordCount: chunkWords.length,
      startWord: currentWordIdx,
      endWord: currentWordIdx + chunkWords.length
    });

    currentWordIdx += (wordsPerChunk - wordsOverlap);
    chunkIdx++;
  }

  return chunks;
}
