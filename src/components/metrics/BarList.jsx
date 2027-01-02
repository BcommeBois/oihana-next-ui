'use client' ;

import { useEffect , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import usePrefersReducedMotion from '../../themes/hooks/usePrefersReducedMotion' ;

import { BAR_LIST_BAR_DURATION , getBarListClasses } from '../../themes/components/barList' ;

import BarListRow from './BarListRow' ;
import EmptyState from '../EmptyState' ;
import Skeleton   from '../Skeleton' ;

/**
 * Sort orders accepted by {@link module:components/metrics/BarList}.
 * @type {string[]}
 */
export const sortOrders = [ 'ascending' , 'descending' , 'none' ] ;

/**
 * How many placeholders a loading list holds when nothing says otherwise.
 *
 * Five is a panel's worth, not a ranking's : a list that knows it will hold ten
 * says so through `skeletonRows`.
 *
 * @type {number}
 */
export const DEFAULT_SKELETON_ROWS = 5 ;

// A non-zero value always keeps a sliver of bar : without it, the smallest entry of a
// long-tailed distribution renders as nothing at all and reads as missing data.
const MIN_WIDTH = 2 ;

/**
 * The minus sign of a signed value : the typographic one, as wide as the plus.
 *
 * @type {string}
 */
const MINUS = '\u2212' ;

/**
 * A signed value written with its sign, plus included : `+12`, `−4`, `0`.
 *
 * @param {number} value
 * @returns {string}
 */
const formatSigned = value =>
{
    if ( !Number.isFinite( value ) || value === 0 )
    {
        return String( value ) ;
    }

    return value > 0 ? `+${ value }` : `${ MINUS }${ Math.abs( value ) }` ;
} ;

// The three moments of an entrance. `ZERO` is the frame the bars are pinned at nothing —
// a width has to be painted before it can be transitioned from. `GROW` is the run itself,
// and the only moment the per-row delay exists. `DONE` is the resting state, and it is
// also where a list that never reveals anything sits from the start.
const ZERO = 'zero' ;
const GROW = 'grow' ;
const DONE = 'done' ;

/**
 * A ranked list of values, each drawn as a bar as wide as its share — top pages, top
 * referrers, top error codes. The everyday shape of an analytics panel.
 *
 * **Bar widths are relative to the largest value**, not to the total, so the leader always
 * fills the row and the shape of the distribution is what one reads. Pass `max` to impose
 * the scale instead : two lists sharing a `max` become comparable, which they never are
 * when each normalises on its own leader.
 *
 * **The list is sorted for you.** `sortOrder` defaults to `'descending'`, because a bar
 * list is a ranking ; pass `'none'` to keep the order the data came in.
 *
 * **Rows can be links or buttons, never both.** See {@link module:components/metrics/BarListRow}.
 *
 * ### `reveal` — the bars grow in, one after the other
 *
 * Off by default. Turned on, every bar starts at nothing and grows to its width, each row
 * leaving `revealStagger` milliseconds after the one above it. It is the transition
 * `animated` already uses, started from zero — the two describe the same movement at two
 * different moments, and cost the same nothing.
 *
 * **When it runs** : on mount, whenever `loading` falls back to `false` — the shape of an
 * API call, and the reason no prop has to be wired for one — and whenever `revealKey`
 * changes, which is the manual replay. A change of `data` alone does **not** replay it :
 * a parent writing `data={ items.map( … ) }` builds a new array on every render, and a
 * list that restarted on identity would never stop. Rows are keyed on `key ?? name`, so
 * re-sorting an unchanged list does not replay it either.
 *
 * `revealFade` adds a fade of the whole row — label and value included — to the bar growing
 * under them. Off by default : the bar is the data, and a value column that fades on every
 * arrival draws the eye to the numbers rather than to the shape they make.
 *
 * Ignored under `prefers-reduced-motion`, like every other animation in the library.
 *
 * @module components/metrics/BarList
 *
 * @param {Object} props
 * @param {boolean} [props.animated=false] - Ease the bars to their new widths on value changes.
 * @param {string} [props.barClassName] - Additional classes on every bar.
 * @param {string} [props.className] - Additional classes on the list.
 * @param {string} [props.color='primary'] - Default bar colour. Overridden per item by `item.color`.
 * @param {Array<{ color : string , external : boolean , href : string , icon : React.ReactNode , key : string , name : string , value : number }>} [props.data] - The rows.
 * @param {string} [props.emptyLabel] - Title of the default empty state. Defaults to the i18n `empty` key read at `path`, then `'No data'`.
 * @param {Object} [props.emptyProps] - Spread onto the default `EmptyState`. Ignored when `emptyState` replaces it.
 * @param {React.ReactNode} [props.emptyState] - Replaces the default empty state entirely.
 * @param {boolean} [props.loading=false] - Show skeleton rows instead of the data.
 * @param {number} [props.max] - Value the bars are scaled against. Defaults to the largest value.
 * @param {Function} [props.onSelect] - Row click handler : `( item ) => void`.
 * @param {string} [props.path='components.chart'] - i18n path the title of the empty state is read from.
 * @param {React.Ref} [props.ref] - Forwarded to the list.
 * @param {boolean} [props.reveal=false] - Grow the bars in, one row after the other. See above.
 * @param {boolean} [props.revealFade=false] - Fade each row in as its bar grows, rather than growing the bar alone.
 * @param {*} [props.revealKey] - Change this value to replay the entrance.
 * @param {number} [props.revealStagger=60] - Milliseconds between two rows.
 * @param {string} [props.rowClassName] - Additional classes on every row.
 * @param {boolean} [props.showPercentage=false] - Append each value's share of the total, in a muted span.
 * @param {boolean} [props.signed=false] - Values that go up or down (a change, a delta) : the bars, the sort and the scale follow the magnitude, the value keeps its sign — `+12`, `−4` by default ; a `valueFormatter` gets the signed value and writes the sign itself.
 * @param {import('../../themes/components/barList').BarListSize|Object} [props.size='md'] - Row height, scalar or per breakpoint.
 * @param {number} [props.skeletonRows] - How many placeholders `loading` holds. Without it, as many as the `data` has rows, and five when there is none.
 * @param {'ascending'|'descending'|'none'} [props.sortOrder='descending'] - How to order the rows.
 * @param {string} [props.valueClassName] - Additional classes on every value cell.
 * @param {Function} [props.valueFormatter] - Formats the displayed value : `( value ) => string`. `String( value )` by default, the sign written when `signed`.
 *
 * @example Top pages
 * ```jsx
 * <BarList
 *     data={[
 *         { name : '/home'          , value : 843 } ,
 *         { name : '/documentation' , value : 384 } ,
 *         { name : '/blocks'        , value : 108 } ,
 *     ]}
 *     valueFormatter={ value => `${ value } visiteurs` }
 * />
 * ```
 *
 * @example Clickable, with icons and per-row colours
 * ```jsx
 * <BarList
 *     data     = { errors }
 *     color    = "error"
 *     onSelect = { item => router.push( `/logs?code=${ item.name }` ) }
 *     size     = "lg"
 * />
 * ```
 *
 * @example Two lists on the same scale
 * ```jsx
 * <BarList data={ thisWeek } max={ 1000 } />
 * <BarList data={ lastWeek } max={ 1000 } />
 * ```
 *
 * @example Bars growing in, replayed on demand
 * ```jsx
 * const [ replay , setReplay ] = useState( 0 ) ;
 *
 * <BarList data={ pages } loading={ isFetching } reveal revealKey={ replay } />
 * <Button onClick={ () => setReplay( count => count + 1 ) }>Replay</Button>
 * ```
 */
const BarList =
({
    animated = false ,
    barClassName ,
    className ,
    color = 'primary' ,
    data = [] ,
    emptyLabel ,
    emptyProps ,
    emptyState ,
    loading = false ,
    max ,
    onSelect ,
    path = 'components.chart' ,
    ref ,
    reveal = false ,
    revealFade = false ,
    revealKey ,
    revealStagger = 60 ,
    rowClassName ,
    showPercentage = false ,
    signed = false ,
    size ,
    skeletonRows ,
    sortOrder = 'descending' ,
    valueClassName ,
    valueFormatter ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    // The prop asks, the system decides : `prefers-reduced-motion` wins here as it does in
    // every chart of the library.
    const reduceMotion = usePrefersReducedMotion() ;
    const revealing    = reveal && !reduceMotion ;

    // What identifies one entrance. A load that just finished and a new `revealKey` are the
    // two ways to ask for another ; `revealing` and `revealFade` are in there so that
    // changing what the entrance looks like plays it, rather than waiting for the next
    // occasion to show what was asked for.
    const pass = `${ revealKey ?? '' }|${ loading }|${ revealing }|${ revealFade }` ;

    const [ current , setCurrent ] = useState( pass ) ;
    const [ phase   , setPhase   ] = useState( revealing ? ZERO : DONE ) ;

    if ( current !== pass )
    {
        // Setting state while rendering is React's own way of deriving state from props,
        // and the only one that pins the bars back to zero **in the same commit** : an
        // effect would let the browser paint them at full width first, and the entrance
        // would start from the end.
        setCurrent( pass ) ;
        setPhase( revealing ? ZERO : DONE ) ;
    }

    useEffect( () =>
    {
        if ( phase !== ZERO || loading ) return ;

        // One frame at zero, painted, before the real widths are handed over — a transition
        // needs a value to leave.
        const frame = requestAnimationFrame( () => setPhase( GROW ) ) ;

        return () => cancelAnimationFrame( frame ) ;
    }
    , [ loading , phase ] ) ;

    useEffect( () =>
    {
        if ( phase !== GROW ) return ;

        // The delay belongs to the entrance and to nothing else : left in place, it would
        // stagger every later value change too, which is nonsense for a refresh.
        const last  = Math.max( data.length - 1 , 0 ) * revealStagger ;
        const timer = setTimeout( () => setPhase( DONE ) , last + BAR_LIST_BAR_DURATION ) ;

        return () => clearTimeout( timer ) ;
    }
    , [ data.length , phase , revealStagger ] ) ;

    if ( loading )
    {
        /*
            The placeholders keep the row count the data will have, so the panel does not
            jump when it lands.

            A count given outright wins over the data : a list waiting for its first
            answer has no data to be measured by, and knows perfectly well how many rows
            it will hold. Without that, a caller had to hand over as many empty entries as
            it wanted placeholders — fake data, built to be counted and nothing else.

            Zero is honoured, for a caller that knows the answer will be empty.
        */
        const length = Number.isFinite( skeletonRows ) && skeletonRows >= 0
            ? Math.floor( skeletonRows )
            : ( data.length || DEFAULT_SKELETON_ROWS ) ;

        const placeholders = Array.from(
            { length } ,
            ( _ , index ) => `skeleton-${ index }` ,
        ) ;

        return (
            <ul aria-busy="true" className={ getBarListClasses({ className }) } ref={ ref } { ...rest }>
                { placeholders.map( id => (
                    <li className="col-span-2" key={ id }>
                        <Skeleton className="h-8 w-full" />
                    </li>
                ) ) }
            </ul>
        ) ;
    }

    if ( data.length === 0 )
    {
        return emptyState ?? <EmptyState size="sm" title={ emptyLabel ?? labels.empty ?? 'No data' } { ...emptyProps } /> ;
    }

    // Signed, a bar carries the size of the move, up or down : the sort and the
    // scale read the magnitude, the value column keeps the sign.
    const sizeOf = item => ( signed ? Math.abs( item.value ) : item.value ) ;

    const format = valueFormatter ?? ( signed ? formatSigned : value => String( value ) ) ;

    const rows = sortOrder === 'none'
        ? data
        : [ ...data ].sort( ( a , b ) => sortOrder === 'ascending' ? sizeOf( a ) - sizeOf( b ) : sizeOf( b ) - sizeOf( a ) ) ;

    const scale = max ?? Math.max( ...rows.map( sizeOf ) , 0 ) ;

    const total = showPercentage
        ? rows.reduce( ( sum , item ) => sum + Math.max( sizeOf( item ) , 0 ) , 0 )
        : 0 ;

    return (
        <ol className={ getBarListClasses({ className }) } ref={ ref } { ...rest }>

            { rows.map( ( item , index ) =>
            {
                const magnitude = sizeOf( item ) ;

                const width = scale > 0 && magnitude > 0
                    ? Math.max( ( magnitude / scale ) * 100 , MIN_WIDTH )
                    : 0 ;

                const share = total > 0 ? ( Math.max( magnitude , 0 ) / total ) * 100 : 0 ;

                return (
                    <BarListRow
                        animated     = { animated }
                        barClassName = { barClassName }
                        className    = { rowClassName }
                        color        = { item.color ?? color }
                        external     = { item.external }
                        fade         = { revealFade }
                        href         = { item.href }
                        icon         = { item.icon }
                        key          = { item.key ?? item.name ?? `row-${ index }` }
                        name         = { item.name }
                        onSelect     = { onSelect ? () => onSelect( item ) : undefined }
                        reveal       = { phase === GROW }
                        revealDelay  = { phase === GROW ? index * revealStagger : undefined }
                        size         = { size }
                        still        = { phase === ZERO }
                        value        = {
                            <>
                                { format( item.value ) }
                                { showPercentage ? (
                                    <span className="ml-2 whitespace-nowrap text-muted text-large:ml-0">{ `${ share.toFixed( 1 ) } %` }</span>
                                ) : null }
                            </>
                        }
                        valueClassName = { valueClassName }
                        width          = { phase === ZERO ? 0 : width }
                    />
                ) ;
            } ) }

        </ol>
    ) ;
} ;

BarList.displayName = 'BarList' ;

export default BarList ;
