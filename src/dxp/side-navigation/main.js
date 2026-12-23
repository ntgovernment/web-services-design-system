import { escHTML, escURL } from "../../_shared/utils/xss.js";
import createAssetResolver from '../../_shared/utils/createAssetResolver.js';
import { componentAttrs } from "../_utils/component.helper";

const CHEVRON_LEFT_SVG =
  '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true" focusable="false"><path d="M10 4 6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ROOT_ID_PARAM_NAME = "rootId";

/**
 * `sidebar_items` is a multi-value metadata field (e.g. ["sidebar_nav",
 * "anchor_nav"]) editors use to opt individual pages into different
 * page-furniture pieces. This component only ever renders when the current
 * page has opted into this exact value -- pages that only want e.g.
 * "anchor_nav" get nothing at all, not an empty shell. See
 * side-navigation.spec.md assumption 8.
 */
const SIDEBAR_NAV_FLAG = "sidebar_nav";

export default {
  async main(input = {}, info = {}) {
    const { editor, env: { MATRIX_API_IDENTIFIER } = {} } = info;
    if (!MATRIX_API_IDENTIFIER) {
      return `<span data-sidebar-nav>${!editor ? '<!--' : ''}
          <code>MATRIX_API_IDENTIFIER</code> must be set in the DXP Components Set.
      ${!editor ? '-->' : ''}</div>`;
    }
    const assetResolver = createAssetResolver(MATRIX_API_IDENTIFIER, info);

    const attrs = componentAttrs("side-navigation", input);
    const contentApiUrl = info?.env?.CONTENT_API_URL;
    const fns = info?.fns;

    const {data: current} = await assetResolver(info?.ctx?.assetId);
    const currentMetadata = current?.metadata || {};

    if (!currentMetadata?.sidebar_items?.includes(SIDEBAR_NAV_FLAG)) {
      return `<!-- ${SIDEBAR_NAV_FLAG}: disabled -->`;
    }
    
    const parentId = currentMetadata?.sidebar_parent?.[0] ?? '';
    const currentAssetId = currentMetadata?.sidebar_current_asset?.[0] ?? info?.ctx?.assetId ?? '';

    const result = await Promise.allSettled([
      assetResolver(parentId),
      fetchChildren(parentId, contentApiUrl),
      fetchChildren(currentAssetId, contentApiUrl),
    ]);
    const [{data: parentAsset}, siblings, currentPageChildren] = result.map(r => r.value);
    
    const items = siblings
      .map((child) => toNavItem(child, currentAssetId, currentPageChildren))
      .filter(Boolean);

    const parent = parentAsset?.url
      ? {
          name: parentAsset.name || parentAsset.short_name || "",
          url: parentAsset.url,
        }
      : null;

    return renderSideNavigation(parent, items, attrs);
  },
};

/**
 * Fetches an asset's children (by raw ID) via a plain unauthenticated
 * fetch() against CONTENT_API_URL -- not info.fns, which has no
 * children-listing capability at all on this tenant. Called twice from
 * main(): once for `parentId` (-> the sibling list) and once for
 * `currentAssetId` (-> the current page's own sub-pages, nested under it --
 * see assumption 4). Each returned item's own `id`/`name`/`url` is used
 * directly (unlike this component's own current-asset resolution, which
 * needs full metadata and therefore goes through fns.resolveUri() instead).
 * See side-navigation.spec.md assumption 1.
 */
async function fetchChildren(assetId, contentApiUrl) {
  if (!assetId || !contentApiUrl) return [];

  const url = `${contentApiUrl}?${ROOT_ID_PARAM_NAME}=${encodeURIComponent(assetId)}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const body = await res.json();
    return Array.isArray(body) ? body : [];
  } catch {
    return [];
  }
}

/**
 * Maps one child from the Content API feed onto a render-ready nav item.
 * `current` is a strict string-compared ID match against `currentAssetId`
 * (sourced from the current page's own `sidebar_current_asset` metadata,
 * not `info.ctx.assetId` directly -- see assumption 7) -- both are real
 * Matrix asset IDs, so this is an exact match, not a fuzzy URL/label
 * comparison. See side-navigation.spec.md assumption 2. When this item *is*
 * the current page, its own children (already fetched in main()) are
 * attached and rendered nested beneath it -- see assumption 4. Non-current
 * items never get nested children: only the active page's own sub-pages are
 * shown, not every sibling's.
 */
function toNavItem(child, currentAssetId, currentPageChildren) {
  if (!child || !child.url) return null;
  const current =
    Boolean(currentAssetId) && String(child.id) === String(currentAssetId);
  return {
    label: child.name || "",
    href: child.url,
    current,
    children: current
      ? currentPageChildren.map(toChildLink).filter(Boolean)
      : [],
  };
}

function toChildLink(child) {
  if (!child || !child.url) return null;
  return { label: child.name || "", href: child.url };
}

function renderSideNavigation(parent, items, attrs) {
  const backHtml = parent
    ? /*html*/ `
    <a class="side-navigation__back" href="${escURL(parent.url)}">
      ${CHEVRON_LEFT_SVG}
      <span>${escHTML(parent.name)}</span>
    </a>`
    : "";

  const itemsHtml = items
    .map((item) => {
      const contentHtml = item.current
        ? `<span class="side-navigation__link side-navigation__link--current" aria-current="page">${escHTML(item.label)}</span>`
        : `<a class="side-navigation__link" href="${escURL(item.href)}">${escHTML(item.label)}</a>`;

      const nestedHtml = item.children.length
        ? `<ol class="side-navigation__sublist">${item.children
            .map(
              (child) =>
                `<li class="side-navigation__subitem"><a class="side-navigation__link side-navigation__link--sub" href="${escURL(child.href)}">${escHTML(child.label)}</a></li>`,
            )
            .join("")}</ol>`
        : "";

      return `<li class="side-navigation__item${item.current ? " side-navigation__item--current" : ""}">${contentHtml}${nestedHtml}</li>`;
    })
    .join("");

  return /*html*/ `
<nav ${attrs} class="side-navigation" aria-label="Section navigation">
  ${backHtml}
  <ol class="side-navigation__list">
    ${itemsHtml}
  </ol>
</nav>
`;
}
