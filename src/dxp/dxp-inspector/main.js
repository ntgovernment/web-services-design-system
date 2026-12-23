import { componentAttrs } from "../_utils/component.helper";

function serialiseUrl(url) {
    if (url instanceof URL) {
        return url.href;
    }
    return url ?? '';
}

/**
 * `{...ctx}` (used below) only copies ctx's own ENUMERABLE properties -- it
 * silently misses (a) own properties explicitly marked non-enumerable, (b)
 * getters/methods defined on ctx's prototype rather than on the instance
 * itself (common if the platform hands us a class instance, not a plain
 * object), and -- confirmed live, this is a real gap, not just theoretical
 * -- (c) any property whose value is exactly `undefined`: JSON.stringify()
 * drops those keys entirely even though Object.keys() still lists them as
 * existing. This walks every own + prototype property name and reads each
 * one's *actual value* unconditionally (no "already shown, skip it"
 * shortcut -- that shortcut was the bug that hid `incomingUrl`'s value the
 * first time this ran), converting `undefined` to an explicit
 * '(undefined)' marker string so it can never silently vanish again.
 */
function inspectCtxShape(ctx) {
    if (!ctx || typeof ctx !== 'object') {
        return {type: typeof ctx};
    }

    const ownEnumerableKeys = Object.keys(ctx);
    const ownAllPropertyNames = Object.getOwnPropertyNames(ctx);

    const prototypeNames = new Set();
    let proto = Object.getPrototypeOf(ctx);
    while (proto && proto !== Object.prototype) {
        Object.getOwnPropertyNames(proto)
            .filter((name) => name !== 'constructor')
            .forEach((name) => prototypeNames.add(name));
        proto = Object.getPrototypeOf(proto);
    }

    const allPropertyValues = {};
    for (const name of new Set([...ownAllPropertyNames, ...prototypeNames])) {
        try {
            const value = ctx[name];
            if (typeof value === 'function') {
                allPropertyValues[name] = '(function)';
            } else if (value === undefined) {
                allPropertyValues[name] = '(undefined)';
            } else {
                allPropertyValues[name] = value;
            }
        } catch (err) {
            allPropertyValues[name] = {_accessError: err?.message ?? String(err)};
        }
    }

    return {
        ownEnumerableKeys,
        ownAllPropertyNames,
        prototypeOwnPropertyNames: [...prototypeNames],
        allPropertyValues,
    };
}

function serialiseCtx(ctx) {
    return {
        ...ctx,
        url: serialiseUrl(ctx?.url),
        note: ctx?.editor
            ? 'In Page Builder, ctx.url is usually the DXP preview URL, not the public site URL.'
            : undefined,
        _shapeInspection: inspectCtxShape(ctx),
    };
}

function normaliseIdArgs(assetIdOverride, attributes, ctxAssetId) {
    const assetId = assetIdOverride || ctxAssetId || '';
    const attrs = Array.isArray(attributes) ? attributes.filter(Boolean) : [];
    return [String(assetId), attrs];
}

function normaliseUrlArgs(urlOverride, attributes, ctxUrl) {
    const url = serialiseUrl(urlOverride || ctxUrl);
    const attrs = Array.isArray(attributes) ? attributes.filter(Boolean) : [];
    return [url, attrs];
}

function settleResult(settled) {
    if (settled.status === 'fulfilled') {
        return {ok: true, data: settled.value};
    }

    const reason = settled.reason;
    return {
        ok: false,
        error: reason?.message ?? String(reason),
    };
}

function formatCall(name, args) {
    return `${name}(${args.map((arg) => JSON.stringify(arg)).join(', ')})`;
}

/**
 * Raw server-side fetch() test -- for checking whether this edge runtime's
 * own outbound requests can reach a given URL (e.g. a real page route,
 * as opposed to an already-confirmed-working API route like
 * CONTENT_API_URL), independent of Cloudflare/bot-protection that might
 * block requests from other environments (e.g. a plain CLI/sandbox curl).
 * Only returns a short snippet of the body, not the full page, to keep the
 * debug output readable -- long enough to tell real page HTML apart from a
 * Cloudflare challenge page ("Just a moment...").
 */
async function testFetch(url) {
    if (!url) return { skipped: true, reason: 'No fetchUrlArg provided.' };
    try {
        const res = await fetch(url);
        const bodyText = await res.text();
        return {
            ok: res.ok,
            status: res.status,
            statusText: res.statusText,
            bodyLength: bodyText.length,
            bodySnippet: bodyText.slice(0, 500),
            looksLikeCloudflareChallenge: /Just a moment|cf-browser-verification|challenges\.cloudflare\.com/i.test(bodyText),
        };
    } catch (err) {
        return { ok: false, error: err?.message ?? String(err) };
    }
}

