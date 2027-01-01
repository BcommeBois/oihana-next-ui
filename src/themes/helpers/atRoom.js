/**
 * The value of a responsive object for the room a page has.
 *
 * @module themes/helpers/atRoom
 */

import isPlainObject from 'vegas-js-core/src/isPlainObject' ;

/**
 * The steps of a responsive object, the narrowest first.
 * @type {string[]}
 */
export const ROOMS = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' , 'xxl' ] ;

/**
 * Whether a value goes by breakpoint : `{ xs : 1 , md : 2 }`, and not any other object.
 *
 * @param {*} value
 * @returns {boolean}
 */
export const isByRoom = value =>
{
    if ( !isPlainObject( value ) )
    {
        return false ;
    }

    const keys = Object.keys( value ) ;

    return keys.length > 0 && keys.every( key => ROOMS.includes( key ) ) ;
} ;

/**
 * The value of a responsive object in a room : the one of its step, or of the closest below.
 *
 * @param {*} value - `{ xs , sm , md , lg , xl , xxl }`. Anything else is given back.
 * @param {string|null} [room] - What `useRoom` says. `null` gives the object back, for its classes.
 * @returns {*} `undefined` when the object says nothing of a room that small.
 *
 * @example
 * ```js
 * atRoom( { xs : 1 , md : 2 , xl : 3 } , 'lg' ) ; // 2
 * atRoom( { xs : 1 , md : 2 , xl : 3 } , null ) ; // { xs : 1 , md : 2 , xl : 3 }
 * atRoom( 3 , 'lg' ) ;                            // 3
 * ```
 */
const atRoom = ( value , room = null ) => room === null || !isByRoom( value )
    ? value
    : value[ ROOMS.slice( 0 , ROOMS.indexOf( room ) + 1 ).findLast( step => value[ step ] !== undefined && value[ step ] !== null ) ] ;

/**
 * Whether a room is as wide as a step, for a component that has two shapes.
 *
 * @param {string|null} room - What `useRoom` says.
 * @param {string} step - `'sm'`, `'md'`…
 * @returns {boolean|undefined} `undefined` when `room` is `null` : the classes by breakpoint tell.
 */
export const fitsRoom = ( room , step ) => room === null ? undefined : ROOMS.indexOf( room ) >= ROOMS.indexOf( step ) ;

/**
 * The same for each of the props of a layout.
 *
 * @template {Object} T
 * @param {T} props
 * @param {string|null} [room]
 * @returns {T} `props` itself when `room` is `null`.
 */
export const propsAtRoom = ( props , room = null ) => room === null
    ? props
    : Object.fromEntries( Object.entries( props ).map( ( [ name , value ] ) => [ name , atRoom( value , room ) ] ) ) ;

export default atRoom ;
