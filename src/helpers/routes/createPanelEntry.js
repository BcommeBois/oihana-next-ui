import { markInPlace }        from './inPlaceNavigation' ;
import { notifyShallowParam } from './shallowParamEvents' ;

/**
 * Whether the code runs in a browser.
 *
 * @returns {boolean}
 */
const inBrowser = () => typeof window !== 'undefined' ;

/**
 * A panel opened by a query parameter — the sheet of a row beside a list, a
 * story beside a table — kept in the browser's history so that the Back button
 * closes the panel instead of leaving the page.
 *
 * - **`open( value )` pushes an entry**, marked in its state : `useShallowParam`
 *   alone writes with `replaceState`, and Back would leave the page.
 * - **`close( clear )` goes back** over an entry `open` pushed ; a panel opened
 *   from a link (a shared address, a new tab) has nothing behind it, and
 *   `clear( '' )` — the setter of `useShallowParam( param )` — removes the
 *   parameter in place.
 * - **`follow( value )` replaces the entry**, its mark kept : the panel moves
 *   to another row, and Back still closes it — not one step per row browsed.
 * - **`leave()` takes the parameter off the entry left behind**, the instant
 *   before a link of the panel opens another page : Back from that page never
 *   opens the panel again.
 * - `link( value )` : the full address of the panel, to copy or send ;
 *   `address( value )` : the same, from the path.
 *
 * Every write is said beforehand to the shell (`markInPlace` : no jump to the
 * top) and afterwards to the readers of the parameter (`notifyShallowParam`).
 * The mark is added to the entry's state, never in its place : the router's own
 * state stays. Nothing runs on the server.
 *
 * @module helpers/routes/createPanelEntry
 *
 * @param {string} param - The query parameter that carries the panel : `'item'` for `?item=42`.
 * @param {Object} [options]
 * @param {string} [options.mark] - The key marking an entry pushed by `open` ; `panelEntry:<param>` by default.
 *
 * @returns {{
 *   open    : ( value : string ) => void ,
 *   follow  : ( value : string ) => void ,
 *   close   : ( clear : ( value : string ) => void ) => void ,
 *   leave   : () => void ,
 *   link    : ( value : string ) => string ,
 *   address : ( value ?: string ) => string ,
 * }}
 *
 * @example
 * ```js
 * // books/panelEntry.js — once per parameter
 * import createPanelEntry from 'oihana-next-ui/helpers/routes/createPanelEntry' ;
 *
 * export const bookPanel = createPanelEntry( 'book' ) ;
 *
 * // a row of the list
 * <tr onClick={ () => bookPanel.open( book.id ) }>…</tr>
 *
 * // the panel
 * const [ book , setBook ] = useShallowParam( 'book' ) ;
 * <SidePanel open={ !!book } onClose={ () => bookPanel.close( setBook ) }>…</SidePanel>
 * ```
 */
const createPanelEntry = ( param , { mark = `panelEntry:${ param }` } = {} ) =>
{
    const address = value =>
    {
        if ( !inBrowser() )
        {
            return '' ;
        }

        const params = new URLSearchParams( window.location.search ) ;

        if ( value )
        {
            params.set( param , String( value ) ) ;
        }
        else
        {
            params.delete( param ) ;
        }

        const query = params.toString() ;

        return `${ window.location.pathname }${ query ? `?${ query }` : '' }${ window.location.hash }` ;
    } ;

    const link = value => ( !inBrowser() || !value ? '' : `${ window.location.origin }${ address( value ) }` ) ;

    const open = value =>
    {
        if ( !inBrowser() || !value )
        {
            return ;
        }

        const href = address( value ) ;

        markInPlace( href ) ;

        window.history.pushState( { ...window.history.state , [ mark ] : true } , '' , href ) ;

        notifyShallowParam( param ) ;
    } ;

    const follow = value =>
    {
        if ( !inBrowser() || !value )
        {
            return ;
        }

        const href = address( value ) ;

        markInPlace( href ) ;

        window.history.replaceState( window.history.state , '' , href ) ;

        notifyShallowParam( param ) ;
    } ;

    const close = clear =>
    {
        if ( !inBrowser() )
        {
            return ;
        }

        if ( window.history.state?.[ mark ] === true )
        {
            window.history.back() ;
            return ;
        }

        clear?.( '' ) ;
    } ;

    const leave = () =>
    {
        if ( !inBrowser() )
        {
            return ;
        }

        const href = address( '' ) ;

        if ( href === `${ window.location.pathname }${ window.location.search }${ window.location.hash }` )
        {
            return ;
        }

        window.history.replaceState( window.history.state , '' , href ) ;
    } ;

    return Object.freeze( { open , follow , close , leave , link , address } ) ;
} ;

export default createPanelEntry ;
