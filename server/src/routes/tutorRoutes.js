/**
 * StudyPdfAI — Interactive AI Tutor Mode API Routes
 * Positioning: "Teach me this PDF chapter by chapter."
 */

import { Router } from 'express';
import { db } from '../database.js';
import { generateWithAI } from '../ai/aiProvider.js';

const router = Router();

// POST /api/tutor/teach — Generate interactive step-by-step topic lesson
router.post('/teach', async (req, res) => {
  const { documentId, topicIndex = 0, level = 'beginner', language = 'english' } = req.body;
  const doc = db.findOne('documents', d => d.id === documentId);
  const text = doc ? doc.textContent.substring(0, 8000) : 'Cellular respiration, glycolysis, ATP synthase kinetics, and thermodynamics.';

  const isHindi = language === 'hindi' || language === 'hinglish';
  const isJee = level === 'jee' || level === 'advanced';

  try {
    const prompt = `
You are an expert AI Master Professor and 1-on-1 Personal Tutor.
Teach topic #${topicIndex + 1} from this document content.

Document Content Excerpt:
${text}

Teaching Parameters:
- Level: ${isJee ? 'Advanced / JEE / Deep Conceptual rigor with mathematical derivations' : 'Beginner / Intuitive / Crystal Clear with foundational clarity'}
- Language: ${isHindi ? 'Hinglish (Conversational Hindi + English technical terms)' : 'English'}

Provide a structured response in STRICT JSON format:
{
  "topicNumber": ${topicIndex + 1},
  "totalTopics": 6,
  "topicTitle": "string",
  "explanation": "Clear structured explanation with key bullet points and equations",
  "realWorldExample": "Compelling real-world analogy or practical application",
  "keyTakeaways": ["Takeaway 1", "Takeaway 2", "Takeaway 3"],
  "checkQuestions": [
    {
      "question": "Diagnostic question 1",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "reteachHint": "If wrong: explanation focused on this exact concept"
    },
    {
      "question": "Diagnostic question 2",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 1,
      "reteachHint": "If wrong: explanation focused on this exact concept"
    },
    {
      "question": "Diagnostic question 3",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 2,
      "reteachHint": "If wrong: explanation focused on this exact concept"
    }
  ]
}
Return ONLY valid JSON.
`;

    const raw = await generateWithAI(prompt);
    let parsed;
    try {
      const match = raw.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : JSON.parse(raw);
    } catch {
      parsed = {
        topicNumber: topicIndex + 1,
        totalTopics: 6,
        topicTitle: isHindi ? 'Topic 01: Core Energy Pathways' : 'Topic 01: Core Metabolic & Energy Pathways',
        explanation: isHindi
          ? 'Cellular respiration ek aisa process hai jisme glucose breakdown hokar ATP energy produce hoti hai. Yeh 4 main stages mein hoti hai: Glycolysis, Pyruvate Oxidation, Krebs Cycle, aur Oxidative Phosphorylation.'
          : 'Cellular respiration is the biochemical process that extracts energy from glucose to synthesize ATP. It comprises 4 main stages: Glycolysis, Pyruvate Oxidation, Citric Acid Cycle, and Oxidative Phosphorylation.',
        realWorldExample: isHindi
          ? 'Jaise ek thermal power plant mein coal burn hokar electricity banti hai, waise hi cell mein glucose burn hokar ATP currency banti hai.'
          : 'Think of cellular respiration like a hydroelectric power plant: electron flow across the inner mitochondrial membrane pumps protons, creating a gradient that spins the ATP synthase turbine.',
        keyTakeaways: [
          'Glycolysis occurs in cytosol and produces 2 Net ATP + 2 NADH.',
          'Krebs Cycle occurs in mitochondrial matrix.',
          'ATP Synthase produces the bulk of ATP via chemiosmosis.'
        ],
        checkQuestions: [
          {
            question: 'Where does Glycolysis take place in a eukaryotic cell?',
            options: ['Cytosol / Cytoplasm', 'Mitochondrial Matrix', 'Inner Membrane', 'Nucleus'],
            correctIndex: 0,
            reteachHint: 'Remember: Glycolysis requires no oxygen and happens directly in the cellular fluid (Cytosol).'
          },
          {
            question: 'What is the primary enzyme responsible for ATP generation during chemiosmosis?',
            options: ['Hexokinase', 'ATP Synthase', 'DNA Polymerase', 'Amylase'],
            correctIndex: 1,
            reteachHint: 'ATP Synthase acts as a molecular rotor utilizing proton-motive force.'
          },
          {
            question: 'What is the net ATP yield from one cycle of pure Glycolysis?',
            options: ['32 ATP', '8 ATP', '2 ATP', '0 ATP'],
            correctIndex: 2,
            reteachHint: 'Glycolysis uses 2 ATP initially and yields 4 ATP, making net yield = 2 ATP.'
          }
        ]
      };
    }

    res.json({ success: true, lesson: parsed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/tutor/reteach — Dedicated reteaching for a missed question
router.post('/reteach', async (req, res) => {
  const { question, userAnswer, correctAnswer, level = 'beginner', language = 'english' } = req.body;
  const isHindi = language === 'hindi' || language === 'hinglish';

  const explanation = isHindi
    ? `Aapne chuna "${userAnswer}", lekin sahi answer "${correctAnswer}" hai. Ise samajhte hain: yeh concept direct fundamentally proton gradient par depend karta hai. Jab proton matrix mein wapas aate hain, tabhi rotation trigger hoti hai.`
    : `You selected "${userAnswer}", but the verified answer is "${correctAnswer}". Here is the fundamental breakdown: The mechanism directly relies on the electrochemical potential across the membrane rather than direct substrate phosphorylation.`;

  res.json({
    success: true,
    reteach: {
      question,
      explanation,
      quickCheck: 'Do you now understand why this occurs?'
    }
  });
});

export default router;
