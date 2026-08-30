import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_Dvi6GOGG.mjs';
import { manifest } from './manifest_HYVF2Dr7.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/api/convert.astro.mjs');
const _page2 = () => import('./pages/api/health.astro.mjs');
const _page3 = () => import('./pages/docx-to-pdf.astro.mjs');
const _page4 = () => import('./pages/excel-to-pdf.astro.mjs');
const _page5 = () => import('./pages/html-to-pdf.astro.mjs');
const _page6 = () => import('./pages/image-to-pdf.astro.mjs');
const _page7 = () => import('./pages/jpeg-to-pdf.astro.mjs');
const _page8 = () => import('./pages/jpg-to-pdf.astro.mjs');
const _page9 = () => import('./pages/png-to-pdf.astro.mjs');
const _page10 = () => import('./pages/ppt-to-pdf.astro.mjs');
const _page11 = () => import('./pages/pptx-to-pdf.astro.mjs');
const _page12 = () => import('./pages/txt-to-pdf.astro.mjs');
const _page13 = () => import('./pages/webp-to-pdf.astro.mjs');
const _page14 = () => import('./pages/word-to-pdf.astro.mjs');
const _page15 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/node.js", _page0],
    ["src/pages/api/convert.js", _page1],
    ["src/pages/api/health.js", _page2],
    ["src/pages/docx-to-pdf.astro", _page3],
    ["src/pages/excel-to-pdf.astro", _page4],
    ["src/pages/html-to-pdf.astro", _page5],
    ["src/pages/image-to-pdf.astro", _page6],
    ["src/pages/jpeg-to-pdf.astro", _page7],
    ["src/pages/jpg-to-pdf.astro", _page8],
    ["src/pages/png-to-pdf.astro", _page9],
    ["src/pages/ppt-to-pdf.astro", _page10],
    ["src/pages/pptx-to-pdf.astro", _page11],
    ["src/pages/txt-to-pdf.astro", _page12],
    ["src/pages/webp-to-pdf.astro", _page13],
    ["src/pages/word-to-pdf.astro", _page14],
    ["src/pages/index.astro", _page15]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///C:/Users/123/Desktop/old%20memory/pdfforge/dist/client/",
    "server": "file:///C:/Users/123/Desktop/old%20memory/pdfforge/dist/server/",
    "host": true,
    "port": 4321,
    "assets": "_astro",
    "experimentalStaticHeaders": false
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };
