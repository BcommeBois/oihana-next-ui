import { createContext } from 'react' ;

/**
 * What the drawings of a `Markdown` read : the `path` of its texts, and `openImage( button )` when
 * its images open in a viewer.
 *
 * @module components/typography/markdown/context
 */
const MarkdownContext = createContext( { path : 'components.markdown' } ) ;

export default MarkdownContext ;
