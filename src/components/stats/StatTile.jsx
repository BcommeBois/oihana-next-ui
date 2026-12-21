import cn from '../../themes/helpers/cn' ;

import Link from '../links/Link' ;

/**
 * One tile of a {@link module:components/stats/StatBand} : a small uppercase
 * title with its glyph, then whatever the figure is — a number, a rate, a bar,
 * a sentence.
 *
 * **With `href`, the whole tile is the link.** A tile summarises a page ; the
 * reader goes there by clicking anywhere on the figure, not on a word under
 * it. The hover tint says it is clickable ; the figures inside are laid out as
 * on a static tile, so a band mixing both reads as one.
 *
 * @module components/stats/StatTile
 *
 * @param {Object}            props
 * @param {React.ReactNode}   [props.children]  - The figure.
 * @param {string}            [props.className] - Where the tile sits in the grid (`sm:col-span-2`), or another look.
 * @param {string}            [props.href]      - Makes the whole tile a link to the page it summarises.
 * @param {React.ElementType} [props.icon]      - The tile's glyph, a COMPONENT (`MdInsights`), not an element.
 * @param {React.ReactNode}   [props.title]     - The small title above the figure.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * import StatTile from 'oihana-next-ui/components/stats/StatTile' ;
 *
 * <StatTile href="/reports/visits" icon={ MdInsights } title="Visits">
 *     <span className="text-2xl font-semibold tabular-nums">12 480</span>
 * </StatTile>
 * ```
 */
const StatTile = ( { children , className , href , icon : Icon , title } ) =>
{
    const classes = cn(
        'flex flex-col gap-1 bg-base-100 p-4' ,
        href && 'transition-colors hover:bg-base-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40' ,
        className ,
    ) ;

    const heading = ( Icon || title ) && (
        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-base-content/55">
            { Icon && <Icon aria-hidden className="size-3.5 shrink-0" /> }
            { title }
        </span>
    ) ;

    if ( href )
    {
        return (
            <Link className={ classes } href={ href }>
                { heading }
                { children }
            </Link>
        ) ;
    }

    return (
        <div className={ classes }>
            { heading }
            { children }
        </div>
    ) ;
} ;

StatTile.displayName = 'StatTile' ;

export default StatTile ;
