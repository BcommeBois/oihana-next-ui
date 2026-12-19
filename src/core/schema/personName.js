import textOf from './textOf' ;

/**
 * The name to show for a schema.org `Person` : its `name`, else its given and
 * family names joined by a space, else `''`.
 *
 * Empty parts and surrounding spaces are left out, so a person with a family
 * name alone reads « Martin », never « ␣Martin ».
 *
 * @module core/schema/personName
 *
 * @param {?Object} person - `{ name? , givenName? , familyName? }`.
 * @param {Object}  [options]
 * @param {boolean} [options.useName=true] - `false` to ignore `name` and build the name from its parts — for an account whose `name` is a login rather than a name.
 *
 * @returns {string}
 *
 * @example
 * ```js
 * import personName from 'oihana-next-ui/core/schema/personName' ;
 *
 * personName( { givenName : 'Ada' , familyName : 'Lovelace' } ) ;        // 'Ada Lovelace'
 * personName( { name : 'A. Lovelace' , givenName : 'Ada' } ) ;           // 'A. Lovelace'
 * personName( { name : 'ada42' , givenName : 'Ada' } , { useName : false } ) ; // 'Ada'
 * personName( null ) ;                                                   // ''
 * ```
 */
const personName = ( person , { useName = true } = {} ) =>
{
    const name = useName ? textOf( person?.name ) : '' ;

    if ( name !== '' )
    {
        return name ;
    }

    return [ textOf( person?.givenName ) , textOf( person?.familyName ) ].filter( part => part !== '' ).join( ' ' ) ;
} ;

export default personName ;
