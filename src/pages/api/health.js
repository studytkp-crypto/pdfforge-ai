export const prerender = false;

export async function GET() {
  return new Response(JSON.stringify({
    status: 'online',
    system: 'StudyPdfAI Astro.js Production Web Platform',
    version: '2.0.0-astro',
    timestamp: new Date().toISOString()
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
}
