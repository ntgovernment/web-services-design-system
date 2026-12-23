import { html } from "lit";
import { expect, userEvent, waitFor } from "storybook/test";
import squizStoryRenderer from "../../_shared/plugins/squizStoryRenderer.js";
import comp from "./main.js";
import agencyLogo from "./previews/mocks/ntg-primary-reverse.svg";
import "./header.stories.css";

const squiz = squizStoryRenderer(comp.main);

function withPageContent(args) {
  return html`
    <div>
      ${squiz(args)}
      <main>
        <div class="content-area">
          <p>Some sample content</p>
        </div>
      </main>
    </div>
  `;
}

const popularLinks = [
  ["Bus timetables and maps", "https://nt.gov.au/driving/public-transport-cycling/public-buses"],
  ["Check your rego", "https://nt.gov.au/driving/rego/existing-nt-registration/rego-check"],
  ["Find a Motor Vehicle Registry (MVR)", "https://nt.gov.au/driving/mvr"],
  ["Government priorities", "https://nt.gov.au/about-government/government-priorities"],
  ["School term dates", "https://nt.gov.au/learning/primary-and-secondary-students/school-term-dates-in-nt"],
  ["Litchfield National Park", "https://nt.gov.au/parks/find-a-park/litchfield-national-park"],
  ["Ochre card", "https://nt.gov.au/emergency/child-safety/working-with-children-clearance"],
];

function withNtGovAuPage(args) {
  if (args.variant !== "nt-gov-au") return withPageContent(args);

  return html`
    <div class="ntg-homepage-story">
      ${squiz(args)}
      <main class="ntg-homepage-story__hero">
        <div class="ntg-homepage-story__content">
          <h1>Northern Territory Government</h1>
          <p>Find information and services</p>
          <form class="ntg-homepage-story__search" action=${args.searchAction || "/search"} method="get" role="search" aria-label="Homepage search">
            <input type="search" name=${args.searchQueryParam || "q"} aria-label="Search" />
            <button type="submit">
              <svg viewBox="0 0 16 16" width="18" height="18" fill="none" aria-hidden="true">
                <path d="M11.5 11.5 15 15M7 12.5A5.5 5.5 0 1 0 7 1.5a5.5 5.5 0 0 0 0 11Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              Search
            </button>
          </form>
          <nav class="ntg-homepage-story__popular" aria-label="Popular">
            <h2>Popular</h2>
            <ul>
              ${popularLinks.map(([label, url]) => html`<li><a href=${url}>${label}</a></li>`)}
            </ul>
          </nav>
        </div>
      </main>
    </div>
  `;
}

export default {
  title: "dxp components/Header",
  parameters: {
    noContentArea: true,
    controls: {
      expanded: true,
      sort: "requiredFirst",
    },
  },
};

const argTypes = {
  variant: {
    control: "select",
    options: ["nt-gov-au", "agency-internet"],
    table: { category: "1. Layout" },
  },
  agencyName: {
    control: "text",
    if: { arg: "variant", neq: "nt-gov-au" },
    table: { category: "2. Agency Variant Only" },
  },
  agencyLinkType: {
    control: "select",
    options: ["matrix-asset", "custom-url"],
    if: { arg: "variant", neq: "nt-gov-au" },
    table: { category: "2. Agency Variant Only" },
  },
  agencyLinkAsset: {
    control: "text",
    if: { arg: "agencyLinkType", eq: "matrix-asset" },
    table: { category: "2. Agency Variant Only" },
  },
  agencyCustomUrl: {
    control: "text",
    if: { arg: "agencyLinkType", eq: "custom-url" },
    table: { category: "2. Agency Variant Only" },
  },
  links: {
    control: "object",
    if: { arg: "variant", neq: "agency-internet" },
    table: { category: "3. Navigation" },
  },
};

const ntGovAuArgs = {
  variant: "nt-gov-au",
  links: [
    {
      label: "Find online services",
      linkType: "custom-url",
      customUrl: "https://nt.gov.au/services",
    },
    {
      label: "Contacts",
      linkType: "custom-url",
      customUrl: "https://nt.gov.au/contacts",
    },
  ],
};
const ntGovAuHtml = await squiz.markup(ntGovAuArgs);

