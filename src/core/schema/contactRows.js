import textOf from './textOf' ;

import { CONTACT_TYPES } from './contactTypes' ;

/**
 * The fields of a schema.org `ContactPoint`, in reading order : its kind, the
 * label key and the English label when none is given.
 */
const FIELDS = Object.freeze(
[
    { field : 'telephone' , type : CONTACT_TYPES.PHONE  , label : 'telephone' , fallback : 'Phone'  } ,
    { field : 'mobile'    , type : CONTACT_TYPES.MOBILE , label : 'mobile'    , fallback : 'Mobile' } ,
    { field : 'faxNumber' , type : CONTACT_TYPES.FAX    , label : 'fax'       , fallback : 'Fax'    } ,
    { field : 'email'     , type : CONTACT_TYPES.EMAIL  , label : 'email'     , fallback : 'E-mail' } ,
] ) ;

const DIGIT = /\d/ ;

/**
 * Whether a value is worth a row : an e-mail with an `@`, a number with at
 * least one digit — a placeholder such as « - » or « néant » is left out.
 *
 * @param {string} type
 * @param {string} value - Trimmed.
 * @returns {boolean}
 */
const isMeaningful = ( type , value ) => ( type === CONTACT_TYPES.EMAIL ? value.includes( '@' ) : DIGIT.test( value ) ) ;

/**
 * The rows of a contact list for a schema.org thing : the phone, mobile, fax
 * and e-mail of its `address` first — a `PostalAddress` is a `ContactPoint` —
 * then those of each of its `contactPoint` (one point or an array ;
 * `contactPoints` read as well).
 *
 * A value without a digit (or, for an e-mail, without an `@`) is left out.
 *
 * @module core/schema/contactRows
 *
 * @param {?Object} thing
 * @param {Object}  [labels] - `{ telephone? , mobile? , fax? , email? }` ; English words for the ones left out.
 *
 * @returns {Array<{ type : string , label : string , value : string }>} `type` is one of {@link module:core/schema/contactTypes}.
 *
 * @example
 * ```js
 * import contactRows from 'oihana-next-ui/core/schema/contactRows' ;
 *
 * contactRows(
 * {
 *     address      : { telephone : '01 23 45 67 89' } ,
 *     contactPoint : [ { email : 'hello@example.com' , faxNumber : '-' } ] ,
 * } ) ;
 * // [
 * //   { type : 'phone' , label : 'Phone'  , value : '01 23 45 67 89' } ,
 * //   { type : 'email' , label : 'E-mail' , value : 'hello@example.com' } ,
 * // ]
 * ```
 */
const contactRows = ( thing , labels = {} ) =>
{
    if ( thing === null || typeof thing !== 'object' )
    {
        return [] ;
    }

    const raw    = thing.contactPoint ?? thing.contactPoints ;
    const points = [ thing.address , ...( Array.isArray( raw ) ? raw : [ raw ] ) ] ;
    const rows   = [] ;

    for ( const point of points )
    {
        if ( point === null || typeof point !== 'object' )
        {
            continue ;
        }

        for ( const { field , type , label , fallback } of FIELDS )
        {
            const value = textOf( point[ field ] ) ;

            if ( value !== '' && isMeaningful( type , value ) )
            {
                rows.push( { type , label : labels?.[ label ] ?? fallback , value } ) ;
            }
        }
    }

    return rows ;
} ;

export default contactRows ;
