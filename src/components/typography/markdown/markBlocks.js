const isBlank = ( { type , value } ) => type === 'comment' || ( type === 'text' && !value.trim() ) ;

/**
 * Rehype plugin : `data-block` on the `code` that is all a `pre` holds. A block of code and a code in a sentence
 * have the same tag, and may both have a line break.
 *
 * @module components/typography/markdown/markBlocks
 */
const markBlocks = () => tree =>
{
    const read = node =>
    {
        const alone = node.tagName === 'pre' && node.children.filter( child => !isBlank( child ) ).length === 1 ;

        for ( const child of node.children ?? [] )
        {
            if ( child.tagName === 'code' )
            {
                child.properties = { ...child.properties , dataBlock : alone ? 'true' : undefined } ;
            }

            read( child ) ;
        }
    } ;

    read( tree ) ;
} ;

export default markBlocks ;
