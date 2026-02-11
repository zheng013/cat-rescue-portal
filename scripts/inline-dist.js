/**
 * Inlines CSS and JS from Vite dist into a single bundle.html.
 * Keeps external font links. Run from project root after `pnpm run build`.
 */
import { readFileSync, writeFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");
const indexPath = join(distDir, "index.html");

const html = readFileSync(indexPath, "utf-8");

// Extract asset paths (Vite outputs /assets/xxx.js and /assets/xxx.css; we use base: './' so they're ./assets/...)
const scriptMatch = html.match(/<script[^>]+src="([^"]+)"[^>]*>/);
const linkMatch = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/);

const assetDir = join(distDir, "assets");
const assetFiles = readdirSync(assetDir);

let jsPath = null;
let cssPath = null;
if (scriptMatch) {
  const src = scriptMatch[1].replace(/^\.\//, "").replace(/^\/assets\//, "assets/");
  jsPath = join(distDir, src);
}
if (linkMatch) {
  const href = linkMatch[1].replace(/^\.\//, "").replace(/^\/assets\//, "assets/");
  cssPath = join(distDir, href);
}
// Fallback: find by extension if regex didn't match
if (!jsPath && assetFiles.some((f) => f.endsWith(".js"))) {
  jsPath = join(assetDir, assetFiles.find((f) => f.endsWith(".js")));
}
if (!cssPath && assetFiles.some((f) => f.endsWith(".css"))) {
  cssPath = join(assetDir, assetFiles.find((f) => f.endsWith(".css")));
}

let out = html
  .replace(/<script[^>]*>[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]+href="[^"]+\.css"[^>]*>/g, "");

const cssContent = cssPath ? readFileSync(cssPath, "utf-8") : "";
const jsContent = jsPath ? readFileSync(jsPath, "utf-8") : "";

// Insert inline style and script before </head> and before </body>
const styleTag = cssContent ? `<style>${cssContent}</style>` : "";
const scriptTag = jsContent ? `<script type="module">${jsContent}</script>` : "";

out = out.replace("</head>", `${styleTag}\n  </head>`);
out = out.replace("</body>", `    ${scriptTag}\n  </body>`);

writeFileSync(join(__dirname, "..", "bundle.html"), out, "utf-8");
console.log("✅ bundle.html written (single-file artifact).");
