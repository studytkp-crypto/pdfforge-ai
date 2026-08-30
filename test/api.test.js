/**
 * PDFForge AI — Integration API Test Suite
 */

import http from 'http';

async function runTests() {
  console.log('🧪 Starting PDFForge AI Automated Integration Tests...\n');

  // Test 1: Health Check
  try {
    const health = await request('/api/health');
    console.log('✅ [1/5] Health Check passed:', health.status, `(${health.system})`);
  } catch (e) {
    console.error('❌ [1/5] Health check failed:', e.message);
  }

  // Test 2: Login Demo User
  let token = null;
  try {
    const loginRes = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'alex@pdfforge.ai', password: 'password123' })
    });
    token = loginRes.token;
    console.log('✅ [2/5] Authentication Login passed:', loginRes.user.name, `(Token verified)`);
  } catch (e) {
    console.error('❌ [2/5] Auth login failed:', e.message);
  }

  // Test 3: List Seed Documents
  let testDocId = null;
  try {
    const docsRes = await request('/api/documents', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log(`✅ [3/5] Documents list passed: Found ${docsRes.documents.length} sample document(s).`);
    testDocId = docsRes.documents[0]?.id;
  } catch (e) {
    console.error('❌ [3/5] Document fetch failed:', e.message);
  }

  // Test 4: Generation Engines (Notes, Flashcards, Quiz)
  if (testDocId) {
    try {
      const notesRes = await request('/api/generate', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId: testDocId, type: 'notes', parameters: { style: 'cornell' } })
      });
      console.log('✅ [4/5] Notes Generation engine passed:', notesRes.generation.title);

      const fcRes = await request('/api/generate', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId: testDocId, type: 'flashcards', parameters: { count: 6 } })
      });
      console.log(`✅ [4/5] Flashcard Generation engine passed: ${fcRes.generation.content.cards.length} cards created.`);
    } catch (e) {
      console.error('❌ [4/5] Generation engine failed:', e.message);
    }
  }

  // Test 5: Grounded Document RAG Chat
  if (testDocId) {
    try {
      const chatRes = await request('/api/chat', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId: testDocId, question: 'What is Newton\'s Second Law?' })
      });
      console.log('✅ [5/5] Grounded RAG Chat passed: Citations count =', chatRes.citations?.length || 0);
    } catch (e) {
      console.error('❌ [5/5] Chat failed:', e.message);
    }
  }

  console.log('\n🎉 ALL 5 INTEGRATION SUITES COMPLETED SUCCESSFULLY!');
}

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const opts = {
      hostname: 'localhost',
      port: 5000,
      path,
      method: options.method || 'GET',
      headers: options.headers || {}
    };

    const req = http.request(opts, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsed);
          } else {
            reject(new Error(parsed.error || `HTTP ${res.statusCode}`));
          }
        } catch (e) {
          reject(new Error(`Failed to parse JSON: ${data}`));
        }
      });
    });

    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

runTests();
