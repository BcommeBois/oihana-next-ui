/**
 * Reads a color as nivo does, for a chart that has to change it for some of its parts.
 *
 * @module helpers/charts/inheritedColor
 */

import get from 'vegas-js-core/src/objects/get' ;

/** What nivo multiplies a color by, for each step darker. */
const DARKER = 0.7 ;

/** Whether the browser can work on any color by itself. */
const canDerive = () => typeof CSS !== 'undefined' && CSS.supports( 'color' , 'rgb(from red calc(r * 0.5) g b / 0.5)' ) ;

/**
 * @param {string|Function|{ theme : string }|{ from : string , modifiers? : Array<[ 'brighter'|'darker'|'opacity' , number ]> }} config - The color, in one of the forms of nivo.
 * @param {Object} theme - The theme of the chart.
 *
 * @returns {?( ( datum : Object ) => string )} `null` when it is better left to nivo.
 *
 * @example
 * ```js
 * const color = inheritedColor( { from : 'color' , modifiers : [ [ 'darker' , 1 ] ] } , theme ) ;
 *
 * color( { color : '#f00' } ) ; // 'rgb(from #f00 calc(r * 0.7) calc(g * 0.7) calc(b * 0.7) / alpha)'
 * ```
 */
const inheritedColor = ( config , theme ) =>
{
    if ( typeof config === 'function' )
    {
        return config ;
    }

    if ( typeof config === 'string' )
    {
        return () => config ;
    }

    if ( config?.theme )
    {
        const color = get( theme , config.theme ) ;

        return color ? () => color : null ;
    }

    if ( !config?.from )
    {
        return null ;
    }

    const { from , modifiers = [] } = config ;

    if ( modifiers.length === 0 )
    {
        return datum => get( datum , from ) ;
    }

    if ( !canDerive() )
    {
        return null ;
    }

    let alpha = 'alpha' ;
    let light = 1 ;

    for ( const [ name , amount ] of modifiers )
    {
        if ( name === 'opacity' )
        {
            alpha = amount ;
        }
        else
        {
            light *= DARKER ** ( name === 'darker' ? amount : -amount ) ;
        }
    }

    return datum => `rgb(from ${ get( datum , from ) } calc(r * ${ light }) calc(g * ${ light }) calc(b * ${ light }) / ${ alpha })` ;
} ;

export default inheritedColor ;
