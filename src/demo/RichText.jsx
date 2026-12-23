import { createElement , Fragment } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

const MARKS = /(`[^`]+`|\*\*[^*]+\*\*)/ ;

const toNode = part =>
{
    if ( part.startsWith( '`' ) )
    {
        return <span className="font-mono">{ part.slice( 1 , -1 ) }</span> ;
    }

    if ( part.startsWith( '**' ) )
    {
        return <strong>{ part.slice( 2 , -2 ) }</strong> ;
    }

    return part ;
} ;

/**
 * A translated sentence of the lab, with `code` and **strong** in it.
 *
 * @module demo/RichText
 *
 * @param {Object} props
 * @param {string} [props.children] - The text. `{0}`, `{1}`… are replaced by `values`.
 * @param {Array}  [props.values]
 */
const RichText = ( { children , values = [] } ) => createElement( Fragment , null , ...format( children , ...values ).split( MARKS ).map( toNode ) ) ;

export default RichText ;
