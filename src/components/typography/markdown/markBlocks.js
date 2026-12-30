/**
 * Rehype plugin : `data-block` on the `code` of a `pre`. A block of code and a code in a sentence
 * have the same tag, and may both have a line break.
 *
 * @module components/typography/markdown/markBlocks
 */
const markBlocks = () => tree =>
{
    const read = node =>
    {
        for ( const child of node.children ?? [] )
        {
            if ( child.tagName === 'code' )
            {
                child.properties = { ...child.properties , dataBlock : node.tagName === 'pre' ? 'true' : undefined } ;
            }

            read( child ) ;
        }
    } ;

    read( tree ) ;
} ;

export default markBlocks ;