export const NtGovAu = {
  name: "NTG",
  render: (args) => withNtGovAuPage(args),
  args: ntGovAuArgs,
  argTypes,
  parameters: {
    docs: {
      description: {
        story: "The homepage banner and desktop search placement are story-only examples. The Header component retains its own search.",
      },
      source: { code: ntGovAuHtml, language: "html", type: "code" },
    },
  },
  play: async ({ args, canvasElement }) => {
    if (args.variant !== "nt-gov-au") return;

    const root = canvasElement.querySelector("[data-header-root]");
    const searchToggle = root?.querySelector("[data-header-search-toggle]");
    const searchPanel = root?.querySelector("[data-header-search-panel]");
    const searchClose = root?.querySelector("[data-header-search-close]");
    const menuToggle = root?.querySelector("[data-header-menu-toggle]");
    const menuPanel = root?.querySelector("[data-header-menu-panel]");
    const menuClose = root?.querySelector("[data-header-menu-close]");

    await expect(root).toBeTruthy();
    const homepageSearch = canvasElement.querySelector(".ntg-homepage-story__search");
    await expect(homepageSearch).toHaveAttribute("method", "get");
    await expect(homepageSearch).toHaveAttribute("action", args.searchAction || "/search");
    await expect(homepageSearch?.querySelector("input")).toHaveAttribute(
      "name",
      args.searchQueryParam || "q",
    );
    if (canvasElement.ownerDocument.hasFocus()) {
      const homepageSearchInput = homepageSearch?.querySelector("input");
      const homepageSearchButton = homepageSearch?.querySelector("button");
      await userEvent.click(homepageSearchInput);
      await expect(homepageSearchInput).toHaveFocus();
      await waitFor(() => expect(homepageSearchInput).toHaveStyle({ outlineStyle: "none" }));
      await expect(homepageSearch).toHaveStyle({ outlineStyle: "solid", outlineWidth: "4px" });
      await userEvent.tab();
      await expect(homepageSearchButton).toHaveFocus();
      await waitFor(() => expect(homepageSearchButton).toHaveStyle({ outlineStyle: "none" }));
      await expect(homepageSearch).toHaveStyle({ outlineStyle: "solid", outlineWidth: "4px" });
      homepageSearchButton.blur();
    }

    await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
    await expect(searchPanel?.hidden).toBe(true);
    if (searchToggle?.getClientRects().length) {
      await userEvent.click(searchToggle);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "true");
      await expect(searchPanel?.hidden).toBe(false);
      await userEvent.click(searchClose);
      await expect(searchToggle).toHaveAttribute("aria-expanded", "false");
      await expect(searchPanel?.hidden).toBe(true);
    }

    if (menuToggle) {
      await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
      await expect(menuPanel?.hidden).toBe(true);
      if (menuToggle.getClientRects().length) {
        await userEvent.click(menuToggle);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
        await expect(menuPanel?.hidden).toBe(false);
        await userEvent.click(menuClose);
        await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
        await expect(menuPanel?.hidden).toBe(true);
      }
    }
  },
};

const agencyInternetArgs = {
  variant: "agency-internet",
  agencyName: "Department of Corporate and Digital Development",
  agencyLinkType: "custom-url",
  agencyCustomUrl: "https://dcdd.nt.gov.au",
  logoSource: agencyLogo,
  links: [
    {
      label: "Find online services",
      linkType: "custom-url",
      customUrl: "https://nt.gov.au/services",
    },
    {
      label: "Contacts",
      linkType: "custom-url",
      customUrl: "https://nt.gov.au/contacts",
    },
  ],
};
const agencyInternetHtml = await squiz.markup(agencyInternetArgs);

export const AgencyInternet = {
  render: (args) => withPageContent(args),
  args: agencyInternetArgs,
  argTypes,
  parameters: {
    docs: {
      source: { code: agencyInternetHtml, language: "html", type: "code" },
    },
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const logo = canvasElement.querySelector(".ntg-header__logo-image--agency");
      expect(logo?.naturalWidth).toBeGreaterThan(0);
    });
  },
};
