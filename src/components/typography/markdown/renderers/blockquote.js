/**
 * Markdown blockquote renderer.
 *
 * @module components/typography/markdown/renderers/blockquote
 */

import cn from '../../../../themes/helpers/cn' ;

import Blockquote from '../../Blockquote' ;

import MarkdownAlert from '../MarkdownAlert' ;

const blockquote =
(
    blockquoteClassName ,
    blockquoteHtml      ,
    blockquoteShowIcon  ,
    blockquoteSpacing = 'my-4'
) => props => props[ 'data-alert' ]
? (
    <MarkdownAlert className={ cn( blockquoteSpacing , 'first:mt-0' ) } id={ props.id } title={ props[ 'data-alert-title' ] } type={ props[ 'data-alert' ] }>
        { props.children }
    </MarkdownAlert>
)
: (
    <div id={ props.id } className={ cn( blockquoteSpacing , 'first:mt-0' ) }>
        <Blockquote
            className = { blockquoteClassName }
            html      = { blockquoteHtml      }
            showIcon  = { blockquoteShowIcon  }
        >
            { props.children }
        </Blockquote>
    </div>
) ;

export default blockquote ;