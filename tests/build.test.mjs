import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import postcss from "postcss";
import { transform } from "esbuild";

test("asset build produces only the requested minified bundles", async () => {
  const dist = new URL("../dist/", import.meta.url);
  assert.deepEqual((await readdir(dist)).sort(), ["css", "js"]);
  assert.deepEqual((await readdir(new URL("css/", dist))).sort(), ["ds-tokens.css", "index.css"]);
  assert.deepEqual(await readdir(new URL("js/", dist)), ["index.js"]);
  const css = await readFile(new URL("css/index.css", dist), "utf8");
  const js = await readFile(new URL("js/index.js", dist), "utf8");
  assert.match(css, /\.accordion/);
  assert.match(css, /\.button/);
  assert.match(css, /\.ds-grid/);
  assert.match(css, /data:image\/svg\+xml/);
  assert.doesNotMatch(css, /@media\s*\(--/);
  assert.match(js, /accordion/);
  assert.ok(css.length < (await transform(css, { loader: "css", minify: false })).code.length * 0.9);
  assert.ok(js.length < (await transform(js, { loader: "js", minify: false })).code.length * 0.9);
  const styles = postcss.parse(css);
  let themedFontStack = false;
  styles.walkRules((rule) => {
    if (rule.selector.includes("[data-theme=central]") &&
        rule.nodes.some((node) => node.prop === "--base-font-stack")) themedFontStack = true;
  });
  assert.ok(themedFontStack);
});

test("Figma tokens compile into theme, responsive, grid and shadow variables", async () => {
  const source = JSON.parse(await readFile(new URL("../src/figma.tokens.json", import.meta.url), "utf8"));
  const css = postcss.parse(await readFile(new URL("../dist/css/ds-tokens.css", import.meta.url), "utf8"));
  const rules = [];
  css.walkRules((rule) => rules.push(rule));
  const declarations = (rule) => Object.fromEntries(rule.nodes.map((node) => [node.prop, node.value]));
  const root = rules.find((rule) => rule.parent.type === "root" && rule.selector === ":root");
  const ntg = rules.find((rule) => rule.parent.type === "root" && rule.selector.includes("[data-theme=ntg]"));
  const central = rules.find((rule) => rule.parent.type === "root" && rule.selector.includes("[data-theme=central]"));
  assert.equal(declarations(root)["--primitives-ntg-neutral-00"], source.primitives.ntg.neutral["00"].value);
  assert.equal(declarations(root)["--grids-md-columns-count"], "12");
  assert.match(declarations(root)["--shadow-md"], /effect-ntg-shadow-md/);
  assert.equal(declarations(ntg)["--type-mobile-h1-size"], "32px");
  assert.equal(declarations(ntg)["--type-desktop-h1-weight"], "700");
  assert.equal(declarations(ntg)["--clr-focus-focus"], "var(--primitives-ntg-regions-east-arnhem-03)");
  assert.equal(declarations(central)["--clr-bg-dark"], "var(--primitives-central-blue-04-d)");
  assert.ok(rules.some((rule) => rule.parent.type === "atrule" &&
    rule.parent.params.includes("768px") && rule.selector.includes("[data-theme=central]") &&
    declarations(rule)["--type-h1-size"] === "var(--type-desktop-h1-size)"));
  const defined = new Set();
  const referenced = new Set();
  css.walkDecls((decl) => {
    if (decl.prop.startsWith("--")) defined.add(decl.prop);
    for (const match of decl.value.matchAll(/var\((--[\w-]+)/g)) referenced.add(match[1]);
  });
  assert.deepEqual([...referenced].filter((variable) => !defined.has(variable)), []);
});

async function manifest(name) {
  return JSON.parse(await readFile(new URL(`../.dxp-build/${name}/manifest.json`, import.meta.url), "utf8"));
}

test("build resolves shared manifest includes and prepares previews", async () => {
  const built = await manifest("accordion");
  assert.equal(built.namespace, "ntg-web-design-system");
  const properties = built.functions[0].input.properties;
  assert.deepEqual(properties.componentCustomisation, JSON.parse(
    await readFile(new URL("../src/dxp/_utils/layout.properties.json", import.meta.url), "utf8"),
  ).componentCustomisation);
  assert.equal(built.previews.basic.functionData.main.inputData.path, "previews/basic.data.json");
  await readFile(new URL("../.dxp-build/accordion/previews/wrapper.html", import.meta.url));
});

test("build converts JSONC manifests and bundles local imports", async () => {
  const built = await manifest("breadcrumb");
  assert.equal(built.name, "breadcrumb");
  assert.equal(built.namespace, "ntg-web-design-system");
  const accordion = await import("../.dxp-build/accordion/main.js");
  const html = await accordion.default.main({ items: [{ title: "<unsafe>", content: "<p>Body</p>" }] });
  assert.match(html, /&lt;unsafe&gt;/);
  assert.match(html, /<p>Body<\/p>/);
});
