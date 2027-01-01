'use client' ;

/**
 * IconGrid — the icons of {@link module:components/pickers/IconPickerModal}, one
 * stop of the Tab key : the arrows go from one to the next. They are drawn as one
 * goes down, never thousands at once.
 *
 * @module components/pickers/IconGrid
 */

import { useCallback , useEffect , useRef , useState } from 'react' ;

import useGridColumns    from '../../hooks/useGridColumns' ;
import useInfiniteScroll from '../../hooks/useInfiniteScroll' ;
import useMergeRefs      from '../../hooks/useMergeRefs' ;

import cn from '../../themes/helpers/cn' ;

/** How many icons are drawn at a time. */
export const ICONS_PER_PAGE = 240 ;

/** Where a key goes from `index`, or `null`. */
const reach = ( index , key , columns , drawn , rtl ) =>
{
    const side = rtl ? -1 : 1 ;

    switch ( key )
    {
        case 'ArrowDown'  : return index + columns ;
        case 'ArrowLeft'  : return index - side ;
        case 'ArrowRight' : return index + side ;
        case 'ArrowUp'    : return index - columns ;
        case 'End'        : return drawn - 1 ; // The last one drawn : the next ones follow.
        case 'Home'       : return 0 ;
        default           : return null ;
    }
} ;

/**
 * @param {Object}   props
 * @param {Array<{ Icon : React.ElementType , key : string , label : string }>} props.items
 * @param {string}   props.label     - The name of the list, for a screen reader.
 * @param {Function} props.onChoose  - `( key )`, for Enter and for a double click.
 * @param {Function} props.onLeave   - Up from the first row.
 * @param {Function} props.onSelect  - `( key )`
 * @param {React.Ref<HTMLElement>} [props.ref]
 * @param {?string}  props.value     - The key of the icon selected.
 */
const IconGrid = ( { items , label , onChoose , onLeave , onSelect , ref , value } ) =>
{
    const [ count   , setCount   ] = useState( ICONS_PER_PAGE ) ;
    const [ current , setCurrent ] = useState( null ) ;

    const [ measureRef , columns ] = useGridColumns( 1 ) ;

    const gridRef   = useRef( null ) ;
    const mergedRef = useMergeRefs( gridRef , measureRef , ref ) ;

    // The icon to focus once it is drawn.
    const wanted = useRef( null ) ;

    const hasMore = count < items.length ;

    // It changes with each page : the sentinel is looked at again, and a tall screen gets the next one.
    // biome-ignore lint/correctness/useExhaustiveDependencies: `count` is what makes a new one.
    const onLoadMore = useCallback( () => setCount( value => value + ICONS_PER_PAGE ) , [ count ] ) ;

    const { ref : sentinelRef } = useInfiniteScroll( { hasMore , onLoadMore } ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: the icon asked for is there once more are drawn.
    useEffect( () =>
    {
        if ( wanted.current !== null )
        {
            gridRef.current?.children[ wanted.current ]?.focus() ;
            wanted.current = null ;
        }
    } , [ count ] ) ;

    const shown = items.slice( 0 , count ) ;

    // One of them only is reached by Tab : where the keyboard was, else the icon selected, else the first.
    const indexOf = key => shown.findIndex( item => item.key === key ) ;
    const left    = indexOf( current ) ;
    const stop    = left < 0 ? Math.max( indexOf( value ) , 0 ) : left ;

    const onKeyDown = event =>
    {
        const index = [ ...event.currentTarget.children ].indexOf( event.target ) ;

        if ( index < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey )
        {
            return ;
        }

        if ( event.key === 'Enter' )
        {
            event.preventDefault() ;

            if ( !event.repeat )
            {
                onChoose( shown[ index ].key ) ;
            }

            return ;
        }

        const target = reach( index , event.key , columns , shown.length , getComputedStyle( event.currentTarget ).direction === 'rtl' ) ;

        if ( target === null )
        {
            return ;
        }

        event.preventDefault() ;

        if ( event.key === 'ArrowUp' && target < 0 )
        {
            onLeave() ;
            return ;
        }

        // Down from the last full row goes to the last icon, not nowhere.
        const last = items.length - 1 ;
        const next = Math.min( Math.max( target , 0 ) , last ) ;

        if ( next < shown.length )
        {
            event.currentTarget.children[ next ].focus() ;
            return ;
        }

        wanted.current = next ;
        setCount( next + 1 + ICONS_PER_PAGE ) ;
    } ;

    return (
        <div className="relative">
            <div
                aria-label = { label }
                className  = "grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-1 p-0.5"
                onKeyDown  = { onKeyDown }
                ref        = { mergedRef }
                role       = "listbox"
                tabIndex   = { -1 }
            >
                { shown.map( ( { Icon , key , label : name } , index ) => (
                    <button
                        aria-label    = { name }
                        aria-selected = { key === value }
                        className     = { cn
                        (
                            'flex aspect-square cursor-pointer items-center justify-center rounded-field' ,
                            'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current' ,
                            key === value ? 'bg-primary text-primary-content' : 'hover:bg-base-content/10' ,
                        ) }
                        key           = { key }
                        onClick       = { () => onSelect( key ) }
                        onDoubleClick = { () => onChoose( key ) }
                        onFocus       = { () => setCurrent( key ) }
                        role          = "option"
                        tabIndex      = { index === stop ? 0 : -1 }
                        title         = { name }
                        type          = "button"
                    >
                        <Icon aria-hidden size="1.5rem" />
                    </button>
                ) ) }
            </div>
            { /* High, so that the next icons are drawn before the last ones are reached. */ }
            { hasMore && <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[600px] max-h-full" ref={ sentinelRef } /> }
        </div>
    ) ;
} ;

IconGrid.displayName = 'IconGrid' ;

export default IconGrid ;
