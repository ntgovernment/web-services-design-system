import createAssetResolver from '../../_shared/utils/createAssetResolver.js';

export default {
    async main({title = 'On this page', advanced: {hn = 'h2', area = '.content-area'}}, info) {
        const {
            ctx: { assetId },
            fns,
            editor,
            env: { MATRIX_API_IDENTIFIER } = {}
        } = info;
        if (!MATRIX_API_IDENTIFIER) {
            return `<span data-anchor-nav>${!editor ? '<!--' : ''}
                <code>MATRIX_API_IDENTIFIER</code> must be set in the DXP Components Set.
            ${!editor ? '-->' : ''}</div>`;
        }
        
        const assetResolver = createAssetResolver(MATRIX_API_IDENTIFIER, info);
        
        const key = 'anchor_nav';
        const result = await assetResolver(assetId);

        return `${
            result?.data?.metadata?.sidebar_items?.includes(key) ?
            `<span data-anchor-nav='${JSON.stringify({ title, hn, area })}'></span>` :
            `<!-- ${key}: disabled -->`
        }`;
    }
}
