/**
 * PDFForge AI — Grounded RAG & Semantic Retrieval Engine
 */

export function retrieveRelevantChunks(chunks, query, topK = 4) {
  if (!chunks || chunks.length === 0) return [];
  if (!query || query.trim() === '') return chunks.slice(0, topK);

  const queryTerms = query.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  if (queryTerms.length === 0) return chunks.slice(0, topK);

  const scoredChunks = chunks.map(chunk => {
    const textLower = chunk.text.toLowerCase();
    let score = 0;

    queryTerms.forEach(term => {
      // Exact term frequency
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      const matches = (textLower.match(regex) || []).length;
      score += matches * 3;

      // Substring match
      if (textLower.includes(term)) {
        score += 1;
      }
    });

    return { ...chunk, score };
  });

  scoredChunks.sort((a, b) => b.score - a.score);
  return scoredChunks.slice(0, topK);
}

export function constructGroundedContext(relevantChunks) {
  if (!relevantChunks || relevantChunks.length === 0) {
    return 'No relevant document sections found.';
  }

  return relevantChunks
    .map(c => `[PAGE ${c.page} EXCERPT]:\n"${c.text}"`)
    .join('\n\n');
}
