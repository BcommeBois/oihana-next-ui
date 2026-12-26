import { digitsOf } from './formatDistance' ;
import formatNumber from './formatNumber' ;

const HECTARE          = 10_000 ;
const SQUARE_KILOMETRE = 1_000_000 ;

/**
 * An area, in square metres, hectares or square kilometres.
 *
 * `Intl` has no square metre : it writes the metre, and the exponent is added.
 *
 * @module helpers/numbers/formatArea
 *
 * @param {number} squareMetres
 * @param {?string} locale - A BCP 47 tag (`fr-FR`) or a language code (`fr`).
 * @returns {string} Empty when there is nothing to format.
 *
 * @example
 * ```js
 * formatArea( 5200 , 'fr' ) ;     // '5 200 m²'
 * formatArea( 32000 , 'fr' ) ;    // '3,2 ha'
 * formatArea( 45100000 , 'fr' ) ; // '45,1 km²'
 * ```
 */
const formatArea = ( squareMetres , locale ) =>
{
    const write = ( value , unit , maximumFractionDigits ) => formatNumber( value , locale , { maximumFractionDigits , style : 'unit' , unit } ) ;

    if ( !Number.isFinite( squareMetres ) )
    {
        return '' ;
    }

    if ( Math.round( squareMetres ) < HECTARE )
    {
        return `${ write( squareMetres , 'meter' , 0 ) }²` ;
    }

    if ( squareMetres < SQUARE_KILOMETRE )
    {
        return write( squareMetres / HECTARE , 'hectare' , digitsOf( squareMetres / HECTARE ) ) ;
    }

    const kilometres = squareMetres / SQUARE_KILOMETRE ;

    return `${ write( kilometres , 'kilometer' , digitsOf( kilometres ) ) }²` ;
} ;

export default formatArea ;
