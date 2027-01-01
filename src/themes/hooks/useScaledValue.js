'use client' ;

/**
 * A value by breakpoint that counts the size of the texts.
 *
 * At 100 % it is the object itself, for its classes : the page is the same, and right from the
 * first drawing. With larger texts it is one value, the one of the room that is left.
 *
 * `Layout`, `ItemsLayout`, `Masonry` and the sortable grids do it by themselves. `Grid`, `GridItem`,
 * `Flex` and `StatBand`, which a server may draw, do not : this is for them.
 *
 * @module themes/hooks/useScaledValue
 *
 * @param {*} value - `{ xs , sm , md , lg , xl , xxl }`. Anything else is given back.
 * @returns {*}
 *
 * @example
 * ```jsx
 * // Three columns on a screen of 1280 px, two at 150 %, one at 200 %.
 * <Grid cols={ useScaledValue( { xs : 1 , md : 2 , xl : 3 } ) } gap={ 4 }>{ cards }</Grid>
 * ```
 */

import atRoom from '../helpers/atRoom' ;

import useRoom from './useRoom' ;

const useScaledValue = value => atRoom( value , useRoom() ) ;

export default useScaledValue ;
