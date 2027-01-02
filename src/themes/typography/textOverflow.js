/**
 * Text overflow utilities for Tailwind CSS.
 *
 * @module themes/typography/textOverflow
 * @see https://tailwindcss.com/docs/text-overflow
 */

import getResponsiveDefinition , { create } from '../helpers/getResponsiveDefinition' ;

/**
 * @typedef {'truncate' | 'text-ellipsis' | 'text-clip'} TextOverflowValue
 */

export const TRUNCATE = 'truncate' ;
export const ELLIPSIS = 'text-ellipsis' ;
export const CLIP     = 'text-clip' ;

/**
 * A name to be read : on one line, and on two when the reader chooses larger
 * texts, from 150 %, or more space in them.
 *
 * For a box whose height is free. In a button, add `text-start`. Not with `first-letter:`, which
 * a clamped box may ignore.
 *
 * @type {string}
 */
export const TRUNCATE_NAME = 'truncate text-longer:line-clamp-2 text-longer:whitespace-normal text-longer:wrap-break-word' ;

/**
 * Valid text overflow values.
 * @type {TextOverflowValue[]}
 */
export const overflows = [ TRUNCATE , ELLIPSIS , CLIP ] ;

/**
 * Generates responsive text overflow class definitions.
 *
 * @param {TextOverflowValue | import('../sizing/sizes').ResponsiveSize} value
 * @param {Object} [options]
 * @param {boolean} [options.important=false] - Add important modifier.
 *
 * @returns {Object} Class definition object.
 *
 * @example
 * ```js
 * getTextOverflow( 'truncate' ) ;
 * // → { 'truncate': true }
 *
 * getTextOverflow( 'text-ellipsis' ) ;
 * // → { 'text-ellipsis': true }
 * ```
 */
const getTextOverflow = getResponsiveDefinition
(
    create() ,
    value => overflows.includes( value )
) ;

export default getTextOverflow ;