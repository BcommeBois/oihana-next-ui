'use client' ;

/**
 * IconArrival — the drawing of `IconDrawing` that waits for its file : it fades
 * in, or leaves its place to a `fallback`. Apart, so that a plain `IconDrawing`
 * asks nothing of the browser.
 *
 * @module components/icons/IconArrival
 *
 * @param {Object} props
 * @param {string} [props.className] - The size, and the colour.
 * @param {Object} props.drawing - The `className` and the `style` of the mask.
 * @param {boolean} [props.fade=false]
 * @param {React.ReactNode} [props.fallback]
 * @param {string} props.src
 * @param {Object} [props.style]
 */

import { useState } from 'react' ;

import useImageArrival from '../../hooks/useImageArrival' ;

import { FAILED } from '../../helpers/images/watchImage' ;

import { getImageFadeClassNames } from '../../themes/components/imageFade' ;

import cn from '../../themes/helpers/cn' ;

const IconArrival = ( { className , drawing , fade = false , fallback , src , style , ...rest } ) =>
{
    const status = useImageArrival( src ) ;

    // Once faded in, the transitions of the host are its own again.
    const [ faded , setFaded ] = useState( null ) ;

    if ( status === FAILED && fallback != null )
    {
        return (
            <span
                aria-hidden = "true"
                className   = { cn( 'inline-flex shrink-0 items-center justify-center' , className ) }
                style       = { style }
                { ...rest }
            >
                { fallback }
            </span>
        ) ;
    }

    return (
        <span
            aria-hidden     = "true"
            className       = { cn( drawing.className , fade && faded !== src && getImageFadeClassNames( status ) ) }
            onTransitionEnd = { fade ? () => setFaded( src ) : undefined }
            style           = { drawing.style }
            { ...rest }
        />
    ) ;
} ;

IconArrival.displayName = 'IconArrival' ;

export default IconArrival ;
