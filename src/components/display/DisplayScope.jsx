'use client' ;

/**
 * DisplayScope — a part of the page the reader enlarges or contrasts alone, with its small bar above.
 *
 * It needs `themes/base.css`. It works without `display` on `ApplicationProviders`, and adds to it :
 * a page at 200 % and a block at 200 % make 400 %.
 *
 * What opens out of the block, a window or an image seen large, has the size of the page.
 *
 * {@link module:components/documents/TextViewer} has these tools in its own bar.
 *
 * @module components/display/DisplayScope
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Classes of the box, which is not there with `tools={ false }`.
 * @param {boolean} [props.showContrast=true]
 * @param {boolean} [props.showTextSize=true]
 * @param {string} [props.storageKey] - Keeps the choice on the device, for every block that has this key. Add it to the `keepLocal` of the version check, or a new version forgets it. Without it, nothing is kept.
 * @param {boolean} [props.tools=true] - The bar. Without it, put `DisplayTools` and `DisplayContent` yourself, inside.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <DisplayScope>
 *     <Markdown>{ text }</Markdown>
 * </DisplayScope>
 * ```
 *
 * @example
 * ```jsx
 * // The bar elsewhere
 * <DisplayScope storageKey="reading" tools={ false }>
 *     <header><h1>Notice</h1><DisplayTools /></header>
 *     <DisplayContent><Markdown>{ text }</Markdown></DisplayContent>
 * </DisplayScope>
 * ```
 */

import cn from '../../themes/helpers/cn' ;

import DisplayScopeContext from './context' ;
import DisplayContent      from './DisplayContent' ;
import DisplayTools        from './DisplayTools' ;
import useBlockDisplay     from './useBlockDisplay' ;

const DisplayScope = ( { children , className , showContrast = true , showTextSize = true , storageKey , tools = true } ) =>
{
    const display = useBlockDisplay( storageKey ) ;

    return (
        <DisplayScopeContext value={ display }>
            { tools
                ? (
                    <div className={ cn( 'flex min-w-0 flex-col gap-3' , className ) }>
                        <DisplayTools className="self-end" showContrast={ showContrast } showTextSize={ showTextSize } />
                        <DisplayContent>{ children }</DisplayContent>
                    </div>
                )
                : children
            }
        </DisplayScopeContext>
    ) ;
} ;

DisplayScope.displayName = 'DisplayScope' ;

export default DisplayScope ;
