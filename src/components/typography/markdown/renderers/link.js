/**
 * Markdown link renderer.
 *
 * @module components/typography/markdown/renderers/link
 */

import MarkdownLink from '../MarkdownLink' ;

// With the HTML of a text, an attribute may be anything : `onclick`, `accesskey`.
const ATTRIBUTE = /^(?:aria-.+|data-.+|download|href|hrefLang|id|lang|name|rel|style|target|title)$/ ;

const keep = props => Object.fromEntries( Object.entries( props ).filter( ( [ name ] ) => ATTRIBUTE.test( name ) ) ) ;

const link = ( linkClassName , linkColor , linkHover ) => ( { children , ...props } ) =>
(
    <MarkdownLink
        { ...keep( props ) }
        className = { linkClassName }
        color     = { linkColor }
        hover     = { linkHover }
    >
        { children }
    </MarkdownLink>
) ;

export default link ;