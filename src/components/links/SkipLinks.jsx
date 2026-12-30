'use client' ;

import isModifiedClick   from '../../helpers/events/isModifiedClick' ;
import focusWithoutTrace from '../../helpers/scroll/focusWithoutTrace' ;
import getScroller       from '../../helpers/scroll/getScroller' ;

import { placeSection } from '../../helpers/scroll/sectionPlaces' ;

import { SCROLL_CONTAINER_CLASS } from '../../hooks/useResetScroll' ;

import cn from '../../themes/helpers/cn' ;

/** Over everything of the page, and out of the way of the mouse until the keyboard comes in. */
const PLACE = 'fixed start-2 top-2 z-60 flex gap-2 not-focus-within:pointer-events-none not-focus-within:opacity-0 print:hidden' ;

const LINK = 'btn btn-sm border-base-content/50 bg-base-100 text-base-content shadow-lg' ;

/**
 * @typedef {Object} SkipLink
 * @property {string} id - The `id` of the part it goes to.
 * @property {string} label - Its text.
 * @property {string} [className] - Additional classes : `max-lg:hidden` for a part that is not beside the page on a phone.
 * @property {( part : HTMLElement ) => ?HTMLElement} [find] - What takes the focus in that part. The part itself by default.
 */

/**
 * The first stops of the Tab key : links that jump over what every page repeats, to its
 * content or to its menu. Nothing shows until the keyboard reaches them.
 *
 * Put it first in the page. {@link module:display/ui/Dashboard} already has it.
 *
 * The address does not change. Before the page is ready, they are plain links.
 *
 * @module components/links/SkipLinks
 *
 * @param {Object} props
 * @param {string} [props.className] - Additional classes. `absolute` keeps it in a positioned frame.
 * @param {SkipLink[]} props.items - The links, in order.
 * @param {string} [props.scrollClassName='drawer-content'] - Class of what scrolls ; the page when there is none.
 *
 * @returns {?React.ReactElement}
 *
 * @example
 * ```jsx
 * <SkipLinks items={ [ { id : 'content' , label : 'Skip to content' } ] } />
 * <Header />
 * <main id="content">…</main>
 * ```
 */
const SkipLinks = ( { className , items = [] , scrollClassName = SCROLL_CONTAINER_CLASS , ...rest } ) =>
{
    if ( items.length === 0 )
    {
        return null ;
    }

    const go = ( event , { find , id } ) =>
    {
        const part = document.getElementById( id ) ;

        if ( !part || isModifiedClick( event ) )
        {
            return ;
        }

        event.preventDefault() ;

        const inside = find?.( part ) ;

        if ( inside )
        {
            inside.focus() ;
            return ;
        }

        focusWithoutTrace( part ) ;

        const frame = getScroller( null , scrollClassName ) ;
        const place = frame.contains( part ) ? placeSection( id , frame ) : null ;

        if ( place )
        {
            frame.scrollTo( { behavior : 'instant' , top : place.top } ) ;
        }
    } ;

    return (
        <div { ...rest } className={ cn( PLACE , className ) }>
            { items.map( item => (
                <a className={ cn( LINK , item.className ) } href={ `#${ item.id }` } key={ item.id } onClick={ event => go( event , item ) }>
                    { item.label }
                </a>
            ) ) }
        </div>
    ) ;
} ;

SkipLinks.displayName = 'SkipLinks' ;

export default SkipLinks ;
