import { escURL, escHTML } from "./xss.js";
export const BlankSquizLinkData = {
    url: '#no-url-found',
    text: 'no text found'
};
export function renderSquizLink(data, innerHTML = "") {
    const ext = extendSquizLink(data);
    return `<a ${ext.attrs}>${innerHTML || escHTML(data.text)}</a>`;
}
export function extendSquizLink(data) {
    const extended = {
        ...BlankSquizLinkData,
        ...data,
        url: escURL(data.url || BlankSquizLinkData.url),
        rel: data.target === "_blank" && !data.assetId ? "noopener noreferrer" : "",
        get attrs() {
            const { url: href, title, text, target, rel } = this;
            const parts = [`href=${href}`];
            if (title && title !== text)
                parts.push(`title=${title}`);
            if (target)
                parts.push(`target=${target}`);
            if (rel)
                parts.push(`rel=${rel}`);
            return parts.join(' ');
        }
    };
    return extended;
}
