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
 * **`fade` shows it softly once its file is there** : an opacity, 200 ms, that the
 * CSS variable `--image-fade` sets for a page or an application (`0ms` turns it
 * off, see `themes/helpers/imageFade`). No fade for a file the browser already
 * has, nor for a reader who asked for less motion.
 *
 * For an icon written in the code, see {@link module:components/IconBox}.
 *
 * @module components/icons/IconDrawing
 *
 * @param {Object} props
 * @param {string} [props.className] - Its size, and its colour (`text-*`) when it is not inherited.
 * @param {boolean} [props.fade=false] - Fade in when the file arrives.
 * @param {React.ReactNode} [props.fallback] - Shown in the same box when the file cannot be read, never while it is awaited.
 * @param {?string} [props.src] - The address of the image : SVG, PNG or WebP. Without one, nothing is drawn.
 * @param {Object} [props.style] - Extra inline styles, such as a `color` read in the data.
 *
 * @example
 * ```jsx
 * <IconDrawing className="size-5 text-primary" src={ category.icon } />
 * <IconDrawing className="size-5" fade fallback={ <MdCategory className="size-full" /> } src={ category.icon } />
 * ```
 */

import cn from '../../themes/helpers/cn' ;

import IconArrival from './IconArrival' ;

const IconDrawing = ( { className , fade = false , fallback , src , style , ...rest } ) =>
{
    if ( !src )
    {
        return null ;
    }

    // `JSON.stringify` quotes the address, and escapes what would close it.
    const mask = `url(${ JSON.stringify( src ) }) center / contain no-repeat` ;

    const drawing =
    {
        className : cn( 'inline-block shrink-0 bg-current forced-color-adjust-none [print-color-adjust:exact]' , className ) ,
        style     : { mask , WebkitMask : mask , ...style } ,
    } ;

    if ( fade || fallback != null )
    {
        return <IconArrival className={ className } drawing={ drawing } fade={ fade } fallback={ fallback } src={ src } style={ style } { ...rest } /> ;
    }

    return <span aria-hidden="true" { ...drawing } { ...rest } /> ;
} ;

IconDrawing.displayName = 'IconDrawing' ;

export default IconDrawing ;
