/**
 * Markdown code renderer with syntax highlighting.
 *
 * @module components/typography/markdown/renderers/code
 */

import cn from '../../../../themes/helpers/cn' ;

import CodeBlock       from '../../CodeBlock'
import MockupCodeBlock from '../MockupCodeBlock'

const textOf = node => ( node.children ?? [] ).map( child => child.tagName === 'br' ? '\n' : child.value ?? textOf( child ) ).join( '' ) ;

/** Whether a plugin of the host has coloured the code already. */
const isDressed = node => ( node.children ?? [] ).some( child => child.properties?.style || child.properties?.className || isDressed( child ) ) ;

const code =
(
    codeBgColor ,
    codeClassName ,
    codeTheme ,
    showCopyButton ,
    showLineNumbers ,
    showToast ,
    toastDelay ,
    copyButtonProps ,
    mockup = false
) => props =>
{
    if ( !props[ 'data-block' ] )
    {
        return (
            <code className="rounded-field bg-base-content/10 box-decoration-clone px-1.5 py-0.5 font-mono text-[0.875em] font-semibold text-base-content wrap-anywhere">
                { props.children }
            </code>
        ) ;
    }

    if ( isDressed( props.node ) )
    {
        return <code className={ cn( 'font-mono' , codeClassName , props.className ) } style={ props.style }>{ props.children }</code> ;
    }

    // The HTML of the text may put tags in a block.
    const children = typeof props.children === 'string' ? props.children : textOf( props.node ) ;

    const language = /language-([\w-]+)/.exec( props.className ?? '' )?.[ 1 ] ;

    const combinedClassName = cn( codeClassName , codeBgColor ) ;

    if ( mockup )
    {
        return (
            <MockupCodeBlock
                copyButtonProps = { copyButtonProps   }
                showCopyButton  = { showCopyButton    }
                showLineNumbers = { showLineNumbers   }
                className       = { combinedClassName }
                showToast       = { showToast         }
                toastDelay      = { toastDelay        }
            >
                { children }
            </MockupCodeBlock>
        ) ;
    }

    return (
        <CodeBlock
            bgColor         = { codeBgColor        }
            className       = { codeClassName      }
            copyButtonProps = { copyButtonProps    }
            language        = { language ?? 'text' }
            showCopyButton  = { showCopyButton     }
            showLineNumbers = { showLineNumbers    }
            showToast       = { showToast          }
            style           = { codeTheme          }
            toastDelay      = { toastDelay         }
        >
            { children }
        </CodeBlock>
    ) ;
} ;

export default code ;
