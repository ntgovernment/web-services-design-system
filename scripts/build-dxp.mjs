import { readdir, readFile, mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { parse, printParseErrorCode } from "jsonc-parser";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "src", "dxp");
const outputRoot = path.join(root, ".dxp-build");

async function readJson(file) {
  const errors = [];
  const value = parse(await readFile(file, "utf8"), errors);
  if (errors.length) {
    throw new Error(`${file}: ${errors.map((error) => printParseErrorCode(error.error)).join(", ")}`);
  }
  return value;
}

function within(directory, file) {
  const relative = path.relative(directory, file);
  return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

async function resolveIncludes(value, file, stack = []) {
  if (Array.isArray(value)) {
    return Promise.all(value.map((item) => resolveIncludes(item, file, stack)));
  }
  if (!value || typeof value !== "object") return value;
  if (Object.hasOwn(value, "$include")) {
    if (Object.keys(value).length !== 1 || typeof value.$include !== "string") {
      throw new Error(`${file}: invalid $include`);
    }
    const [filename, fragment, ...extra] = value.$include.split("#");
    if (!filename || path.isAbsolute(filename) || extra.length || (fragment && !fragment.startsWith("/"))) {
      throw new Error(`${file}: invalid $include ${value.$include}`);
    }
    const target = path.resolve(path.dirname(file), filename);
    if (!within(sourceRoot, target)) throw new Error(`${file}: $include outside src/dxp`);
    const key = `${target}#${fragment ?? ""}`;
    if (stack.includes(key)) throw new Error(`${file}: circular $include ${value.$include}`);
    let included = await readJson(target);
    if (fragment) {
      for (const part of decodeURIComponent(fragment).slice(1).split("/")) {
        const keyPart = part.replace(/~1/g, "/").replace(/~0/g, "~");
        if (included === null || typeof included !== "object" || !Object.hasOwn(included, keyPart)) {
          throw new Error(`${file}: unresolved $include ${value.$include}`);
        }
        included = included[keyPart];
      }
    }
    return resolveIncludes(included, target, [...stack, key]);
  }
  return Object.fromEntries(await Promise.all(
    Object.entries(value).map(async ([key, item]) => [key, await resolveIncludes(item, file, stack)]),
  ));
}

function normalizeJsonReferences(value) {
  if (typeof value === "string") return value.endsWith(".jsonc") ? value.slice(0, -1) : value;
  if (Array.isArray(value)) return value.map(normalizeJsonReferences);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeJsonReferences(item)]));
}

async function copyPreviews(source, destination) {
  const entries = await readdir(source, { withFileTypes: true });
  await mkdir(destination, { recursive: true });
  for (const entry of entries) {
    const input = path.join(source, entry.name);
    const output = path.join(destination, entry.name.endsWith(".jsonc") ? entry.name.slice(0, -1) : entry.name);
    if (entry.isDirectory()) {
      await copyPreviews(input, output);
    } else if (entry.isFile() && entry.name.endsWith(".jsonc")) {
      await writeFile(output, `${JSON.stringify(await readJson(input), null, 2)}\n`);
    } else if (entry.isFile()) {
      await copyFile(input, output);
    }
  }
}

async function buildComponent(name) {
  const source = path.join(sourceRoot, name);
  const destination = path.join(outputRoot, name);
  const files = await readdir(source);
  const manifestName = files.includes("manifest.json") ? "manifest.json" : "manifest.jsonc";
  const manifestFile = path.join(source, manifestName);
  const manifest = normalizeJsonReferences(await resolveIncludes(await readJson(manifestFile), manifestFile));
  manifest.namespace = "ntg-web-design-system";
  await mkdir(destination, { recursive: true });

  for (const entry of new Set((manifest.functions ?? []).map((fn) => fn.entry))) {
    if (typeof entry !== "string" || !entry) throw new Error(`${manifestFile}: invalid function entry`);
    const input = path.resolve(source, entry);
    const output = path.resolve(destination, entry);
    if (!within(source, input) || !within(destination, output)) {
      throw new Error(`${manifestFile}: function entry outside component directory`);
    }
    await mkdir(path.dirname(output), { recursive: true });
    await build({ entryPoints: [input], outfile: output, bundle: true, format: "esm", platform: "neutral" });
  }

  if (files.includes("previews")) {
    const previewSource = path.join(source, "previews");
    const previewDestination = path.join(destination, "previews");
    await copyPreviews(previewSource, previewDestination);
    const previewFiles = await readdir(previewSource, { withFileTypes: true });
    for (const file of previewFiles.filter((item) => item.isFile() && /\.jsonc?$/.test(item.name))) {
      const base = file.name.replace(/\.jsonc?$/, "");
      const previewName = base.replace(/\.data$/, "");
      manifest.previews ??= {};
      manifest.previews[previewName] ??= {
        functionData: {
          [manifest.mainFunction ?? "main"]: {
            wrapper: { path: "previews/wrapper.html" },
            inputData: { type: "file", path: `previews/${base}.json` },
          },
        },
      };
    }
    if (!previewFiles.some((entry) => entry.name === "wrapper.html")) {
      await copyFile(path.join(sourceRoot, "wrapper.html"), path.join(previewDestination, "wrapper.html"));
    }
  }
  await writeFile(path.join(destination, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Built ${name}`);
}

const directories = await readdir(sourceRoot, { withFileTypes: true });
const available = directories.filter((entry) => entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.startsWith("."));
const requested = process.argv.slice(2);
const names = requested.length ? requested : available.map((entry) => entry.name);
for (const name of names) {
  if (!available.some((entry) => entry.name === name)) throw new Error(`Unknown component: ${name}`);
  await buildComponent(name);
}
