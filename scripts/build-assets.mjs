import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, transform } from "esbuild";
import postcss from "postcss";
import customMedia from "postcss-custom-media";
import { buildTokens } from "./build-tokens.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const result = await build({
  entryPoints: [path.join(root, "src", "dxp", "entry.js")],
  outdir: dist,
  entryNames: "index",
  bundle: true,
  format: "iife",
  target: "es2020",
  loader: { ".svg": "dataurl" },
  minify: true,
  legalComments: "none",
  write: false,
});
const js = result.outputFiles.find((file) => file.path === path.join(dist, "index.js"));
const css = result.outputFiles.find((file) => file.path === path.join(dist, "index.css"));
if (!js || !css || result.outputFiles.length !== 2) throw new Error("Expected one JavaScript and one CSS bundle");

const media = await readFile(path.join(root, "src", "css-components", "custom-media.css"), "utf8");
const processed = await postcss([customMedia()]).process(`${media}\n${css.text}`, { from: undefined });
const minifiedCss = await transform(processed.css, { loader: "css", minify: true, legalComments: "none" });
const tokens = await buildTokens(path.join(root, "src", "figma.tokens.json"));
const minifiedTokens = await transform(tokens, { loader: "css", minify: true, legalComments: "none" });
await mkdir(dist, { recursive: true });
await Promise.all([
  writeFile(path.join(dist, "index.js"), js.contents),
  writeFile(path.join(dist, "index.css"), minifiedCss.code),
  writeFile(path.join(dist, "ds-tokens.css"), minifiedTokens.code),
]);
console.log("Built dist/index.css, dist/index.js and dist/ds-tokens.css");
