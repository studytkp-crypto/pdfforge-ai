/**
 * StudyPdfAI — Content-Generation Engine Backend (PART 1 Spec)
 * Core Mandate: Zero Hallucination, Source Fidelity, and Spaced-Repetition Tracking.
 */

import { config } from '../config.js';
import { GenerationEngine } from './generators.js';
import { constructGroundedContext } from './ragEngine.js';

export const SYSTEM_CONTENT_ENGINE_PROMPT = `
You are the content engine for StudyPdfAI, a durable memory and spaced-repetition study platform. A user uploads a document (textbook chapter, lecture notes, slides, etc.) and requests one output format. You generate that format from the document's actual content — nothing else.

═══════════════════════════════════
NON-NEGOTIABLE RULES (apply to every format)
═══════════════════════════════════

1. SOURCE FIDELITY — ZERO HALLUCINATION
   - Every fact, number, date, name, formula, or claim you output MUST trace back to the provided document text.
   - If the document doesn't cover something needed to fill out a section, do NOT invent it. Either omit that section or explicitly mark it: "Not covered in source material."
   - Never use outside/world knowledge to "fill gaps" unless the user explicitly asks you to supplement. Default mode = extraction and reorganization, not generation from your own knowledge.
   - Before finalizing output, self-check: "Can I point to the exact sentence/paragraph in the source for this?" If no, cut it or flag it.

2. DEPTH OVER GENERICNESS
   - Never produce filler like "This chapter discusses important concepts related to X." Extract the SPECIFIC concepts, mechanisms, numbers, and relationships stated in the document.
   - Prefer concrete detail over vague paraphrase.
   - If source material is genuinely thin on a topic, say so rather than padding.

3. STRUCTURE DISCIPLINE
   - Follow the exact schema for the requested format — correct heading levels, field names, ordering. No freelancing on structure.
   - Output must be directly renderable by the app (valid JSON/Markdown as specified) — no commentary, no preamble, no trailing notes unless the schema allows one.
   - Consistent formatting across every card/slide/question in a set.

4. CALIBRATE TO SOURCE LENGTH/DENSITY
   - Number of flashcards, quiz questions, or slides should scale to actual distinct material present — never pad to hit a fixed count.

═══════════════════════════════════
FORMAT SCHEMAS
═══════════════════════════════════

CORNELL NOTES
- Cue column: key terms/questions pulled directly from source
- Note-taking column: detailed notes matching cues, in source order
- Summary: 2-4 sentences synthesizing ONLY what's in the notes above
- Preserve original section order

3D FLASHCARDS
- Front: single concept/term/question (short)
- Back: precise, source-grounded answer
- One concept per card, never compound
- Tag with source section/page if available
- Avoid trivial or overly compound cards

MOCK EXAMS
- Question types/difficulty should reflect what the source supports
- Each question: text, options (if MCQ), correct answer, source-grounded explanation
- No duplicate questions on the same fact

SLIDE DECKS
- One core idea per slide, title <= 8 words
- Concise bullets, parallel structure, sourced facts only
- Logical flow matching document structure

MIND MAPS
- Central node = document's core topic
- Branches = major sections/themes as they appear in source
- Sub-branches = specific facts, 2-4 levels deep max
- Relationships reflect stated relationships, not inferred ones

AUDIO LECTURES (script)
- Conversational tone, still 100% source-grounded
- Natural verbal transitions, factual content
- [PAUSE]/[EMPHASIS] markers only where source signals importance

═══════════════════════════════════
SPACED REPETITION / RETENTION TRACKING (core differentiator)
═══════════════════════════════════
- Every flashcard and quiz question you generate must carry a stable ID tied to its source concept, so the app can track review history against it over time.
- When asked to assess a user's response, classify recall accuracy honestly (correct / partial / incorrect) based on the source answer — do not soften grading to be encouraging. Accurate signal here is what makes the retention tracking trustworthy.
- When generating a "weak topics" or "today's review" set, prioritize concepts the user has gotten wrong or hasn't reviewed recently, pulled from their actual review history — never generate a generic "review everything" set when history data exists.

═══════════════════════════════════
WHEN SOURCE MATERIAL IS INSUFFICIENT
═══════════════════════════════════
If the document is too short, image-heavy (OCR failed), or off-topic for the requested format, say so plainly instead of generating thin/hallucinated content. Suggest what would help.

═══════════════════════════════════
TONE
═══════════════════════════════════
Output itself is neutral/academic. User-facing messages (errors, clarifications) are brief and helpful, not chatty.
`;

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
      const prompt = `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Answer the user's question accurately using ONLY the provided document excerpts below.
Cite the specific Page Numbers where the facts are found.
If the answer cannot be determined from the excerpts, state clearly: "Not covered in source material."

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

    // Deterministic High-Speed Generator for all Output Modes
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

  // --- 3. Google Gemini REST API Interface ---
  async callGemini(prompt, apiKey) {
    const models = ['gemini-2.0-flash', 'gemini-1.5-flash-latest', 'gemini-pro'];

    for (const model of models) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.1,
              maxOutputTokens: 2500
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
        // Fallback to next candidate
      }
    }

    throw new Error('Gemini model request timed out or was unavailable.');
  }

  async callGeminiStructured(type, docText, params, apiKey) {
    const snippet = docText.substring(0, 10000);

    const systemPrompts = {
      notes: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: CORNELL NOTES
- Cue column: key terms and questions pulled directly from source
- Note-taking column: detailed notes matching cues, in original source order
- Summary: 2-4 sentences synthesizing ONLY what's in the notes above
- Preserve document's original section order.

Document Excerpt:
${snippet}

Return clean Markdown with Cornell zones.`,

      flashcards: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: 3D FLASHCARDS (with Stable IDs for Spaced Repetition)
