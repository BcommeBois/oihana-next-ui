/**
 * Remark plugin : the alerts of GitHub, a quote whose first line is `[!NOTE]`, `[!TIP]`,
 * `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`. Words after it, on the same line, are the title
 * of this one : `> [!NOTE] Good to know`. A line that holds more than words, a link or a bold one,
 * is the start of its text.
 *
 * The line goes, and the quote says what it is : `data.alert` in the tree, `data-alert` and
 * `data-alert-title` on the element. To put before `remark-breaks`. `\[!NOTE]` stays a text.
 *
 * @module helpers/markdown/remarkAlerts
 */

/** @type {ReadonlyArray<'note'|'tip'|'important'|'warning'|'caution'>} */
export const ALERT_TYPES = Object.freeze( [ 'note' , 'tip' , 'important' , 'warning' , 'caution' ] ) ;

const MARK = new RegExp( `^\\[!(${ ALERT_TYPES.join( '|' ) })\\](?:[ \\t]+([^\\r\\n]*))?(?:\\r?\\n|\\r|$)` , 'i' ) ;

/** A mark written to be read : `\[!NOTE]`. The position does not count the sign some files start with. */
const isEscaped = ( { position } , source ) =>
{
    const start = position?.start?.offset ;

    return start !== undefined && /[\\&]/.test( source[ start + ( source.charCodeAt( 0 ) === 0xFEFF ? 1 : 0 ) ] ?? '' ) ;
} ;

const readAlert = ( quote , source ) =>
{
    const [ paragraph ] = quote.children ;

    if ( paragraph?.type !== 'paragraph' || paragraph.children[ 0 ]?.type !== 'text' )
    {
        return ;
    }

    const [ first , ...others ] = paragraph.children ;

    const match = MARK.exec( first.value ) ;

    if ( !match || isEscaped( first , source ) )
    {
        return ;
    }

    // The line goes on with a link or a bold word : it is a text of the alert, not its title.
    const isText = !/[\r\n]$/.test( match[ 0 ] ) && others.length > 0 && others[ 0 ].type !== 'break' ;

    const rest  = isText ? first.value.slice( match[ 1 ].length + 3 ).trimStart() : first.value.slice( match[ 0 ].length ) ;
    const title = ( !isText && match[ 2 ]?.trim() ) || undefined ;
    const type  = match[ 1 ].toLowerCase() ;

    paragraph.children = [ ...( rest ? [ { ...first , value : rest } ] : [] ) , ...others.slice( !rest && others[ 0 ]?.type === 'break' ? 1 : 0 ) ] ;

    if ( paragraph.children.length === 0 )
    {
        quote.children = quote.children.slice( 1 ) ;
    }

    quote.data = { ...quote.data , alert : { title , type } , hProperties : { ...quote.data?.hProperties , dataAlert : type , dataAlertTitle : title } } ;
} ;

const read = ( node , source ) =>
{
    if ( node.type === 'blockquote' )
    {
        readAlert( node , source ) ;
    }

    for ( const child of node.children ?? [] )
    {
        read( child , source ) ;
    }
} ;

const remarkAlerts = () => ( tree , file ) => read( tree , String( file ?? '' ) ) ;

export default remarkAlerts ;
