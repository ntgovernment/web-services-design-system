import { escHTML, escURL } from "../../_shared/utils/xss.js";
import { renderSquizLink, extendSquizLink } from "../../_shared/utils/squiz-links.js";
import { componentAttrs, mergeDefaultModifiers } from "../_utils/component.helper";
import { detectBrand } from "../_utils/detectBrand";

const NTG_HOME_URL = "https://nt.gov.au";
const NTG_LOGO_URL = "https://nt.gov.au/_design/css/main.css/logo-ntg-mono.svg";
const COPYRIGHT_OWNER = "Northern Territory Government of Australia";
const DEFAULT_FINAL_TEXT =
  "The Northern Territory Government acknowledges the Traditional Owners of the Northern Territory and recognises their continuing cultural and spiritual connections to the lands, waters and communities. We pay our respects to all Aboriginal and Torres Strait Islander people and their cultures, their Elders past and present, and to future generations.";

export default {
  async main(input = {}, info) {
    const { menus = [], ancillary = [], finalText = "" } = input;

    return /* html */ `<!-- ${JSON.stringify(input,null,2)} -->
    <footer ${componentAttrs("footer", mergeDefaultModifiers(input, ['fullwidth background']))} role="contentinfo">
        ${renderTop(menus)}
        ${renderMiddle(ancillary)}
        ${renderBottom(finalText)}
    </footer>`;
  },
};

function renderTop(menus) {
  const groups = (Array.isArray(menus) ? menus : [])
    .map((menu, index) => renderMenuGroup(menu, index))
    .filter(Boolean)
    .join("");

  if (!groups) return "";

  return `
    <div class="footer__top">
      <div class="footer__groups">
${groups}
      </div>
    </div>`;
}

function renderMiddle(ancillary) {
  const links = (Array.isArray(ancillary) ? ancillary : [])
    .map(link => `<li>${renderLink(link)}</li>`)
    .filter(Boolean)
    .join("");

  return `
    <div class="footer__middle">
      <div class="footer__brand">
        <a class="logo__ntg-primary" href="${escURL(NTG_HOME_URL)}" title="Visit NT.GOV.AU">
          <span class="sr-only">Visit NT.GOV.AU</span>
        </a>
      </div>
      ${links ? `<nav class="footer__ancillary" aria-label="Footer links"><ul class="footer__ancillary-list">${links}</ul></nav>` : ""}
    </div>`;
}

function renderBottom(finalText) {
  const year = new Date().getFullYear();
  const text = String(finalText ?? "").trim() || DEFAULT_FINAL_TEXT;

  return `
    <div class="footer__bottom">
      <div>${escHTML(text)}</div>
      <div>&copy; ${year} ${escHTML(COPYRIGHT_OWNER)}</div>
    </div>`;
}

function renderMenuGroup(menu, index) {
  if (!menu || typeof menu !== "object") return "";

  const title = String(menu.menuTitle ?? "").trim();
  const menuType = ["bullet", "icon", "none"].includes(menu.menuType)
    ? menu.menuType
    : "bullet";
  const items = Array.isArray(menu.menuItems) ? menu.menuItems : [];
  const renderedItems = items.map((item) => `<li>${renderLink(item, menuType)}</li>`).filter(Boolean).join("");

  if (!title && !renderedItems) return "";

  const listModifier = menuType == 'bullet' ? '' : ' unstyled-list';
  return `
        <section class="footer__group footer__group--${escHTML(menuType)}" aria-labelledby="footer-group-${index}">
          ${title ? `<h2 id="footer-group-${index}">${escHTML(title)}</h2>` : ""}
          ${renderedItems ? `<ul class="footer__menu${listModifier}">${renderedItems}</ul>` : ""}
        </section>`;
}

function renderLink(link, menuType) {
  const { text, attrs} = extendSquizLink(link);
  const showIcon = menuType === "icon";
  let contentHTML = escHTML(text);
  if (showIcon) {
    const { iconClass } = detectBrand(link);
    contentHTML = renderIcon(iconClass, text)
  };
  return `<a ${attrs} class="plain"><span class="decorate">${contentHTML}</span></a>`;
}

function renderIcon(iconClass, text) {
  return `<span class="footer__icon" aria-hidden="true"><i class="${escHTML(iconClass)}"></i></span><span>${escHTML(text)}</span>`;
}
