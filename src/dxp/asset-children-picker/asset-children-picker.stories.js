import squizStoryRenderer from "../../_shared/plugins/squizStoryRenderer.js";
import squizInfoMock from "../../_shared/plugins/squizInfo.mock.js";
import comp from "./main.js";

const squiz = squizStoryRenderer(comp.main);

export default {
  title: "Z dev tests/asset-children-picker",
};

export const NoArgs = {
  render: (args) => {
    const info = squizInfoMock({ ctx: args.ctx });
    return squiz(args, info);
  },
  args: {
    ctx: { url: "mocked", assetId: 1 },
    parentAsset: "",
  },
};
