'use client' ;

import ThemedImage from './images/ThemedImage' ;

/**
 * Logo component with automatic dark mode support.
 *
 * Specialized wrapper around ThemedImage for logo usage.
 * Preloads the logo by default, for a better LCP. Beside `dark`, nothing is preloaded : see `ThemedImage`.
 *
 * @param {Object} props - Component props.
 * @param {string} [props.alt='Logo'] - Alt text for the logo.
 * @param {string | import('next/image').StaticImageData} props.src - Light mode logo source.
 * @param {string | import('next/image').StaticImageData} [props.dark] - Dark mode logo source.
 * @param {boolean} [props.preload=true] - Preload the logo. Without effect beside `dark`.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * // With theme switching
 * <Logo
 *     src       = { lightLogo }
 *     dark      = { darkLogo }
 *     alt       = "Company Logo"
 *     className = "w-24"
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Single logo (no theme switching)
 * <Logo src={ logo } alt="Company Logo" />
 * ```
 */
const Logo =
({
   alt= 'Logo' ,
   src ,
   dark ,
   preload  = true ,
   ...rest
}) =>
{
    return (
        <ThemedImage
            src     = { src }
            dark    = { dark }
            alt     = { alt }
            preload = { preload }
            { ...rest }
        />
    ) ;
} ;

export default Logo ;