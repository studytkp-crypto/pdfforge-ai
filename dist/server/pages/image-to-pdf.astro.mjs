import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_DQr1IOHH.mjs';
import 'piccolore';
import { $ as $$Layout, a as $$Navbar, b as $$Converter, c as $$SeoContentGuide, d as $$FaqSection, e as $$Footer } from '../chunks/Footer_DEn-8ju5.mjs';
export { renderers } from '../renderers.mjs';

const $$ImageToPdf = createComponent(($$result, $$props, $$slots) => {
  const pageTitle = "Image to PDF \u2013 Convert Any Photo & Image to PDF Online Free";
  const pageDesc = "Convert any image format (JPG, PNG, WEBP, SVG, GIF, BMP) into standardized, publication-grade PDF documents. Fast, secure, and free online.";
  const canonicalUrl = "https://studypdfai.onrender.com/image-to-pdf";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": pageTitle, "description": pageDesc, "canonical": canonicalUrl }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Navbar", $$Navbar, {})}  ${maybeRenderHead()}<section class="relative overflow-hidden pt-12 pb-6 text-center"> <div class="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"> <div class="h-[300px] w-[600px] rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-purple-500/10 blur-[80px]"></div> </div> <div class="mx-auto max-w-5xl px-6"> <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-bold text-sky-400 backdrop-blur-md mb-4"> <span>🖼️ Free Online Image to PDF Converter</span> </div> <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
Universal Image to PDF Converter
</h1> <p class="mt-3 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
Convert any image format (JPG, PNG, WEBP, SVG, GIF, BMP) into standardized, publication-grade PDF documents. Fast, secure, and free online.
</p> </div> </section>  ${renderComponent($$result2, "Converter", $$Converter, { "defaultAccept": ".jpg,.jpeg,.png,.webp,.svg,.gif,.bmp", "defaultCategory": "Image" })}  ${renderComponent($$result2, "SeoContentGuide", $$SeoContentGuide, {})} ${renderComponent($$result2, "FaqSection", $$FaqSection, {})} ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "C:/Users/123/Desktop/old memory/pdfforge/src/pages/image-to-pdf.astro", void 0);

const $$file = "C:/Users/123/Desktop/old memory/pdfforge/src/pages/image-to-pdf.astro";
const $$url = "/image-to-pdf";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ImageToPdf,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
