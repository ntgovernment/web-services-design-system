import squizStoryRenderer from '../../_shared/plugins/squizStoryRenderer.js';
import squizInfoMock from '../../_shared/plugins/squizInfo.mock.js';
import comp from './main.js';

const squiz = squizStoryRenderer(comp.main);

export default {
    title: "Z dev tests/dxp-inxpector"
}

export const InspectorKitchenSink = {
    render: (args) => {
        const info = squizInfoMock({
            ctx: args.ctx,
            // mock: {
            //     resolveUri() {
            //         return 
            //     }
            // }
        });
        return squiz(args, info)
    },
    args: {
        ctx: { url: 'mocked', assetId: 1},
        resolveUriArg: "mocked",
        resolveMatrixAssetByIdArgs: '["mocked", []]',
        resolveMatrixAssetByUrlArgs: '["mocked", []]'
    },
    // argTypes: {
    //     ctx: {
    //         url: { copntrol: 'text' },
    //         assetId: 'number'
    //     },
    //     resolveUriArg: { control: "text" },
    //     resolveMatrixAssetByIdArgs: { control: "text" },
    //     resolveMatrixAssetByUrlArgs: { control: "text" }
    // }
}