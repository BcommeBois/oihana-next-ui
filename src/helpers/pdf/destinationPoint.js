/**
 * The point of a page a link inside a document leads to, in the coordinates of the PDF, or `null`
 * when it leads to the page only.
 *
 * @module helpers/pdf/destinationPoint
 *
 * @param {*} dest - An explicit destination, as pdf.js gives it : `[ page , { name } , … ]`.
 * @returns {?{ left : number , top : number }}
 *
 * @example
 * ```js
 * destinationPoint( [ ref , { name : 'XYZ' } , 0 , 451 , null ] ) ; // { left : 0 , top : 451 }
 * destinationPoint( [ ref , { name : 'Fit' } ] ) ;                  // null
 * ```
 */
const destinationPoint = dest =>
{
    const [ , kind , ...values ] = Array.isArray( dest ) ? dest : [] ;

    let left = 0 ;
    let top  = null ;

    switch ( kind?.name )
    {
        case 'XYZ' :
            [ left , top ] = values ;
            break ;

        case 'FitH' :
        case 'FitBH' :
            [ top ] = values ;
            break ;

        case 'FitR' :
            [ left , , , top ] = values ;
            break ;
    }

    return typeof top === 'number' ? { left : typeof left === 'number' ? left : 0 , top } : null ;
} ;

export default destinationPoint ;
