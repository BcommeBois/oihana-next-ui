/**
 * An image as a Markdown text writes it. The signs that would end its text or its address are
 * written so that they do not.
 *
 * @module helpers/markdown/imageMarkdown
 *
 * @param {{ alt? : string , src : string , title? : string }} image
 * @returns {string}
 *
 * @example
 * ```js
 * imageMarkdown( { alt : 'The harbour' , src : '/photos/harbour (1).jpg' } ) ;
 * // → '![The harbour](/photos/harbour%20%281%29.jpg)'
 * ```
 */

const CODES = { ' ' : '%20' , '(' : '%28' , ')' : '%29' , '<' : '%3C' , '>' : '%3E' } ;

const flat = text => String( text ?? '' ).replace( /\s+/g , ' ' ).trim() ;

const imageMarkdown = ( { alt , src , title } ) =>
{
    const address = String( src ?? '' ).trim().replace( /[ ()<>]/g , sign => CODES[ sign ] ) ;
    const caption = flat( title ).replace( /["\\]/g , '\\$&' ) ;

    return `![${ flat( alt ).replace( /[[\]\\]/g , '\\$&' ) }](${ address }${ caption ? ` "${ caption }"` : '' })` ;
} ;

export default imageMarkdown ;
