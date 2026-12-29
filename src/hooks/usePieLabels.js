'use client' ;

/**
 * The labels around a pie, and the margin they need. See {@link module:helpers/charts/fitPieLabels}.
 *
 * @module hooks/usePieLabels
 */

import { useLayoutEffect , useMemo , useState } from 'react' ;

import { useNormalizedData } from '@nivo/pie' ;

import get from 'vegas-js-core/src/objects/get' ;

import fitPieLabels from '../helpers/charts/fitPieLabels' ;

const NO_DATA = [] ;

/** A tool that gives the width of a text, in the font of `element`. */
const createMeasure = ( element , { fontFamily , fontSize , fontWeight } ) =>
{
    const context = document.createElement( 'canvas' ).getContext( '2d' ) ;
    const family  = !fontFamily || fontFamily === 'inherit' ? getComputedStyle( element ).fontFamily : fontFamily ;

    context.font = `${ fontWeight ?? 400 } ${ Number.isFinite( fontSize ) ? `${ fontSize }px` : fontSize } ${ family }` ;

    return text => context.measureText( text ).width ;
} ;

/**
 * @param {Object} options
 * @param {Object[]} [options.data] - The data of the pie.
 * @param {boolean} options.disabled - Leaves the margin and the labels as they are.
 * @param {Function|string} options.label - The label of an arc, as nivo takes it.
 * @param {Object} options.margin - The margin to start from.
 * @param {Object} options.pie - The other props of the nivo component.
 * @param {Object} options.textStyle - The `labels.text` of the theme.
 *
 * @returns {{ label : Function|string , margin : Object , ref : Function }} `ref` goes to the element that holds the pie.
 */
const usePieLabels = ( { data = NO_DATA , disabled , label , margin , pie , textStyle } ) =>
{
    const { activeOuterRadiusOffset , arcLinkLabelsDiagonalLength , arcLinkLabelsOffset = 0 , arcLinkLabelsSkipAngle , arcLinkLabelsStraightLength , arcLinkLabelsTextOffset , id , padAngle , sortByValue , startAngle , value , valueFormat } = pie ;

    const { fontFamily , fontSize , fontWeight } = textStyle ;

    const [ element , ref ] = useState( null ) ;

    const [ box , setBox ] = useState( null ) ;

    const arcs = useNormalizedData( { data : data ?? NO_DATA , id , value , valueFormat } ) ;

    // Before the paint, so that the pie is drawn once, at its size.
    useLayoutEffect( () =>
    {
        if ( !element || disabled )
        {
            return ;
        }

        const read = () => setBox( last =>
        {
            const { clientHeight : height , clientWidth : width } = element ;
            return last?.height === height && last.width === width ? last : { height , width } ;
        } ) ;

        read() ;

        const observer = new ResizeObserver( read ) ;

        observer.observe( element ) ;

        return () => observer.disconnect() ;
    } , [ disabled , element ] ) ;

    return useMemo( () =>
    {
        if ( disabled || !box?.width || !box.height || !arcs.length )
        {
            return { label , margin , ref } ;
        }

        const textOf = typeof label === 'function' ? label : datum => get( datum , label ) ;

        const items = arcs.map( datum => ( { id : datum.id , text : String( textOf( datum ) ?? '' ) , value : datum.value } ) ) ;

        if ( sortByValue )
        {
            items.sort( ( a , b ) => b.value - a.value ) ;
        }

        const { side , texts } = fitPieLabels
        ( {
            diagonal  : arcLinkLabelsOffset + arcLinkLabelsDiagonalLength ,
            flat      : arcLinkLabelsStraightLength + arcLinkLabelsTextOffset ,
            grow      : activeOuterRadiusOffset ,
            items ,
            margin ,
            measure   : createMeasure( element , { fontFamily , fontSize , fontWeight } ) ,
            padAngle ,
            skipAngle : arcLinkLabelsSkipAngle ,
            startAngle ,
            ...box ,
        } ) ;

        return { label : datum => texts.get( datum.id ) ?? '' , margin : { ...margin , left : side , right : side } , ref } ;
    }
    , [ activeOuterRadiusOffset , arcLinkLabelsDiagonalLength , arcLinkLabelsOffset , arcLinkLabelsSkipAngle , arcLinkLabelsStraightLength , arcLinkLabelsTextOffset , arcs , box , disabled , element , fontFamily , fontSize , fontWeight , label , margin , padAngle , sortByValue , startAngle ] ) ;
} ;

export default usePieLabels ;
