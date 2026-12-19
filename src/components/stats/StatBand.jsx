import { Children } from 'react' ;

import cn from '../../themes/helpers/cn' ;

/**
 * The column classes a band may take, written out so Tailwind finds them.
 *
 * @type {Object<string,Object<number,string>>}
 */
const COLUMNS =
{
    base :
    {
        1 : 'grid-cols-1' , 2 : 'grid-cols-2' , 3 : 'grid-cols-3' , 4 : 'grid-cols-4' , 5 : 'grid-cols-5' , 6 : 'grid-cols-6' ,
    } ,
    sm :
    {
        1 : 'sm:grid-cols-1' , 2 : 'sm:grid-cols-2' , 3 : 'sm:grid-cols-3' , 4 : 'sm:grid-cols-4' , 5 : 'sm:grid-cols-5' , 6 : 'sm:grid-cols-6' ,
    } ,
    lg :
    {
        1 : 'lg:grid-cols-1' , 2 : 'lg:grid-cols-2' , 3 : 'lg:grid-cols-3' , 4 : 'lg:grid-cols-4' , 5 : 'lg:grid-cols-5' , 6 : 'lg:grid-cols-6' ,
    } ,
    xl :
    {
        1 : 'xl:grid-cols-1' , 2 : 'xl:grid-cols-2' , 3 : 'xl:grid-cols-3' , 4 : 'xl:grid-cols-4' , 5 : 'xl:grid-cols-5' , 6 : 'xl:grid-cols-6' ,
    } ,
} ;

/**
 * The columns of a band of `count` tiles, when none are given : one column on
 * a phone, two from `sm`, all of them on one row from `lg` up to four.
 *
 * @param {number} count
 * @returns {{ base : number , sm ?: number , lg ?: number }}
 */
export const statBandColumns = count =>
{
    if ( count <= 1 )
    {
        return { base : 1 } ;
    }

    if ( count === 2 )
    {
        return { base : 1 , sm : 2 } ;
    }

    return { base : 1 , sm : 2 , lg : Math.min( count , 4 ) } ;
} ;

/**
 * A band of figures : {@link module:components/stats/StatTile}s side by side
 * in ONE object, with hairlines between them — a grid with a one-pixel gap on
 * a darker ground, rather than a row of cards.
 *
 * The columns follow the count of tiles (one on a phone, two from `sm`, up to
 * four on a row from `lg`) unless `columns` sets them : `{ base , sm , lg , xl }`,
 * 1 to 6 each. A tile that spans two cells says so with its own `className`.
 *
 * @module components/stats/StatBand
 *
 * @param {Object}          props
 * @param {boolean}         [props.bordered=true] - A frame around the band ; off when a bordered card already holds it.
 * @param {React.ReactNode} props.children        - The tiles ; `false` / `null` ones are not counted.
 * @param {string}          [props.className]     - Additional classes on the grid.
 * @param {{ base ?: number , sm ?: number , lg ?: number , xl ?: number }} [props.columns] - The columns, by breakpoint.
 *
 * @returns {?React.ReactElement} Nothing without a tile.
 *
 * @example
 * ```jsx
 * import StatBand from 'oihana-next-ui/components/stats/StatBand' ;
 * import StatTile from 'oihana-next-ui/components/stats/StatTile' ;
 *
 * <StatBand>
 *     <StatTile icon={ MdInsights } title="Visits">12 480</StatTile>
 *     <StatTile icon={ MdDescription } title="Pages">38</StatTile>
 *     { showRate && <StatTile icon={ MdPercent } title="Bounce rate">41 %</StatTile> }
 * </StatBand>
 * ```
 */
const StatBand = ( { bordered = true , children , className , columns } ) =>
{
    const count = Children.toArray( children ).length ;

    if ( count === 0 )
    {
        return null ;
    }

    const grid = columns ?? statBandColumns( count ) ;

    return (
        <div
            className = { cn(
                'grid gap-px overflow-hidden rounded-box bg-base-300' ,
                bordered && 'border border-base-300' ,
                COLUMNS.base[ grid.base ?? 1 ] ,
                COLUMNS.sm[ grid.sm ] ,
                COLUMNS.lg[ grid.lg ] ,
                COLUMNS.xl[ grid.xl ] ,
                className ,
            ) }
        >
            { children }
        </div>
    ) ;
} ;

StatBand.displayName = 'StatBand' ;

export default StatBand ;
