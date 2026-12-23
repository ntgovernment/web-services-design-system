import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import postcss from "postcss";

async function storyFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return storyFiles(file);
    return /\.stories\.(js|mjs)$/.test(entry.name) ? [file.replaceAll(path.sep, "/")] : [];
  }));
  return files.flat();
}

test("the Storybook build indexes every component story file", async () => {
  const index = JSON.parse(await readFile("docs/index.json", "utf8"));
  const entries = Object.values(index.entries);
  const indexedFiles = new Set(entries.filter((entry) => entry.type === "story").map((entry) => entry.importPath));
  const files = await storyFiles("src");
  assert.ok(files.length > 0);
  assert.deepEqual(files.filter((file) => !indexedFiles.has(`./${file}`)), []);
  assert.ok(entries.some((entry) => entry.type === "docs" && entry.title === "dxp components/Accordion"));
});

test("Storybook CSS includes tokens and resolves custom media", async () => {
  const assets = await readdir("docs/assets");
  const styles = await Promise.all(assets.filter((file) => file.endsWith(".css"))
    .map((file) => readFile(path.join("docs/assets", file), "utf8")));
  const css = styles.join("\n");
  assert.match(css, /--clr-bg-default/);
  assert.match(css, /\.accordion/);
  const unresolved = [];
  postcss.parse(css).walkAtRules("media", (rule) => {
    if (rule.params.includes("--mq-")) unresolved.push(rule.params);
  });
  assert.deepEqual(unresolved, []);
});
