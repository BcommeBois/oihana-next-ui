/**
 * Markdown link renderer.
 *
 * @module components/typography/markdown/renderers/link
 */

import MarkdownLink from '../MarkdownLink' ;

const link = ( linkClassName , linkColor , linkHover ) => ( { children , node , ...props } ) =>
(
    <MarkdownLink
        { ...props }
        className = { linkClassName }
        color     = { linkColor }
        hover     = { linkHover }
    >
        { children }
    </MarkdownLink>
) ;

export default link ;