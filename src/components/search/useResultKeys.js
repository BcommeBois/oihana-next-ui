'use client' ;

import { useId , useState } from 'react' ;

const STEPS = { ArrowDown : 1 , ArrowUp : -1 } ;

/**
 * The keyboard of a list of results, from the field above it : the arrows walk
 * the list — from its end back to its start —, `Enter` opens the result chosen.
 * The focus never leaves the field.
 *
 * The first result is chosen from the start, and again each time `resetKey`
 * changes.
 *
 * @module components/search/useResultKeys
 *
 * @param {Object}   options
 * @param {number}   options.count      - How many results there are.
 * @param {Function} [options.onEscape] - Called with the event of the `Escape` key.
 * @param {string}   [options.resetKey] - What the results answer : the search.
 *
 * @returns {{
 *   activeIndex : number ,
 *   fieldProps  : Object ,
 *   listId      : string ,
 *   onKeyDown   : ( event : KeyboardEvent ) => void ,
 *   setActive   : ( index : number ) => void ,
 * }} `fieldProps` go on the field, `listId` on {@link module:components/search/SearchResults}.
 *
 * @example
 * ```jsx
 * const { activeIndex , fieldProps , listId , onKeyDown , setActive } = useResultKeys( { count : results.length , resetKey : query } ) ;
 *
 * return (
 *     <>
 *         <InputSearch { ...fieldProps } onChange={ setQuery } onKeyDown={ onKeyDown } value={ query } />
 *         <SearchResults activeIndex={ activeIndex } id={ listId } items={ results } label="Results" onActive={ setActive } />
 *     </>
 * ) ;
 * ```
 */
const useResultKeys = ( { count , onEscape , resetKey } ) =>
{
    const listId = useId() ;

    const [ chosen , setChosen ] = useState( { index : 0 , resetKey } ) ;

    const index       = chosen.resetKey === resetKey ? chosen.index : 0 ;
    const activeIndex = count > 0 ? Math.min( index , count - 1 ) : -1 ;

    const setActive = next => setChosen( { index : next , resetKey } ) ;

    const onKeyDown = event =>
    {
        // A key that writes with an input method — Enter keeps the word.
        if ( event.nativeEvent?.isComposing )
        {
            return ;
        }

        if ( event.key === 'Escape' )
        {
            onEscape?.( event ) ;
            return ;
        }

        if ( activeIndex < 0 )
        {
            return ;
        }

        if ( event.key === 'Enter' )
        {
            event.preventDefault() ;
            document.getElementById( resultId( listId , activeIndex ) )?.click() ;
            return ;
        }

        const step = STEPS[ event.key ] ;

        if ( step )
        {
            event.preventDefault() ;
            setActive( ( activeIndex + step + count ) % count ) ;
        }
    } ;

    return {
        activeIndex ,
        fieldProps :
        {
            'aria-activedescendant' : activeIndex >= 0 ? resultId( listId , activeIndex ) : undefined ,
            'aria-autocomplete'     : 'list' ,
            'aria-controls'         : count > 0 ? listId : undefined ,
            'aria-expanded'         : count > 0 ,
            role                    : 'combobox' ,
        } ,
        listId ,
        onKeyDown ,
        setActive ,
    } ;
} ;

/**
 * The id of a result, shared by the field and the list.
 *
 * @param {string} listId
 * @param {number} index
 * @returns {string}
 */
export const resultId = ( listId , index ) => `${ listId }-result-${ index }` ;

export default useResultKeys ;
