'use client' ;

/**
 * DisplayContent — what a {@link module:components/display/DisplayScope} enlarges and contrasts.
 * The scope draws it by itself, unless it has `tools={ false }`.
 *
 * It is zoomed : all that is in it follows, pixels included, and the lines wrap in the same width.
 * `md:` and the other breakpoints do not see it, a container query does. It is for reading : keep
 * a map, a chart or something to drag out of it.
 *
 * @module components/display/DisplayContent
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 *
 * @returns {React.ReactElement}
 */

import { use } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import DisplayScopeContext          from './context' ;
import { contrastProps , sizeProps } from './useBlockDisplay' ;

/** A ground of its own, that goes over its edges without moving anything. */
const CONTRASTED = 'rounded-xs bg-base-100 text-base-content shadow-[0_0_0_0.5rem_var(--color-base-100)]' ;

const DisplayContent = ( { children , className } ) =>
{
    const { isContrasted = false , text } = use( DisplayScopeContext ) ?? {} ;

    return (
        <div { ...contrastProps( isContrasted ) } className={ cn( 'min-w-0' , isContrasted && CONTRASTED , className ) }>
            <div { ...( text ? sizeProps( text ) : null ) }>{ children }</div>
        </div>
    ) ;
} ;

DisplayContent.displayName = 'DisplayContent' ;

export default DisplayContent ;
