import cn from '../../themes/helpers/cn' ;

/**
 * The class of a skin layer — the rules live in `themes/page-skin.css`.
 * @type {string}
 */
export const PAGE_SKIN_CLASS = 'page-skin' ;

/**
 * The class of the season's layer, when a fallback is drawn beside it.
 * @type {string}
 */
export const PAGE_SKIN_SEASON_CLASS = 'page-skin-season' ;

/**
 * The class of the fallback layer, drawn in season for the reader who refuses it.
 * @type {string}
 */
export const PAGE_SKIN_FALLBACK_CLASS = 'page-skin-fallback' ;

/**
 * The class of a drifting layer.
 * @type {string}
 */
export const PAGE_SKIN_DRIFT_CLASS = 'page-skin-drift' ;

/**
 * The `@keyframes` of each direction of drift.
 * @type {Object<string,string>}
 */
export const PAGE_SKIN_DRIFTS =
{
    x : 'page-skin-drift-x' ,
    y : 'page-skin-drift-y' ,
} ;

/**
 * One layer : the motif as a mask, painted in `base-300`.
 *
 * @param {Object} props
 * @param {Object} props.skin
 * @param {string} [props.variant]
 * @returns {React.ReactElement}
 */
const Layer = ( { skin , variant } ) =>
{
    const { duration , opacity = {} , pattern } = skin ;

    const drift = PAGE_SKIN_DRIFTS[ skin.drift ] ;
    const tile  = `${ pattern.size.width }px ${ pattern.size.height }px` ;

    const style =
    {
        animationDuration        : drift && duration ? `${ duration }s` : undefined ,
        animationName            : drift ,
        maskImage                : pattern.svg ,
        maskSize                 : tile ,
        WebkitMaskImage          : pattern.svg ,
        WebkitMaskSize           : tile ,
        '--page-skin-alpha'      : opacity.light ,
        '--page-skin-alpha-dark' : opacity.dark ,
        '--page-skin-step-x'     : `${ pattern.size.width }px` ,
        '--page-skin-step-y'     : `${ pattern.size.height }px` ,
    } ;

    return (
        <div
            aria-hidden
            className = { cn( PAGE_SKIN_CLASS , variant , drift && PAGE_SKIN_DRIFT_CLASS ) }
            style     = { style }
        />
    ) ;
} ;

/**
 * A background layer fixed behind the page : a motif (one of
 * `themes/plugins/background-patterns/patterns`) painted in `base-300`, still
 * or drifting, its opacity set for light and dark apart.
 *
 * Out of season it draws the `fallback` skin, if any. In season it draws the
 * season's skin AND the fallback, and `themes/page-skin.css` shows exactly one
 * of them : the fallback when `<html>` carries `data-season-off` — the reader
 * refused the season — so that refusing means « the ordinary background »,
 * not « no background », and the switch of {@link module:hooks/useThemeSeason}
 * takes effect without a trip to the server.
 *
 * The season is resolved by the caller (see {@link module:core/seasons/resolveSeason}),
 * once, for the attributes of `<html>` and for this layer : the component reads
 * no cookie and can be rendered anywhere. Import `oihana-next-ui/themes/page-skin.css`
 * once in the app's CSS.
 *
 * Under `prefers-reduced-motion`, the motif stays and the drift stops.
 *
 * @module components/backgrounds/PageSkin
 *
 * @param {Object} props
 * @param {string|null} [props.season] - The season of the day, or `null`.
 * @param {Object<string,PageSkinSettings>} [props.skins={}] - The skin of each season.
 * @param {PageSkinSettings} [props.fallback] - The skin of the rest of the year, and of a refused season.
 *
 * @typedef {Object} PageSkinSettings
 * @property {{ svg : string , size : { width : number , height : number } }} pattern - A background pattern.
 * @property {{ light : number , dark : number }} [opacity] - The layer's opacity in each mode.
 * @property {'x'|'y'} [drift]  - The direction it travels in ; still when left out.
 * @property {number} [duration] - Seconds to travel one tile.
 *
 * @returns {React.ReactElement|null}
 *
 * @example
 * ```jsx
 * import PageSkin from 'oihana-next-ui/components/backgrounds/PageSkin' ;
 * import bubbles  from 'oihana-next-ui/themes/plugins/background-patterns/patterns/bubbles' ;
 * import texture  from 'oihana-next-ui/themes/plugins/background-patterns/patterns/texture' ;
 *
 * <PageSkin
 *     fallback = { { pattern : texture , opacity : { light : 0.7 , dark : 0.9 } } }
 *     season   = { season }
 *     skins    = { { winter : { pattern : bubbles , drift : 'y' , duration : 45 , opacity : { light : 0.2 , dark : 0.5 } } } }
 * />
 * ```
 */
const PageSkin = ( { fallback , season , skins = {} } ) =>
{
    const seasonal = season ? skins?.[ season ] : undefined ;

    if ( !seasonal )
    {
        return fallback ? <Layer skin={ fallback } /> : null ;
    }

    return (
        <>
            <Layer
                skin    = { seasonal }
                variant = { fallback ? PAGE_SKIN_SEASON_CLASS : undefined }
            />
            {
                fallback &&
                <Layer
                    skin    = { fallback }
                    variant = { PAGE_SKIN_FALLBACK_CLASS }
                />
            }
        </>
    ) ;
} ;

PageSkin.displayName = 'PageSkin' ;

export default PageSkin ;
