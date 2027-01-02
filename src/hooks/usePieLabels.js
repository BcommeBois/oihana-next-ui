'use client' ;

/**
 * The labels around a pie, and the margin they need. See {@link module:helpers/charts/fitPieLabels}.
 *
 * @module hooks/usePieLabels
 */

import { useCallback , useLayoutEffect , useMemo , useState } from 'react' ;

import { useNormalizedData , usePieArcs } from '@nivo/pie' ;

import get from 'vegas-js-core/src/objects/get' ;

import { FONT_ATTRIBUTE } from '../contexts/display/reading' ;

import fitPieLabels from '../helpers/charts/fitPieLabels' ;

const NO_DATA = [] ;
const NO_IDS  = [] ;

/** The font of the labels as the browser resolves it, a `var()` included. */
const readFont = ( element , { fontFamily , fontSize , fontWeight } ) =>
{
    const probe = element.ownerDocument.createElement( 'span' ) ;

    probe.style.position   = 'absolute' ;
    probe.style.fontFamily = fontFamily ?? '' ;
    probe.style.fontSize   = Number.isFinite( fontSize ) ? `${ fontSize }px` : fontSize ?? '' ;
    probe.style.fontWeight = fontWeight ?? '' ;

    element.append( probe ) ;

    const style = getComputedStyle( probe ) ;
    const font  = `${ style.fontWeight } ${ style.fontSize } ${ style.fontFamily }` ;

    probe.remove() ;

    return font ;
} ;

/** A tool that gives the width of a text. */
const createMeasure = font =>
{
    const context = document.createElement( 'canvas' ).getContext?.( '2d' ) ;

    if ( !context )
    {
        const size = Number.parseFloat( font.split( ' ' )[ 1 ] ) || 12 ;
        return text => text.length * size * 0.6 ;
    }

    context.font = font ;

    return text => context.measureText( text ).width ;
} ;

/** A text is the one of an arc where it stands : two arcs may have the same id, and an arc moves when the legend hides another. */
const keyOf = ( { arc , id } ) => `${ arc?.startAngle } ${ arc?.endAngle } ${ id }` ;

/**
 * @param {Object} options
 * @param {Function|Array|Object} [options.colors] - The colors of the pie, for a label that reads them.
 * @param {Object[]} [options.data] - The data of the pie.
 * @param {boolean} options.disabled - Leaves the margin and the labels as they are.
 * @param {boolean} [options.keep=false] - Keeps the margin as it is, and only shortens the labels.
 * @param {Function|string} options.label - The label of an arc, as nivo takes it.
 * @param {Object} options.margin - The margin to start from.
 * @param {Object} options.pie - The other props of the nivo component.
 * @param {( datum : Object ) => string} [options.tail] - The end of the label, never cut. `label` then only gives the start.
 * @param {Object} options.textStyle - The `labels.text` of the theme.
 *
 * @returns {{ holder : Function , label : Function|string , margin : Object , onLegend : Function }} `holder` is the ref of the element that holds the pie, `onLegend` its `forwardLegendData`.
 */
