import { html } from "lit";
import React from "react";
import { Title, Description, Stories } from "@storybook/addon-docs/blocks";
import "../dist/css/ds-tokens.css";
import "./preview.css";
import "../src/dxp/entry.js";

const withTheme = (story, context) => {
  const ownerDocument = context.canvasElement?.ownerDocument || document;
  ownerDocument.documentElement.setAttribute("data-theme", context.globals.theme || "ntg");
  return story();
};

const withContentArea = (story, context) => {
  const result = story();
  if (context.parameters?.noContentArea) return result;
  if (typeof result === "string") return `<div class="content-area">${result}</div>`;
  return html`<div class="content-area">${result}</div>`;
};

export const globalTypes = {
  theme: {
    name: "Theme",
    description: "Switch the token theme used by the preview iframe.",
    toolbar: {
      icon: "paintbrush",
      items: [
        { value: "ntg", title: "NTG" },
        { value: "central", title: "Central" },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { theme: "ntg" };
export const decorators = [withTheme, withContentArea];
export const tags = ["autodocs"];
export const parameters = {
  layout: "fullscreen",
  backgrounds: null,
  controls: { expanded: true },
  options: {
    storySort: {
      method: "alphabetical",
      order: ["CSS Components", ["Typography", "Buttons", "Forms", "*", "Layout"]],
    },
  },
  a11y: { config: {} },
  docs: {
    page: () => React.createElement(
      React.Fragment,
      null,
      React.createElement(Title),
      React.createElement(Description),
      React.createElement(Stories),
    ),
  },
};