export default {
    async main(input = {}, info) {
        const {resolveUriArg = '', rawUriArg = '', assetIdOverride = '', urlOverride = '', attributes = [], fetchUrlArg = ''} = input;
        const {env, ctx, fns} = info;
        const ctxDisplay = serialiseCtx(ctx);
        const byIdArgs = normaliseIdArgs(assetIdOverride, attributes, ctx?.assetId);
        const byUrlArgs = normaliseUrlArgs(urlOverride, attributes, ctx?.url);

        const resolveUriPromise = resolveUriArg
            ? fns.resolveUri(resolveUriArg)
            : Promise.resolve({
                  skipped: true,
                  reason: 'No resolveUriArg provided. resolveUri requires a matrix-asset-uri, not ctx.url.',
              });

        const resolveRawUriPromise = rawUriArg
            ? fns.resolveUri(rawUriArg)
            : Promise.resolve({skipped: true, reason: 'No rawUriArg provided.'});

        const resolveByIdPromise = byIdArgs[0]
            ? fns.resolveMatrixAssetById(byIdArgs[0], byIdArgs[1])
            : Promise.resolve({skipped: true, reason: 'No asset ID available in override or ctx.assetId.'});

        const resolveByUrlPromise = byUrlArgs[0]
            ? fns.resolveMatrixAssetByUrl(byUrlArgs[0], byUrlArgs[1])
            : Promise.resolve({skipped: true, reason: 'No URL available in override or ctx.url.'});

        const fetchTestPromise = testFetch(fetchUrlArg);

        const [resolveUriResult, resolveRawUriResult, resolveMatrixAssetByIdResult, resolveMatrixAssetByUrlResult, fetchTestResult] = await Promise.allSettled([
            resolveUriPromise,
            resolveRawUriPromise,
            resolveByIdPromise,
            resolveByUrlPromise,
            fetchTestPromise,
        ]);

        const displayResults = {
            byIdArgs,
            byUrlArgs,
            resolveUri: {
                call: resolveUriArg ? formatCall('resolveUri', [resolveUriArg]) : '(skipped)',
                result: settleResult(resolveUriResult),
            },
            resolveUriRaw: {
                call: rawUriArg ? formatCall('resolveUri', [rawUriArg]) : '(skipped)',
                note: 'Free-text variant of resolveUri, bypassing the Asset Tree picker -- for testing non-standard URI suffixes.',
                result: settleResult(resolveRawUriResult),
            },
            resolveMatrixAssetById: {
                call: formatCall('resolveMatrixAssetById', byIdArgs),
                result: settleResult(resolveMatrixAssetByIdResult),
            },
            resolveMatrixAssetByUrl: {
                call: formatCall('resolveMatrixAssetByUrl', byUrlArgs),
                note:
                    ctx?.editor && !urlOverride
                        ? 'Using ctx.url default. Set urlOverride to test with the public site URL.'
                        : undefined,
                result: settleResult(resolveMatrixAssetByUrlResult),
            },
            fetchTest: {
                call: fetchUrlArg ? `fetch(${JSON.stringify(fetchUrlArg)})` : '(skipped)',
                note: 'Raw server-side fetch() -- checks whether THIS edge runtime can reach the given URL (e.g. blocked by Cloudflare/bot-protection or not), independent of what a CLI/sandbox test shows.',
                result: settleResult(fetchTestResult),
            },
        };

        return /*html*/ `<div ${componentAttrs("dxp-inspector", input)}>
            <details open>
                <summary>DXP Inspector</summary>
                <details open>
                    <summary>ctx</summary>
                    <pre><code>${JSON.stringify(ctxDisplay, null, 2)}</code></pre>
                </details>
                <details open>
                    <summary>fns</summary>
                    <small>${Object.keys(fns).join(', ')}</small>
                    <pre><code>${JSON.stringify(displayResults, null, 2)}</code></pre>
                </details>
                <details open>
                    <summary>env</summary>
                    <small>Component is configured for <code>INSPECTOR_ENV</code> you can set that to test if you need to</small>
                    <pre><code>${JSON.stringify(env, null, 2)}</code></pre>
                </details>
            </details>
        </div>`;
    },
};
