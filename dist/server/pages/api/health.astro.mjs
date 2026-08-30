export { renderers } from '../../renderers.mjs';

const prerender = false;

async function GET() {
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

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
