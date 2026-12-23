import { readFile } from "node:fs/promises";

const name = (parts) => parts.join("-").replace(/([a-z])([A-Z])/g, "$1-$2")
  .toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

function collect(node, parts = [], tokens = new Map()) {
  if (!node || typeof node !== "object" || Array.isArray(node)) {
    throw new Error(`Invalid token group: ${parts.join(".")}`);
  }
  if (Object.hasOwn(node, "type") && Object.hasOwn(node, "value")) {
    const key = name(parts);
    if (tokens.has(key)) throw new Error(`Duplicate token name: ${key}`);
    tokens.set(key, { parts, type: node.type, value: node.value });
  } else {
    for (const [key, value] of Object.entries(node)) {
      if (key !== "description") collect(value, [...parts, key], tokens);
    }
  }
  return tokens;
}

function scalar(value, type, parts, tokens) {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(`Invalid number: ${parts.join(".")}`);
    const last = name([parts.at(-1)]);
    return type === "dimension" && last !== "weight" && last !== "font-weight" ? `${value}px` : `${value}`;
  }
  if (typeof value !== "string") throw new Error(`Invalid value: ${parts.join(".")}`);
  return value.replace(/\{([^{}]+)\}/g, (_, reference) => {
    const key = name(reference.split("."));
    if (!tokens.has(key)) throw new Error(`Unknown token reference: ${reference} in ${parts.join(".")}`);
    return `var(--${key})`;
  });
}

function declarations(token, tokens) {
  const { parts, type, value } = token;
  const key = name(parts);
  if (["color", "string", "dimension", "number"].includes(type)) {
    return [[key, scalar(value, type, parts, tokens)]];
  }
  if (!["custom-grid", "custom-fontStyle", "custom-shadow"].includes(type) ||
      !value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`Unsupported token type: ${type} at ${parts.join(".")}`);
  }
  const unitless = new Set(["count", "fontWeight"]);
  const result = Object.entries(value).map(([field, item]) => [
    `${key}-${name([field])}`,
    scalar(item, typeof item === "number" && !unitless.has(field) ? "dimension" : "string", [...parts, field], tokens),
  ]);
  if (type === "custom-shadow") {
    const { offsetX, offsetY, radius, spread, color, shadowType } = value;
    if (![offsetX, offsetY, radius, spread].every(Number.isFinite) || typeof color !== "string") {
      throw new Error(`Invalid shadow: ${parts.join(".")}`);
    }
    if (!["dropShadow", "innerShadow"].includes(shadowType)) throw new Error(`Unknown shadow type: ${shadowType}`);
    result.push([key, `${shadowType === "innerShadow" ? "inset " : ""}${offsetX}px ${offsetY}px ${radius}px ${spread}px ${color}`]);
  }
  return result;
}

const render = (items) => items.map(([key, value]) => `--${key}:${value};`).join("");

export async function buildTokens(filename) {
  const data = JSON.parse(await readFile(filename, "utf8"));
  const tokens = collect(data);
  const all = [...tokens.values()].flatMap((token) => declarations(token, tokens));
  const grid = [];
  for (const token of tokens.values()) {
    if (token.type !== "custom-grid" || token.parts[0] !== "grid") continue;
    const breakpoint = token.parts.at(-1).split("-")[0];
    grid.push([`grids-${breakpoint}-columns-count`, String(token.value.count)]);
    grid.push([`grids-${breakpoint}-columns-gap`, `${token.value.gutterSize}px`]);
  }
  for (const size of ["sm", "md", "lg"]) {
    if (tokens.has(`effect-ntg-shadow-${size}`)) grid.push([`shadow-${size}`, `var(--effect-ntg-shadow-${size})`]);
  }
  let css = `:root{${render([...all, ...grid])}}`;
  for (const theme of ["ntg", "central"]) {
    const scoped = [];
    const mobile = new Set();
    const desktop = new Set();
    for (const token of tokens.values()) {
      if (token.parts[0] !== "themes" || token.parts[1] !== theme) continue;
      const shortParts = token.parts.slice(2);
      const full = declarations(token, tokens);
      const prefix = name(token.parts);
      const short = name(shortParts);
      for (const [key, value] of full) scoped.push([short + key.slice(prefix.length), value]);
      if (shortParts[0] === "type" && shortParts[1] === "mobile") mobile.add(name(shortParts.slice(2)));
      if (shortParts[0] === "type" && shortParts[1] === "desktop") desktop.add(name(shortParts.slice(2)));
    }
    for (const key of new Set([...mobile, ...desktop])) {
      scoped.push([`type-${key}`, `var(--type-${mobile.has(key) ? "mobile" : "desktop"}-${key})`]);
    }
    if (scoped.some(([key]) => key === "clr-action-pirmary")) {
      scoped.push(["clr-action-primary", "var(--clr-action-pirmary)"]);
    }
    for (const heading of ["h1", "h2", "h3", "h4", "h5", "h6"]) {
      for (const property of ["size", "weight", "lh", "ls"]) {
        if (mobile.has(`${heading}-${property}`) || desktop.has(`${heading}-${property}`)) {
          scoped.push([`type-heading-${heading}-${property}`, `var(--type-${heading}-${property})`]);
        }
      }
    }
    if (mobile.has("tag-size") || desktop.has("tag-size")) {
      scoped.push(
        ["type-tag-font-family", "var(--type-font-family-default)"],
        ["type-tag-font-size", "var(--type-tag-size)"],
        ["type-tag-font-weight", "var(--type-tag-weight)"],
        ["type-tag-line-height", "var(--type-tag-lh)"],
        ["type-tag-letter-spacing", "var(--type-tag-ls)"],
      );
    }
    if (mobile.has("button-sm-size") || desktop.has("button-sm-size")) {
      scoped.push(["type-button-label-small-size", "var(--type-button-sm-size)"]);
    }
    const focus = `effect-ntg-shadow-focus-${theme}`;
    if (tokens.has(focus)) {
      scoped.push(
        ["outline-focus-color", `var(--${focus}-color)`],
        ["outline-focus", `var(--${focus}-spread) solid var(--outline-focus-color)`],
      );
    }
    const selector = theme === "ntg" ? ':root,[data-theme="ntg"]' : '[data-theme="central"]';
    css += `${selector}{${render(scoped)}}`;
    css += `@media (min-width:768px){${selector}{${render(
      [...desktop].map((key) => [`type-${key}`, `var(--type-desktop-${key})`]),
    )}}}`;
  }
  return css;
}
