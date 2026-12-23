import { escHTML, escURL } from '../../_shared/utils/xss.js';
import { componentAttrs } from "../_utils/component.helper";

const VALID_POSITIONS = new Set(['Left', 'Right']);
const VALID_BACKGROUNDS = new Set(['White', 'Gray']);

export default {
  async main(input = {}, info = {}) {
    const {
      image = '',
      imagePosition = 'Right',
      background = 'White',
      border = true,
      title = '',
      body = '',
      primaryButton = {},
      secondaryButton = {},
    } = input;

    const safePosition = VALID_POSITIONS.has(imagePosition) ? imagePosition : 'Right';
    const safeBackground = VALID_BACKGROUNDS.has(background) ? background : 'White';

    const resolvedImage = resolveImage(await resolveAsset(image, info.fns));

    const imageHtml = resolvedImage
      ? `<img class="featured-content__image" src="${escURL(resolvedImage.url)}" alt="${escHTML(resolvedImage.alt)}" loading="lazy" />`
      : '';

    const bodyHtml = body
      ? `<div class="featured-content__body" data-sq-field="body">${body}</div>`
      : '';

    const buttonsHtml = renderButtons(primaryButton, secondaryButton);

    return /*html*/`
<div ${componentAttrs("featured-content", input)} data-position="${escHTML(safePosition)}" data-background="${escHTML(safeBackground)}" data-border="${border ? 'true' : 'false'}">
  <div class="featured-content__media">
    ${imageHtml}
  </div>
  <div class="featured-content__text">
    ${title ? `<h2 class="featured-content__title" data-sq-field="title">${escHTML(title)}</h2>` : ''}
    ${bodyHtml}
    ${buttonsHtml}
  </div>
</div>
`;
  },
};

/**
 * Resolves one matrix-asset-uri via fns.resolveUri. The result is an
 * `{ ok, data }` envelope in Storybook mocks but the bare asset on a live
 * page (see card.spec.md assumption 4), so both are accepted; checking the
 * `data` key's presence, not truthiness, keeps a `{ data: null }` "not
 * found" envelope from being read as an asset. Best effort: any failure
 * yields null rather than throwing.
 */
async function resolveAsset(uri, fns) {
  if (!uri) return null;
  try {
    const res = await fns?.resolveUri?.(uri);
    return res && 'data' in res ? res.data : (res ?? null);
  } catch {
    return null;
  }
}

/**
 * Per the real SquizImage schema (confirmed via image-gallery's own
 * resolveImage): imageVariations.original is a single object, not an
 * array. Falls back to a generic asset shape (plain url/name) if the
 * resolved value isn't SquizImage-shaped -- see featured-content.spec.md
 * assumption 1.
 */
function resolveImage(asset) {
  if (!asset) return null;
  const original = asset.imageVariations?.original || {};
  if (original.url) {
    return { url: original.url, alt: asset.alt || asset.name || '' };
  }
  const url = asset.url || (Array.isArray(asset.urls) ? asset.urls[0] : '') || '';
  return url ? { url, alt: asset.alt || asset.name || '' } : null;
}

/**
 * Renders both buttons side by side, omitting the wrapper entirely if
 * neither has both text and a resolvable link -- see renderButton().
 */
function renderButtons(primaryButton, secondaryButton) {
  const primaryHtml = renderButton(primaryButton, 'button featured-content__button');
  const secondaryHtml = renderButton(secondaryButton, 'button button-secondary featured-content__button');
  if (!primaryHtml && !secondaryHtml) return '';
  return `<div class="featured-content__actions">${primaryHtml}${secondaryHtml}</div>`;
}

/**
 * A button only renders once it has both its own `text` and a link with a
 * url -- text alone with no destination would be a dead button. This is
 * how the secondary button (blank text by default) stays hidden until an
 * editor fills it in. `button.link` is a SquizLink, so it already arrives as
 * a { text, url, target } object -- no fns.resolveUri() round-trip needed,
 * unlike the `image` field. Its own `link.text` is ignored: each button's
 * dedicated `text` field is the label.
 */
function renderButton(button, className) {
  const text = button?.text || '';
  const { url, target } = button?.link || {};
  if (!text || !url) return '';
  const targetAttrs = target && target !== '_self'
    ? ` target="${escHTML(target)}" rel="noopener noreferrer"`
    : '';
  return `<a class="${className}" href="${escURL(url)}"${targetAttrs}>${escHTML(text)}</a>`;
}
