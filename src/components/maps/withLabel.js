const isText = value => ( typeof value === 'string' && value !== '' ) || typeof value === 'number' ;

/**
 * The props of a marker, with the name its collection writes beside it.
 *
 * @module components/maps/withLabel
 *
 * @param {boolean|Function} labels - `true` for the title of the marker, or what writes the name from the item.
 * @param {Object} [props] - What `markerProps` returned. Its own `label` wins.
 * @param {Object} item - The item of the marker.
 * @param {...*} rest - What `markerProps` is given after the item.
 * @returns {Object|undefined} The props to spread on the marker.
 *
 * @example
 * ```js
 * withLabel( true , { color : 'error' } , { name : 'Alpha' } ) ;
 * // → { label : 'Alpha' , color : 'error' }
 * ```
 */
const withLabel = ( labels , props , item , ...rest ) =>
{
    if ( !labels && !props?.label )
    {
        return props ;
    }

    const label = typeof labels === 'function' ? labels( item , ...rest ) : props?.title ?? item?.name ;

    const given = { label , ...props } ;

    // A drawn name, or none, says nothing aloud : the marker keeps the one of the item.
    return !isText( given.label ) && isText( item?.name ) ? { ...given , title : given.title ?? item.name } : given ;
} ;

export default withLabel ;
