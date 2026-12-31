import { memo } from 'react' ;

import annotationShapes from '../../../helpers/images/annotations/annotationShapes' ;
import { textFont }     from '../../../helpers/images/annotations/drawAnnotations' ;

/**
 * One annotation on the screen, with the shapes the file gets.
 *
 * @module components/media/annotator/AnnotationDrawing
 *
 * @param {Object} props
 * @param {Object} props.annotation
 * @param {string} [props.fontFamily]
 */
const AnnotationDrawing = memo( ( { annotation , fontFamily } ) => annotationShapes( annotation ).map( ( { alpha , centered , d , fill = 'none' , height , line , lineWidth = 0 , outline , outlineWidth , text , x , y } , rank ) =>
{
    if ( text !== undefined )
    {
        return (
            // biome-ignore lint/suspicious/noArrayIndexKey: the lines of a text, in their order.
            <text fill={ fill } key={ rank } stroke={ outline } strokeLinecap="round" strokeLinejoin="round" strokeWidth={ outline ? outlineWidth * 2 : undefined } style={ { direction : 'ltr' , font : textFont( height , fontFamily ) , paintOrder : 'stroke' , whiteSpace : 'pre' } } textAnchor={ centered ? 'middle' : undefined } x={ x } y={ y }>
                { text }
            </text>
        ) ;
    }

    return (
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a drawing, in their order.
        <g key={ rank } opacity={ alpha } strokeLinecap="round" strokeLinejoin="round">
            { outline && <path d={ d } fill="none" stroke={ outline } strokeWidth={ lineWidth + outlineWidth * 2 } /> }
            <path d={ d } fill={ fill } stroke={ line } strokeWidth={ line ? lineWidth : undefined } />
        </g>
    ) ;
} ) ) ;

AnnotationDrawing.displayName = 'AnnotationDrawing' ;

export default AnnotationDrawing ;
