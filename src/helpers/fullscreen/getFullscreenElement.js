/**
 * The element displayed fullscreen by the browser, or `null` — the `webkit`
 * spelling of Safari before 16.4 included.
 *
 * The same node while nothing changes : a stable snapshot for
 * `useSyncExternalStore`. In a component, read
 * {@link module:hooks/useFullscreenElement}.
 *
 * @module helpers/fullscreen/getFullscreenElement
 *
 * @returns {?Element}
 *
 * @example
 * ```js
 * const shown = getFullscreenElement() === frame ;
 * ```
 */
const getFullscreenElement = () =>
{
    const page = globalThis.document ;

    return page?.fullscreenElement ?? page?.webkitFullscreenElement ?? null ;
} ;

export default getFullscreenElement ;
