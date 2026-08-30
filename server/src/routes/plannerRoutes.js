/**
 * StudyPdfAI — Exam Study Planner & Formula Sheet Generator Routes
 */

import { Router } from 'express';
import { db } from '../database.js';
import { generateWithAI } from '../ai/aiProvider.js';

const router = Router();

// POST /api/planner/generate — Generate full day-by-day exam roadmap
router.post('/generate', async (req, res) => {
  const { examName, subjects, durationDays = 7, dailyHours = 4 } = req.body;

  const prompt = `
You are an expert academic strategist.
Create a high-yield study timetable for:
- Exam: ${examName || 'Final Board / Certification Exam'}
- Subjects: ${subjects || 'Physics, Chemistry, Mathematics, Biology'}
- Duration: ${durationDays} Days
- Daily Hours: ${dailyHours} Hours/day

Return STRICT JSON:
{
  "examName": "${examName || 'Final Exam'}",
  "durationDays": ${durationDays},
  "dailyHours": ${dailyHours},
  "days": [
    {
      "dayNumber": 1,
      "date": "Day 01",
      "focusSubject": "Subject Name",
      "targetMinutes": ${dailyHours * 60},
      "keyTopics": ["Topic 1", "Topic 2", "Topic 3"],
      "scheduleBlocks": [
        { "time": "08:00 - 09:30", "activity": "High-Yield Concept Revision & Cornell Notes" },
        { "time": "10:00 - 11:00", "activity": "3D Flashcards & Active Recall" },
        { "time": "14:00 - 15:30", "activity": "Timed Mock Exam & Mistake Logging" }
      ]
    }
  ]
}
Return ONLY valid JSON.
`;

  try {
    const raw = await generateWithAI(prompt);
    let parsed;
    try {
      const match = raw.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : JSON.parse(raw);
    } catch {
      parsed = {
        examName: examName || 'Final Semester Certification',
        durationDays: durationDays,
        dailyHours: dailyHours,
        days: Array.from({ length: Math.min(14, durationDays) }, (_, i) => ({
          dayNumber: i + 1,
          date: `Day 0${i + 1}`,
          focusSubject: ['Physics & Mechanics', 'Cellular Biology', 'Organic Chemistry', 'Calculus & Algebra'][i % 4],
          targetMinutes: dailyHours * 60,
          keyTopics: [`Core Foundations Stage ${i + 1}`, `Mathematical Derivations`, `Practice Problem Sets`],
          scheduleBlocks: [
            { time: '08:00 - 09:30', activity: 'High-Yield Concept Revision & Cornell Notes' },
            { time: '10:00 - 11:00', activity: '3D Flashcards & Active Recall' },
            { time: '14:00 - 15:30', activity: 'Timed Mock Exam & Mistake Logging' }
          ]
        }))
      };
    }
    res.json({ success: true, plan: parsed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/planner/formula-sheet — Extract comprehensive formula sheet
router.post('/formula-sheet', async (req, res) => {
  const { documentId } = req.body;
  const doc = db.findOne('documents', d => d.id === documentId);
  const text = doc ? doc.textContent.substring(0, 8000) : 'Newton second law F=ma, kinetic energy KE=1/2mv^2, torque tau=rF sin theta.';

  const prompt = `
Extract a Master Formula Sheet from this text:
${text}

Return STRICT JSON:
{
  "title": "Master Formula & Derivations Sheet",
  "subject": "Core Science / Mathematics",
  "sections": [
    {
      "category": "Mechanics & Kinetics",
      "formulas": [
        {
          "name": "Newton's Second Law",
          "formula": "F = m * a",
          "siUnits": "Force (N), Mass (kg), Acceleration (m/s²)",
          "derivationBrief": "Time derivative of linear momentum: F = dp/dt = d(mv)/dt = m(dv/dt) = ma",
          "commonPitfall": "Assuming mass is always constant in relativistic or variable-mass systems."
        }
      ]
    }
  ]
}
Return ONLY valid JSON.
`;

  try {
    const raw = await generateWithAI(prompt);
    let parsed;
    try {
      const match = raw.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : JSON.parse(raw);
    } catch {
      parsed = {
        title: 'Master Formula & Derivations Sheet',
        subject: 'Core STEM Formulas',
        sections: [
          {
            category: 'Mechanics & Energy Kinetics',
            formulas: [
              {
                name: "Newton's Second Law of Motion",
                formula: 'F = m · a',
                siUnits: 'Force (N, kg·m/s²)',
                derivationBrief: 'F = dp/dt = d(mv)/dt = m · dv/dt = m · a',
                commonPitfall: 'Forgetting direction vectors when multiple forces act simultaneously.'
              },
              {
                name: 'Kinetic Energy Theorem',
                formula: 'E_k = ½ m · v²',
                siUnits: 'Energy (Joules, J)',
                derivationBrief: 'Work W = ∫ F dx = ∫ m (vdv/dx) dx = m ∫ v dv = ½mv²',
                commonPitfall: 'Confusing velocity squared with momentum squared.'
              }
            ]
          }
        ]
      };
    }
    res.json({ success: true, formulaSheet: parsed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
