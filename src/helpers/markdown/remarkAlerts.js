/**
 * Remark plugin : the alerts of GitHub, a quote whose first line is `[!NOTE]`, `[!TIP]`,
 * `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`. Words after it, on the same line, are the title
 * of this one : `> [!NOTE] Good to know`.
 *
 * The line goes, and the quote says what it is : `data.alert` in the tree, `data-alert` and
 * `data-alert-title` on the element. To put before `remark-breaks`. `\[!NOTE]` stays a text.
 *
 * @module helpers/markdown/remarkAlerts
 */

/** @type {ReadonlyArray<'note'|'tip'|'important'|'warning'|'caution'>} */
export const ALERT_TYPES = Object.freeze( [ 'note' , 'tip' , 'important' , 'warning' , 'caution' ] ) ;

const MARK = new RegExp( `^\\[!(${ ALERT_TYPES.join( '|' ) })\\](?:[ \\t]+([^\\r\\n]*?))?[ \\t]*(?:\\r?\\n|\\r|$)` , 'i' ) ;

const readAlert = ( quote , source ) =>
{
    const [ paragraph ] = quote.children ;

    if ( paragraph?.type !== 'paragraph' || paragraph.children[ 0 ]?.type !== 'text' )
    {
        return ;
    }

    const [ first , ...others ] = paragraph.children ;

    const match = MARK.exec( first.value ) ;
    const start = first.position?.start?.offset ;

    if ( !match || ( source[ start ] ?? '[' ) !== '[' )
    {
        return ;
    }

    const rest = first.value.slice( match[ 0 ].length ) ;

    // The line goes on with a link or a bold word : it is a text, not a title.
    if ( !/[\r\n]$/.test( match[ 0 ] ) && others.length > 0 && others[ 0 ].type !== 'break' )
    {
        return ;
    }

    const type  = match[ 1 ].toLowerCase() ;
    const title = match[ 2 ]?.trim() || undefined ;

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
