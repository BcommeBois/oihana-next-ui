import isLocaleMap from './isLocaleMap' ;

/**
 * Whether a value that may be translated has any text to show : a string that
 * is not blank, or a table with at least one language that is not blank.
 *
 * For a block that should only be drawn when there is something in it,
 * whatever the language.
 *
 * @module core/i18n/hasLocaleText
 *
 * @param {*} value - A string, or a table `{ fr : '…' , en : '…' }`.
 *
 * @returns {boolean}
 *
 * @example
 * ```js
 * import hasLocaleText from 'oihana-next-ui/core/i18n/hasLocaleText' ;
 *
 * hasLocaleText( 'Bois' ) ;                     // true
 * hasLocaleText( { fr : '' , en : 'Wood' } ) ;  // true
 * hasLocaleText( { fr : ' ' , en : null } ) ;   // false
 * hasLocaleText( thing?.description ) ;
 * ```
 */
const hasLocaleText = value =>
{
    if ( typeof value === 'string' )
    {
        return value.trim() !== '' ;
    }

    if ( isLocaleMap( value ) )
    {
        return Object.values( value ).some( text => typeof text === 'string' && text.trim() !== '' ) ;
    }

    return false ;
} ;

export default hasLocaleText ;
