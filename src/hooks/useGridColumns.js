'use client' ;

import { useEffect , useState } from 'react' ;

/**
 * The names of the lines a computed track list may carry (`[start] 120px`).
 * @type {RegExp}
 */
const LINE_NAMES = /\[[^\]]*\]/g ;

/**
 * How many columns a CSS grid has, as it is drawn now : read from its
 * computed `grid-template-columns`, again whenever its width changes
 * (`ResizeObserver`). For a grid of `repeat( auto-fill , … )`, whose count of
 * columns only the browser knows.
 *
 * Until the grid is mounted and measured — and on the server — the count is
 * `fallback`.
 *
 * @module hooks/useGridColumns
 *
 * @param {number} [fallback=1] - The count before the first measure.
 * @returns {[ ( node : ?HTMLElement ) => void , number ]} The ref to put on the grid, and its count of columns.
 *
 * @example
 * ```jsx
 * const [ gridRef , columns ] = useGridColumns( 2 ) ;
 * const shown = items.slice( 0 , columns * 2 ) ; // two rows
 * <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))]" ref={ gridRef }>…</div>
 * ```
 */
const useGridColumns = ( fallback = 1 ) =>
{
    const [ node    , setNode    ] = useState( null ) ;
    const [ columns , setColumns ] = useState( fallback ) ;

    useEffect( () =>
    {
        if ( !node )
        {
            return ;
        }

        const read = () =>
        {
            const tracks = window.getComputedStyle( node ).gridTemplateColumns?.replace( LINE_NAMES , '' ).trim() ;

            const count = tracks && tracks !== 'none' ? tracks.split( /\s+/ ).length : fallback ;

            setColumns( count > 0 ? count : fallback ) ;
        } ;

        read() ;

        if ( typeof ResizeObserver === 'undefined' )
        {
            return ;
        }

        const observer = new ResizeObserver( read ) ;

        observer.observe( node ) ;

        return () => observer.disconnect() ;
    } , [ node , fallback ] ) ;

    return [ setNode , columns ] ;
} ;

export default useGridColumns ;
