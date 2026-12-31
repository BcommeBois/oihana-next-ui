import { memo } from 'react' ;

import annotationShapes , { ANNOTATION_TYPES } from '../../../helpers/images/annotations/annotationShapes' ;

/**
 * What a pointer may miss an annotation by : its lines again, wider, and not seen.
 *
 * @module components/media/annotator/AnnotationReach
 *
 * @param {Object} props
 * @param {Object} props.annotation
 * @param {number} props.reach - In pixels of the image.
 */
const AnnotationReach = memo( ( { annotation , reach } ) => annotation.type !== ANNOTATION_TYPES.HIDE && annotationShapes( annotation )
    .filter( ( { d } ) => d )
    .map( ( { d , lineWidth = 0 } ) => <path d={ d } fill="none" key={ d } stroke="transparent" strokeWidth={ Math.max( reach , annotation.size , lineWidth ) } /> ) ) ;

AnnotationReach.displayName = 'AnnotationReach' ;

export default AnnotationReach ;
