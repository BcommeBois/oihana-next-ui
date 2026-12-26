/**
 * IconDrawing — an image given by its address, painted in the current text
 * colour.
 *
 * It is a CSS mask : only the transparency of the file counts, whatever its
 * colours. An image with an opaque background is a plain square, and a file
 * that cannot be read shows nothing.
 *
 * 🚨 An SVG comes by its address, never inserted in the page : as a mask, it
 * runs no code.
 *
 * ⚠️ A browser is stricter with a mask than with an `<img>` : a file of another
 * origin has to allow the reading (CORS), or nothing is drawn.
 *
 * Decorative (`aria-hidden`) : what it stands for is named beside it, or by the
 * element that holds it.
 *
 * For an icon written in the code, see {@link module:components/IconBox}.
 *
 * @module components/icons/IconDrawing
 *
 * @param {Object} props
 * @param {string} [props.className] - Its size, and its colour (`text-*`) when it is not inherited.
 * @param {?string} [props.src] - The address of the image : SVG, PNG or WebP. Without one, nothing is drawn.
 * @param {Object} [props.style] - Extra inline styles, such as a `color` read in the data.
 *
 * @example
 * ```jsx
 * <IconDrawing className="size-5 text-primary" src={ category.icon } />
 * ```
 */

import cn from '../../themes/helpers/cn' ;

const IconDrawing = ( { className , src , style , ...rest } ) =>
{
    if ( !src )
    {
        return null ;
    }

    // `JSON.stringify` quotes the address, and escapes what would close it.
    const mask = `url(${ JSON.stringify( src ) }) center / contain no-repeat` ;

    return (
        <span
            aria-hidden = "true"
            className   = { cn( 'inline-block shrink-0 bg-current forced-color-adjust-none [print-color-adjust:exact]' , className ) }
            style       = { { mask , WebkitMask : mask , ...style } }
            { ...rest }
        />
    ) ;
} ;

IconDrawing.displayName = 'IconDrawing' ;

export default IconDrawing ;