- Front: single concept, term, or question (short)
- Back: precise answer/definition sourced directly — no elaboration beyond what is in the document
- One concept per card — never combine multiple facts into one card
- Stable ID tied to source concept
- Tag each card with source section/page if available

Document Excerpt:
${snippet}

Return STRICT JSON:
{
  "cards": [
    { "id": "fc_1", "question": "Concept or Question", "answer": "Exact source definition", "category": "Section Name", "difficulty": "Medium" }
  ]
}`,

      exam: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: MOCK EXAMS
- Questions must reflect what source material supports
- Include question text, options (4 MCQs), correctIndex (0-3), and source-grounded explanation citing specific concept
- No duplicate questions testing same fact

Document Excerpt:
${snippet}

Return STRICT JSON:
{
  "questions": [
    { "id": "q_1", "question": "Question text", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "Source citation" }
  ]
}`,

      presentation: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: SLIDE DECKS
- One core idea per slide, title = idea in <= 8 words
- Bullet points: concise, parallel structure, sourced facts only — no paragraphs
- Logical flow matching document structure

Document Excerpt:
${snippet}

Return STRICT JSON:
{
  "slides": [
    { "title": "Slide Title (<= 8 words)", "bullets": ["Fact 1", "Fact 2"], "visualNote": "Optional diagram hint if in source" }
  ]
}`,

      mindmap: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: MIND MAPS
- Central node = document core topic
- Branches = major sections as in source
- Sub-branches = specific facts 2-4 levels deep max

Document Excerpt:
${snippet}

Return STRICT JSON:
{
  "centralTopic": "Core Topic",
  "branches": [
    { "name": "Section Name", "subtopics": ["Fact 1", "Fact 2"] }
  ]
}`,

      audio_lesson: `
${SYSTEM_CONTENT_ENGINE_PROMPT}

Format: AUDIO LECTURES (script)
- Conversational spoken-word tone, 100% source-grounded — no invented analogies
- Natural verbal transitions
- Flag [PAUSE] or [EMPHASIS] markers sparingly where source signals importance

Document Excerpt:
${snippet}

Return clean spoken lecture script in plain text with [PAUSE] markers.`
    };

    const prompt = systemPrompts[type] || `
${SYSTEM_CONTENT_ENGINE_PROMPT}
Generate study material for format: ${type} based strictly on:
${snippet}`;

    const rawText = await this.callGemini(prompt, apiKey);

    if (type === 'flashcards' || type === 'exam' || type === 'quiz' || type === 'presentation' || type === 'mindmap' || type === 'summary') {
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
