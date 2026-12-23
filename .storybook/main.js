import { fileURLToPath } from "node:url";
import globalData from "@csstools/postcss-global-data";
import { vite as csfPlugin } from "@storybook/csf-plugin";
import customMedia from "postcss-custom-media";

const customMediaFile = fileURLToPath(new URL("../src/css-components/custom-media.css", import.meta.url));

export default {
  core: { disableTelemetry: true },
  stories: ["../src/**/*.stories.@(js|mjs)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/web-components-vite",
    options: {},
  },
  viteFinal: async (config) => {
    config.plugins ??= [];
    config.plugins.push(csfPlugin({}));
    config.css ??= {};
    config.css.postcss = {
      plugins: [globalData({ files: [customMediaFile] }), customMedia()],
    };
    config.build ??= {};
    config.build.target = "esnext";
    return config;
  },
  previewHead: (head) => `
    ${head}
    <script src="https://kit.fontawesome.com/9bf658a5c7.js" crossorigin="anonymous"></script>
    <link href="https://fonts.googleapis.com/css?family=Lato:400,400i,700,900" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css?family=Roboto:400,400i,700,900" rel="stylesheet">
  `,
};
