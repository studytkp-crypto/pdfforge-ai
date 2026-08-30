import bcrypt from 'bcryptjs';
import { db } from './database.js';
import { extractTextFromDocument } from './ai/textExtractor.js';
import { GenerationEngine } from './ai/generators.js';

export async function seedDatabase() {
  // Check if admin/demo user exists
  let demoUser = db.findUserByEmail('alex@pdfforge.ai');
  
  if (!demoUser) {
    console.log('[Seed] Creating demo user alex@pdfforge.ai...');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    demoUser = db.createUser({
      email: 'alex@pdfforge.ai',
      name: 'Alex Mercer',
      passwordHash,
      role: 'user'
    });

    // Upgrade demo user to Pro
    const sub = db.data.subscriptions.find(s => s.userId === demoUser.id);
    if (sub) sub.planId = 'pro';

    // Admin User
    const adminHash = await bcrypt.hash('admin123', salt);
    db.createUser({
      email: 'admin@pdfforge.ai',
      name: 'Master Admin',
      passwordHash: adminHash,
      role: 'admin'
    });
  }

  // Check if sample docs exist
  const existingDocs = db.getUserDocuments(demoUser.id);
  if (existingDocs.length === 0) {
    console.log('[Seed] Seeding sample study documents...');

    // 1. Physics Document
    const physicsText = `
CHAPTER 1: LAWS OF MOTION & NEWTONIAN MECHANICS

1.1 Introduction to Classical Mechanics
Classical mechanics describes the motion of macroscopic objects, from projectiles to parts of machinery, as well as astronomical objects, such as spacecraft, planets, stars, and galaxies.

1.2 Newton's First Law of Motion (The Law of Inertia)
An object at rest remains at rest, and an object in motion continues in motion with constant velocity (constant speed in a straight line) unless acted upon by a net external force. Inertia is the inherent tendency of an object to resist changes in its state of motion.

1.3 Newton's Second Law of Motion (F = ma)
The rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts. For a body with constant mass m, the relationship is expressed mathematically as:
F_net = m * a
Where F_net is the net force vector in Newtons (N), m is mass in kilograms (kg), and a is acceleration in meters per second squared (m/s^2).

1.4 Newton's Third Law of Motion (Action and Reaction)
Whenever one body exerts a force on a second body, the second body exerts an equal and opposite force on the first body. Forces always occur in matched action-reaction pairs:
F_AB = -F_BA

1.5 Conservation of Linear Momentum
In an isolated system where no net external force acts, the total linear momentum of the system remains constant over time. For collisions:
m1*v1_initial + m2*v2_initial = m1*v1_final + m2*v2_final

1.6 Friction and Aerodynamic Drag
Friction is the resistive force opposing the relative lateral motion of solid surfaces, fluid layers, and material elements sliding against each other. Static friction satisfies F_s <= mu_s * N, while kinetic friction is given by F_k = mu_k * N, where N is the normal force.
    `.trim();

    const physicsDoc = db.createDocument({
      userId: demoUser.id,
      filename: 'Physics_Laws_of_Motion.pdf',
      originalName: 'Physics — Laws of Motion & Classical Mechanics.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 1024 * 145,
      pageCount: 6,
      textContent: physicsText,
      summary: 'Comprehensive treatise on Newton\'s three laws of motion, momentum conservation, and frictional dynamics.',
      chunks: [
        { id: 'chk_p1', page: 1, text: physicsText.substring(0, 500) },
        { id: 'chk_p2', page: 2, text: physicsText.substring(500, 1100) },
        { id: 'chk_p3', page: 3, text: physicsText.substring(1100) }
      ]
    });

    // Generate initial Notes & Flashcards for sample document
    const notesContent = GenerationEngine.generateNotes(physicsText, { documentTitle: physicsDoc.originalName, style: 'cornell' });
    db.createGeneration({
      userId: demoUser.id,
      documentId: physicsDoc.id,
      type: 'notes',
      title: 'Cornell Notes — Laws of Motion',
      content: notesContent
    });

    const flashcardsContent = GenerationEngine.generateFlashcards(physicsText, { count: 8 });
    db.createGeneration({
      userId: demoUser.id,
      documentId: physicsDoc.id,
      type: 'flashcards',
      title: 'Flashcard Deck — Mechanics Fundamentals',
      content: flashcardsContent
    });

    // 2. Business / AI Strategy Report
    const businessText = `
EXECUTIVE RESEARCH REPORT: 2026 AI DOCUMENT INTELLIGENCE & SAAS WORKSPACE ANALYSIS

1. Market Overview & Problem Statement
Knowledge workers, researchers, and students spend over 35% of their daily time parsing dense unstructured documents, creating manual summaries, formatting presentations, and designing study assessments. The emergence of multi-modal generative AI models enables automated document-to-output synthesis.

2. Core Architectural Pillars of PDFForge AI
- Zero-latency multi-modal ingestion supporting PDF, DOCX, and scanned OCR buffers.
- Grounded Retrieval-Augmented Generation (RAG) ensuring 100% verifiable citations.
- Universal Output Transformation Matrix: Notes, Flashcards, Quizzes, Timed Mock Exams, Interactive Slide Decks, Hierarchical Mind Maps, and Audio Lessons.

3. Monetization & Unit Economics
- Tier 1 (Free Starter): 5 documents/month, 50 monthly AI generation credits.
- Tier 2 (Pro Scholar): Rs. 299/month, 50 documents/month, 500 AI credits, all 12 output modes.
- Tier 3 (Pro+ Master): Rs. 599/month, 200 documents/month, 2000 credits, deep research mode.

4. Strategic Conclusion & Growth Directives
Targeting student communities and academic institutions creates viral product-led growth (PLG) loops, resulting in high retention and predictable annual recurring revenue (ARR).
    `.trim();

    db.createDocument({
      userId: demoUser.id,
      filename: 'AI_SaaS_Business_Report_2026.pdf',
      originalName: 'Business Strategy & AI SaaS Market Report 2026.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 1024 * 230,
      pageCount: 8,
      textContent: businessText,
      summary: 'Market analysis on AI document workflows, product-led SaaS growth models, and financial unit economics.',
      chunks: [
        { id: 'chk_b1', page: 1, text: businessText.substring(0, 600) },
        { id: 'chk_b2', page: 2, text: businessText.substring(600) }
      ]
    });

    console.log('[Seed] Database seeded successfully with demo users and study docs!');
  }
}
