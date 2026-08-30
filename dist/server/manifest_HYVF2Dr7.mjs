import 'piccolore';
import { o as decodeKey } from './chunks/astro/server_DQr1IOHH.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_C2TgbppB.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/","cacheDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/node_modules/.astro/","outDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/dist/","srcDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/src/","publicDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/public/","buildClientDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/dist/client/","buildServerDir":"file:///C:/Users/123/Desktop/old%20memory/pdfforge/dist/server/","adapterName":"@astrojs/node","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/node.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/convert","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/convert\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"convert","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/convert.js","pathname":"/api/convert","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/api/health","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/health\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"health","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/health.js","pathname":"/api/health","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/docx-to-pdf","isIndex":false,"type":"page","pattern":"^\\/docx-to-pdf\\/?$","segments":[[{"content":"docx-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/docx-to-pdf.astro","pathname":"/docx-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/excel-to-pdf","isIndex":false,"type":"page","pattern":"^\\/excel-to-pdf\\/?$","segments":[[{"content":"excel-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/excel-to-pdf.astro","pathname":"/excel-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/html-to-pdf","isIndex":false,"type":"page","pattern":"^\\/html-to-pdf\\/?$","segments":[[{"content":"html-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/html-to-pdf.astro","pathname":"/html-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/image-to-pdf","isIndex":false,"type":"page","pattern":"^\\/image-to-pdf\\/?$","segments":[[{"content":"image-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/image-to-pdf.astro","pathname":"/image-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/jpeg-to-pdf","isIndex":false,"type":"page","pattern":"^\\/jpeg-to-pdf\\/?$","segments":[[{"content":"jpeg-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/jpeg-to-pdf.astro","pathname":"/jpeg-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/jpg-to-pdf","isIndex":false,"type":"page","pattern":"^\\/jpg-to-pdf\\/?$","segments":[[{"content":"jpg-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/jpg-to-pdf.astro","pathname":"/jpg-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/png-to-pdf","isIndex":false,"type":"page","pattern":"^\\/png-to-pdf\\/?$","segments":[[{"content":"png-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/png-to-pdf.astro","pathname":"/png-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/ppt-to-pdf","isIndex":false,"type":"page","pattern":"^\\/ppt-to-pdf\\/?$","segments":[[{"content":"ppt-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/ppt-to-pdf.astro","pathname":"/ppt-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/pptx-to-pdf","isIndex":false,"type":"page","pattern":"^\\/pptx-to-pdf\\/?$","segments":[[{"content":"pptx-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/pptx-to-pdf.astro","pathname":"/pptx-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/txt-to-pdf","isIndex":false,"type":"page","pattern":"^\\/txt-to-pdf\\/?$","segments":[[{"content":"txt-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/txt-to-pdf.astro","pathname":"/txt-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/webp-to-pdf","isIndex":false,"type":"page","pattern":"^\\/webp-to-pdf\\/?$","segments":[[{"content":"webp-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/webp-to-pdf.astro","pathname":"/webp-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/word-to-pdf","isIndex":false,"type":"page","pattern":"^\\/word-to-pdf\\/?$","segments":[[{"content":"word-to-pdf","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/word-to-pdf.astro","pathname":"/word-to-pdf","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/docx-to-pdf.DqGAsF-B.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/123/Desktop/old memory/pdfforge/src/pages/docx-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/excel-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/html-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/image-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/jpeg-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/jpg-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/png-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/ppt-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/pptx-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/txt-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/webp-to-pdf.astro",{"propagation":"none","containsHead":true}],["C:/Users/123/Desktop/old memory/pdfforge/src/pages/word-to-pdf.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/api/convert@_@js":"pages/api/convert.astro.mjs","\u0000@astro-page:src/pages/api/health@_@js":"pages/api/health.astro.mjs","\u0000@astro-page:src/pages/docx-to-pdf@_@astro":"pages/docx-to-pdf.astro.mjs","\u0000@astro-page:src/pages/excel-to-pdf@_@astro":"pages/excel-to-pdf.astro.mjs","\u0000@astro-page:src/pages/html-to-pdf@_@astro":"pages/html-to-pdf.astro.mjs","\u0000@astro-page:src/pages/image-to-pdf@_@astro":"pages/image-to-pdf.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/jpeg-to-pdf@_@astro":"pages/jpeg-to-pdf.astro.mjs","\u0000@astro-page:src/pages/jpg-to-pdf@_@astro":"pages/jpg-to-pdf.astro.mjs","\u0000@astro-page:src/pages/png-to-pdf@_@astro":"pages/png-to-pdf.astro.mjs","\u0000@astro-page:src/pages/ppt-to-pdf@_@astro":"pages/ppt-to-pdf.astro.mjs","\u0000@astro-page:src/pages/pptx-to-pdf@_@astro":"pages/pptx-to-pdf.astro.mjs","\u0000@astro-page:src/pages/txt-to-pdf@_@astro":"pages/txt-to-pdf.astro.mjs","\u0000@astro-page:src/pages/webp-to-pdf@_@astro":"pages/webp-to-pdf.astro.mjs","\u0000@astro-page:src/pages/word-to-pdf@_@astro":"pages/word-to-pdf.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/node@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_HYVF2Dr7.mjs","C:/Users/123/Desktop/old memory/pdfforge/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_1ca3iGDV.mjs","C:/Users/123/Desktop/old memory/pdfforge/node_modules/unstorage/drivers/fs-lite.mjs":"chunks/fs-lite_COtHaKzy.mjs","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/docx-to-pdf.DqGAsF-B.css","/sitemap.xml"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"mGLzv/7Y2LQ5XNr1l19u8zwU3V+dK1iL7S441jHkEao=","sessionConfig":{"driver":"fs-lite","options":{"base":"C:\\Users\\123\\Desktop\\old memory\\pdfforge\\node_modules\\.astro\\sessions"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/fs-lite_COtHaKzy.mjs');

export { manifest };
