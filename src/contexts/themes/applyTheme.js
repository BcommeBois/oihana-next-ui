/**
 * Writes the theme on the page, as the startup script of `getThemeScript` does.
 *
 * @param {Object} props
 * @param {string} props.attribute - The attribute that carries the name of the daisyUI theme.
 * @param {string} props.dark - The name of the dark theme.
 * @param {boolean} props.isDark - Whether the dark theme is asked.
 * @param {string} props.light - The name of the light theme.
 * @param {string} props.tag - CSS selector of the element that carries the theme.
 *
 * @returns {void}
 *
 * @example
 * ```js
 * applyTheme( { attribute : 'data-theme' , dark : 'night' , isDark : true , light : 'day' , tag : 'html' } ) ;
 * ```
 */
const applyTheme = ( { attribute , dark , isDark , light , tag } ) =>
{
    const element = document.querySelector( tag ) ;

    if ( element )
    {
        element.setAttribute( attribute , isDark ? dark : light ) ;
        element.setAttribute( 'data-dark' , isDark ? 'true' : 'false' ) ;
    }
} ;

export default applyTheme ;
