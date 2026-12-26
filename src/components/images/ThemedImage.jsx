'use client' ;

import Image from 'next/image' ;

import cn from '../../themes/helpers/cn' ;

/**
 * @typedef {Object} ThemedImageProps
 * @property {string} [alt='Image'] - Alt text for the image.
 * @property {string} [className] - CSS class name.
 * @property {string | import('next/image').StaticImageData} src - Light mode image source.
 * @property {string | import('next/image').StaticImageData} [dark] - Optional dark mode image source.
 * @property {boolean} [preload=false] - Preload the image. Without effect beside `dark`.
 */

/**
 * Generic image component with automatic dark mode support.
 *
 * With `dark`, both images are in the page and one is hidden. They are loaded lazily, so the
 * hidden one is never fetched, and `preload` is ignored : it would fetch both.
 *
 * @param {Object} props
 * @param {string} [props.alt='Image'] - Alt text.
 * @param {string} [props.className] - CSS class name.
 * @param {string | import('next/image').StaticImageData} props.src - Light mode source.
 * @param {string | import('next/image').StaticImageData} [props.dark] - Dark mode source.
 * @param {boolean} [props.preload=false] - Preload the image. Without effect beside `dark`.
 *
 * @returns {React.ReactElement}
 */

const ThemedImage =
({
   alt       = 'Image' ,
   className ,
   src ,
   dark ,
   preload   = false ,
   ...rest
}) =>
{
    if ( !dark )
    {
        return (
            <Image
                className = { className }
                src       = { src }
                alt       = { alt }
                preload   = { preload }
                { /** @type {any} */ ...rest }
            />
        ) ;
    }

    return (
        <>
            <Image
                className = { cn( className , 'theme-dark:hidden' ) }
                src       = { src }
                alt       = { alt }
                { /** @type {any} */ ...rest }
            />
            <Image
                className = { cn( className , 'hidden theme-dark:block' ) }
                src       = { dark }
                alt       = { alt }
                { /** @type {any} */ ...rest }
            />
        </>
    ) ;
} ;

export default ThemedImage ;