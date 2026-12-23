import rawCSS from "../../dist/ds-tokens.css?raw";

export default {
  title: 'CSS Components/Tokens',
};

const rootVariables = extractDeclarations(extractBaseRootContent(rawCSS));
const rootVariableKeys = Object.keys(rootVariables).sort((left, right) => left.localeCompare(right));
const mediaQueryVars = extractMediaQueryRoots(rawCSS);
const mediaQueryVarsSansRoot = {};
const mediaQueryNames = Object.keys(mediaQueryVars);

for (const [k,v] of Object.entries(mediaQueryVars)) {
  const variables = Object.fromEntries(
    Object.entries(v)
      .filter(([name, value]) => rootVariables[name] !== value)
      .sort(([left], [right]) => left.localeCompare(right))
  );
  mediaQueryVarsSansRoot[k] = variables;
}

console.log({
  rootVariables,
  mediaQueryVars,
  mediaQueryVarsSansRoot
});

export const Default = {
  render() {
    return /* html */ `<table class="story">
      <thead>
        <tr>
          <th>root</th>
          ${mediaQueryNames.map((key) => `<th>${key}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${rootVariableKeys.map((name) => `<tr>
          <td>${renderVariable(name, rootVariables[name])}</td>
          ${mediaQueryNames.map((key) => `<td>${renderVariable(name, mediaQueryVarsSansRoot[key]?.[name])}</td>`).join('')}
        </tr>`).join('')}
      </tbody>
    </table>`;
  }
};

function renderVariable(name, value) {
  if (value == null) {
    return '';
  }

  const previewStyle = guessPreviewStyle(name, value);
  const preview = previewStyle
    ? `<span style="display:inline-block;width:1rem;height:1rem;margin-right:0.5rem;vertical-align:middle;border-radius:0.25rem;border:1px solid rgb(0 0 0 / 0.12);${previewStyle}"></span>`
    : '';

  return `${preview}<span>${escapeHtml(value)}</span>`;
}

function guessPreviewStyle(name, value) {
  if (isColorLikeVariable(name)) {
    return `background:${value};`;
  }

  if (name.includes('shadow')) {
    return `background:#fff;box-shadow:${value};`;
  }

  if (name.includes('radius')) {
    return `background:#eee;border-radius:${value};`;
  }

  if (name.includes('font-family')) {
    return `background:#f5f5f5;font-family:${value};`;
  }

  return '';
}

function isColorLikeVariable(name) {
  return /(^--colors-)|color|bg|border|outline|focus/u.test(name);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function findBlockContent(css, startIndex) {
  const openBraceIndex = css.indexOf('{', startIndex);
  if (openBraceIndex === -1) return '';

  let depth = 1;

  for (let index = openBraceIndex + 1; index < css.length; index += 1) {
    const char = css[index];

    if (char === '{') depth += 1;
    if (char === '}') depth -= 1;

    if (depth === 0) {
      return css.slice(openBraceIndex + 1, index);
    }
  }

  return '';
}

function extractDeclarations(cssBlock) {
  return Object.fromEntries(
    [...cssBlock.matchAll(/(^|\n)\s*(--[^:]+):\s*([^;]+);/g)]
      .map(([, , name, value]) => [name.trim(), value.trim()])
  );
}

function extractMediaQueryName(css, startIndex) {
  const openBraceIndex = css.indexOf('{', startIndex);
  if (openBraceIndex === -1) return '';

  const header = css.slice(startIndex, openBraceIndex).trim();
  const mediaNameMatch = header.match(/@media\s*\((--[^\)\s]+)\)/);

  return mediaNameMatch?.[1] ?? '';
}

function extractBaseRootContent(css) {
  let depth = 0;

  for (let index = 0; index < css.length; index += 1) {
    const char = css[index];

    if (char === '{') {
      depth += 1;
      continue;
    }

    if (char === '}') {
      depth = Math.max(0, depth - 1);
      continue;
    }

    if (depth === 0 && css.startsWith(':root', index)) {
      return findBlockContent(css, index).trim();
    }
  }

  return '';
}

function extractMediaQueryRoots(css) {
  const mediaQueries = {};
  const mediaRegex = /@media[^\{]+\{/g;

  for (const match of css.matchAll(mediaRegex)) {
    const mediaBlock = findBlockContent(css, match.index);
    const rootMatch = /:root(?:\[[^\]]+\])?\s*\{/.exec(mediaBlock);
    const mediaName = extractMediaQueryName(css, match.index);

    if (!rootMatch || !mediaName) continue;

    mediaQueries[mediaName] = extractDeclarations(findBlockContent(mediaBlock, rootMatch.index).trim());
  }

  return mediaQueries;
}