import format from 'vegas-js-core/src/strings/fastformat' ;

import isEmptyFilterValue from './isEmptyFilterValue' ;
import isFilterActive     from './isFilterActive' ;

import formatPeriodText from './formatPeriod' ;
import formatRangeText  from './formatRange' ;

import { CHOICE , CHOICES , MENU , PERIOD , RANGE , REMOTE } from './filterTypes' ;

/**
 * How an option with no name is written : its id.
 * @type {string}
 */
const UNKNOWN = '{0}' ;

/**
 * @typedef {Object} FilterChipEntry
 * @property {string}            id      - What makes it unique in its criterion.
 * @property {React.ReactNode}   label   - What is applied.
 * @property {string}            [color] - A CSS colour : a dot before the label.
 * @property {number}            [count] - A number after the label.
 * @property {React.ElementType} [icon]  - Its own icon, over the criterion's.
 * @property {string}            [iconSrc] - The address of an icon, drawn on `color` in place of the dot.
 * @property {*}                 [next]  - The value of the criterion once the chip is removed. Omitted, the criterion is cleared.
 */

/**
 * The chips of one criterion : one by choice it applies, each with the value
 * left once it is removed.
 *
 * A choice whose option is not there — not loaded yet, or gone — keeps a chip,
 * named by its id : the list is still narrowed by it.
 *
 * Pure : `FilterBar` gives it the texts of the language on screen.
 *
 * @module helpers/filters/getFilterChips
 *
 * @param {Object}   filter - The criterion, as `FilterBar` takes it.
 * @param {Object}   [texts]
 * @param {Function} [texts.formatPeriod] - `( period ) => string`.
 * @param {Function} [texts.formatRange]  - `( range , { format , unit } ) => string`.
 * @param {string}   [texts.unknown='{0}'] - Names an option that has no name ; `{0}` is its id.
 * @returns {FilterChipEntry[]} Empty when the criterion is not applied.
 *
 * @example
 * ```js
 * getFilterChips( { type : 'choices' , value : [ 'a' , 'b' ] , options : [ { id : 'a' , name : 'Red' } ] } ) ;
 * // [ { id : 'a' , label : 'Red' , next : [ 'b' ] } , { id : 'b' , label : 'b' , next : [ 'a' ] } ]
 * ```
 */
const getFilterChips = ( filter , { formatPeriod = formatPeriodText , formatRange = formatRangeText , unknown = UNKNOWN } = {} ) =>
{
    if ( !isFilterActive( filter ) )
    {
        return [] ;
    }

    const { chips , fields = [] , id , label , options = [] , panelProps = {} , type , value } = filter ;

    if ( chips )
    {
        return chips( value ) ?? [] ;
    }

    const whole = { id , label } ;

    const nameOf = ( name , key ) => name ?? format( unknown , key ) ;

    const choice = ( key , next = null ) =>
    {
        const option = [ ...options , ...( panelProps.extraOptions ?? [] ) ].find( item => item.id === key ) ;

        return { color : option?.color , count : option?.count , iconSrc : option?.iconSrc , id : String( key ) , label : nameOf( option?.name , key ) , next } ;
    } ;

    switch ( type )
    {
        case CHOICE :
        case MENU :
        {
            return [ choice( value ) ] ;
        }

        case CHOICES :
        {
            // An empty list is applied when it differs from the default.
            return value.length > 0
                ? value.map( key => choice( key , value.filter( item => item !== key ) ) )
                : [ whole ] ;
        }

        case REMOTE :
        {
            const key    = typeof value === 'object' ? value.id : value ;
            const bucket = panelProps.buckets?.find( item => String( item.value ) === String( key ) ) ;

            return [ { count : bucket?.count , id : String( key ) , label : nameOf( value.label ?? bucket?.label , key ) } ] ;
        }

        case PERIOD :
        {
            const text = formatPeriod( value ) ;

            return [ { id : text , label : text } ] ;
        }

        case RANGE :
        {
            const known   = fields.map( field => field.id ) ;
            const several = fields.length > 1 ;

            // In the order of the fields, then a bound on a field no longer there.
            return [ ...fields , ...Object.keys( value ).filter( key => !known.includes( key ) ).map( key => ( { id : key , label : key } ) ) ]
                .filter( field => !isEmptyFilterValue( value[ field.id ] ) )
                .map( field =>
                {
                    const unit = typeof field.unit === 'string' ? field.unit : undefined ;
                    const text = formatRange( value[ field.id ] , { format : field.formatValue , unit } ) ;

                    const { [ field.id ] : _ , ...next } = value ;

                    return { id : `${ field.id }:${ text }` , label : several && typeof field.label === 'string' ? `${ field.label } ${ text }` : text , next } ;
                } ) ;
        }

        default :
        {
            return [ whole ] ;
        }
    }
} ;

export default getFilterChips ;
