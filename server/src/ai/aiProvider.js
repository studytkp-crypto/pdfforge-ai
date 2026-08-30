/**
 * PDFForge AI — Pluggable AI Provider Architecture
 * Supports live Google Gemini API (Google AI Studio) + OpenAI + Local Deterministic Engine
 */

import { config } from '../config.js';
import { GenerationEngine } from './generators.js';
import { constructGroundedContext } from './ragEngine.js';

export class AIProvider {
  constructor() {
    this.geminiKey = config.geminiApiKey;
    this.openaiKey = config.openaiApiKey;
  }

  getEffectiveGeminiKey(userKey = null) {
    const key = userKey || this.geminiKey || process.env.GEMINI_API_KEY || null;
    if (key && key.startsWith('AIzaSy')) return key;
    return null;
  }

  // --- 1. Grounded Document Chat ---
  async generateChatResponse(documentText, relevantChunks, userQuestion, userKey = null) {
    const key = this.getEffectiveGeminiKey(userKey);
    const context = constructGroundedContext(relevantChunks);

    if (key) {
      const prompt = `You are PDFForge AI, an expert research assistant. Answer the user's question accurately using ONLY the provided document excerpts.
Cite the specific Page Numbers in your answer where the facts are found.
If the answer cannot be determined from the excerpts, state clearly that the document does not contain this information.

[DOCUMENT EXCERPTS]:
${context}

[USER QUESTION]:
${userQuestion}

[ANSWER WITH PAGE CITATIONS]:`;

      try {
        const responseText = await this.callGemini(prompt, key);
        if (responseText) {
          return {
            message: responseText,
            citations: relevantChunks.map(c => ({ page: c.page, excerpt: c.text.substring(0, 140) + '...' })),
            provider: 'google-gemini-live'
          };
        }
      } catch (err) {
        console.warn('[AIProvider] Gemini live call failed:', err.message, '. Falling back to local semantic engine.');
      }
    }

    // Local Grounded Fallback
    const citations = relevantChunks.map(c => ({
      page: c.page,
      excerpt: c.text.substring(0, 140) + '...'
    }));

    const topExcerpt = relevantChunks[0] ? relevantChunks[0].text : 'Document section';
    const topPage = relevantChunks[0] ? relevantChunks[0].page : 1;

    return {
      message: `Based on **Page ${topPage}** of your document: "${topExcerpt.substring(0, 220)}...".`,
      citations,
      provider: 'local-semantic-engine'
    };
  }

  // --- 2. Live Generation Router ---
  async generateOutput(type, docText, params = {}, userKey = null) {
    const key = this.getEffectiveGeminiKey(userKey);

    if (key) {
      try {
        const geminiResult = await this.callGeminiStructured(type, docText, params, key);
        if (geminiResult) return { ...geminiResult, provider: 'google-gemini-live' };
      } catch (err) {
        console.warn(`[AIProvider] Gemini generation failed for ${type}:`, err.message, '. Using deterministic generator.');
      }
    }

    // Deterministic High-Speed Generator for all 12 Output Modes
    switch (type) {
      case 'notes':
        return { ...GenerationEngine.generateNotes(docText, params), provider: 'local-semantic-engine' };
      case 'flashcards':
        return { ...GenerationEngine.generateFlashcards(docText, params), provider: 'local-semantic-engine' };
      case 'quiz':
        return { ...GenerationEngine.generateQuiz(docText, params), provider: 'local-semantic-engine' };
      case 'exam':
        return { ...GenerationEngine.generateExam(docText, params), provider: 'local-semantic-engine' };
      case 'presentation':
        return { ...GenerationEngine.generatePresentation(docText, params), provider: 'local-semantic-engine' };
      case 'mindmap':
        return { ...GenerationEngine.generateMindMap(docText, params), provider: 'local-semantic-engine' };
      case 'summary':
        return { ...GenerationEngine.generateSummary(docText, params), provider: 'local-semantic-engine' };
      case 'study_plan':
        return { ...GenerationEngine.generateStudyPlan(docText, params), provider: 'local-semantic-engine' };
      case 'audio_lesson':
        return { ...GenerationEngine.generateAudioLesson(docText, params), provider: 'local-semantic-engine' };
      case 'revision_sheet':
        return { ...GenerationEngine.generateRevisionSheet(docText, params), provider: 'local-semantic-engine' };
      case 'research':
        return { ...GenerationEngine.generateResearchAssistant(docText, params), provider: 'local-semantic-engine' };
      default:
        return { ...GenerationEngine.generateNotes(docText, params), provider: 'local-semantic-engine' };
    }
  }

  // --- 3. Google Gemini REST API Interface with Multi-Model Fallback & Timeout ---
  async callGemini(prompt, apiKey) {
    const models = ['gemini-2.0-flash', 'gemini-1.5-flash-latest', 'gemini-pro'];

    for (const model of models) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000); // 4s timeout per attempt

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 2048
            }
          })
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        }
      } catch (err) {
        // Continue to next model or fallback
      }
    }

    throw new Error('Gemini model request timed out or was unavailable.');
  }

  async callGeminiStructured(type, docText, params, apiKey) {
    const snippet = docText.substring(0, 8000);

    const systemPrompts = {
      notes: `Generate comprehensive Cornell/Structured notes in clean Markdown with headings, bullet points, and key takeaways for this document:\n\n${snippet}`,
      summary: `Provide a structured JSON output with fields "tldr", "keyPoints" (array of 5 strings), "detailedSummary", "conclusions" based on this document:\n\n${snippet}`,
      flashcards: `Generate a JSON object with a field "cards" containing an array of 10 flashcard objects each with "question", "answer", "category", "difficulty" (Easy/Medium/Hard) for this document:\n\n${snippet}`,
      quiz: `Generate a JSON object with a field "questions" containing 5 multiple choice questions each with "question", "options" (array of 4 strings), "correctIndex" (0-3), "explanation" for this document:\n\n${snippet}`
    };

    const prompt = systemPrompts[type] || `Analyze this document and produce structured study content:\n\n${snippet}`;
    const rawText = await this.callGemini(prompt, apiKey);

    if (type === 'flashcards' || type === 'quiz' || type === 'summary') {
      try {
        const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/) || [null, rawText];
        return JSON.parse(jsonMatch[1] || rawText);
      } catch (e) {
        return { text: rawText, markdown: rawText };
      }
    }

    return { markdown: rawText, title: params.documentTitle || 'AI Generated Notes' };
  }
}

export const aiProvider = new AIProvider();

export async function generateWithAI(prompt, apiKey = null) {
  const key = aiProvider.getEffectiveGeminiKey(apiKey);
  if (key) {
    try {
      const text = await aiProvider.callGemini(prompt, key);
      if (text) return text;
    } catch (e) {
      console.warn('[AIProvider] Gemini call failed:', e.message);
    }
  }
  return '';
}

