'use client' ;

import { useEffect , useState } from 'react' ;

import { MotionConfig } from 'motion/react' ;

import prefersReducedMotion from '../../themes/helpers/prefersReducedMotion' ;

import useDisplay from './useDisplay' ;

/**
 * Gives to the animations of `motion` the choice of the reader. It wins over the one of the
 * application.
 *
 * @module contexts/display/CalmMotion
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children]
 * @param {'user'|'always'|'never'} [props.reducedMotion='user'] - For a reader who chose nothing.
 */
const CalmMotion = ( { children , reducedMotion = 'user' } ) =>
{
    const { canCalm , isCalm } = useDisplay() ;

    // `motion` decides when an element is mounted, and the render of a hydration does not know the choice yet : the page does.
    const [ opening , setOpening ] = useState( prefersReducedMotion ) ;

    useEffect( () => setOpening( false ) , [] ) ;

    return <MotionConfig reducedMotion={ isCalm || ( canCalm && opening ) ? 'always' : reducedMotion }>{ children }</MotionConfig> ;
} ;

CalmMotion.displayName = 'CalmMotion' ;

export default CalmMotion ;
