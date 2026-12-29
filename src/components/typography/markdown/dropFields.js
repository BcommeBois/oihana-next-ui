/**
 * Rehype plugin : takes out the fields of a form. `rehype-sanitize` makes a checkbox of any
 * `input`, as it keeps those of a task list. To put before it.
 *
 * @module components/typography/markdown/dropFields
 */

const isField = ( { properties , tagName } ) => tagName === 'input' && String( properties?.type ).toLowerCase() !== 'checkbox' ;

const dropFields = () => tree =>
{
    const clean = node =>
    {
        if ( node.children )
        {
            node.children = node.children.filter( child => !isField( child ) ) ;
            node.children.forEach( clean ) ;
        }
    } ;

    clean( tree ) ;
} ;

export default dropFields ;