const usePieLabels = ( { colors , data , disabled , keep = false , label , margin , pie , tail , textStyle } ) =>
{
    const { activeOuterRadiusOffset , arcLinkLabelsDiagonalLength , arcLinkLabelsOffset = 0 , arcLinkLabelsSkipAngle , arcLinkLabelsStraightLength , arcLinkLabelsTextOffset , endAngle = 360 , fit = true , forwardLegendData , id , innerRadius = 0 , padAngle , sortByValue = false , startAngle = 0 , value , valueFormat } = pie ;

    const { fontFamily , fontSize , fontWeight } = textStyle ;

    const [ element , holder ] = useState( null ) ;

    const [ box , setBox ] = useState( null ) ;

    const [ hiddenIds , setHiddenIds ] = useState( NO_IDS ) ;

    // The legend of nivo hides an arc by itself : this is where it tells.
    const onLegend = useCallback( legend =>
    {
        const hidden = legend.filter( item => item.hidden ).map( item => item.id ) ;

        setHiddenIds( last => last.length === hidden.length && last.every( ( name , index ) => name === hidden[ index ] ) ? last : hidden ) ;
        forwardLegendData?.( legend ) ;
    }
    , [ forwardLegendData ] ) ;

    const outer = box ? Math.max( Math.min( box.width / 2 - margin.left , ( box.height - margin.top - margin.bottom ) / 2 ) , 0 ) : 0 ;

    // As nivo makes them : a label may read all of what it is given there.
    const { dataWithArc : arcs } = usePieArcs
    ( {
        activeId                : null ,
        activeInnerRadiusOffset : 0 ,
        activeOuterRadiusOffset : 0 ,
        data                    : useNormalizedData( { colors , data : data ?? NO_DATA , id , value , valueFormat } ) ,
        endAngle ,
        hiddenIds ,
        innerRadius             : outer * innerRadius ,
        outerRadius             : outer ,
        padAngle ,
        sortByValue ,
        startAngle ,
    } ) ;

    // Before the paint, so that the pie is drawn once, at its size.
    useLayoutEffect( () =>
    {
        if ( !element || disabled )
        {
            return ;
        }

        const measure = () => setBox( last =>
        {
            const { clientHeight : height , clientWidth : width } = element ;
            return last?.height === height && last.width === width ? last : { ...last , height , width } ;
        } ) ;

        // A new object each time : a font that has just come has the name it had before.
        const readText = () =>
        {
            const font = readFont( element , { fontFamily , fontSize , fontWeight } ) ;
            setBox( last => ( { ...last , font } ) ) ;
        } ;

        measure() ;
        readText() ;

        const { documentElement , fonts } = element.ownerDocument ;

        fonts?.addEventListener?.( 'loadingdone' , readText ) ;

        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver( measure ) ;

        observer?.observe( element ) ;

        // A font chosen by the reader, already loaded : nothing else tells of it.
        const choice = typeof MutationObserver === 'undefined' ? null : new MutationObserver( readText ) ;

        choice?.observe( documentElement , { attributeFilter : [ FONT_ATTRIBUTE ] } ) ;

        return () =>
        {
            fonts?.removeEventListener?.( 'loadingdone' , readText ) ;
            observer?.disconnect() ;
            choice?.disconnect() ;
        } ;
    } , [ disabled , element , fontFamily , fontSize , fontWeight ] ) ;

    return useMemo( () =>
    {
        const textOf = typeof label === 'function' ? label : datum => get( datum , label ) ;
        const whole  = tail ? datum => textOf( datum ) + tail( datum ) : textOf ;

        if ( disabled || !box?.width || !box.height )
        {
            return { holder , label : whole , margin , onLegend } ;
        }

        const labels = [] ;

        for ( const datum of arcs )
        {
            const { angleDeg , endAngle : end , startAngle : start } = datum.arc ;

            const text = angleDeg >= arcLinkLabelsSkipAngle ? textOf( datum ) : null ;

            // Anything but a text is left to nivo.
            if ( typeof text === 'string' || typeof text === 'number' )
            {
                labels.push( { angle : ( start + end ) / 2 , key : keyOf( datum ) , tail : tail?.( datum ) , text : String( text ) } ) ;
            }
        }

        if ( !labels.length )
        {
            return { holder , label : whole , margin , onLegend } ;
        }

        const { left , right , texts } = fitPieLabels
        ( {
            diagonal : arcLinkLabelsOffset + arcLinkLabelsDiagonalLength ,
            flat     : arcLinkLabelsStraightLength + arcLinkLabelsTextOffset ,
            grow     : activeOuterRadiusOffset ,
            height   : box.height ,
            keep ,
            labels ,
            margin ,
            measure  : createMeasure( box.font ) ,
            part     : { endAngle , fit , startAngle } ,
            width    : box.width ,
        } ) ;

        return { holder , label : datum => texts.get( keyOf( datum ) ) ?? whole( datum ) , margin : { ...margin , left , right } , onLegend } ;
    }
    , [ activeOuterRadiusOffset , arcLinkLabelsDiagonalLength , arcLinkLabelsOffset , arcLinkLabelsSkipAngle , arcLinkLabelsStraightLength , arcLinkLabelsTextOffset , arcs , box , disabled , endAngle , fit , keep , label , margin , onLegend , startAngle , tail ] ) ;
} ;

export default usePieLabels ;
