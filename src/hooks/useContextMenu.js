'use client' ;

/**
 * The open state of a `ContextMenu` : where it opens, on what, and how.
 *
 * One menu serves many targets. Each target hands its own `payload` when it
 * opens the menu — the row, the card, the file it stands for — and the menu
 * draws the entries of that payload :
 *
 * ```jsx
 * const menu = useContextMenu() ;
 *
 * { rows.map( row => <tr key={ row.id } { ...menu.bind( row ) }>…</tr> ) }
 *
 * <ContextMenu { ...menu.props } items={ itemsOf( menu.payload ) } />
 * ```
 *
 * 🔑 **Where it opens.** At the pointer for a right click ; under the target,
 * aligned on its start, from the keyboard — the `ContextMenu` key, or
 * `Shift + F10`. Opened from the keyboard, the menu takes the focus on its
 * first entry, and gives it back to the target on `Escape`.
 *
 * 🔑 **What it leaves to the browser.**
 * - `Shift` + right click keeps the browser's own menu (`shiftForNative`).
 * - A finger is not heard (`touch`) : a long press usually means something
 *   else on a touch screen — a selection, a drag — and the browser fires
 *   `contextmenu` for it on some platforms.
 * - Nothing at all while `disabled`.
 *
 * In those cases `open` returns `false` and leaves the event alone. Otherwise
 * it stops the event — the browser's menu does not show, and a target nested
 * in another one wins over it.
 *
 * 🚨 **A target without entries must not open the menu**, or the right click
 * ends on nothing : check first, and the browser's menu stays.
 *
 * ```jsx
 * onContextMenu = { event => itemsOf( row ).length > 0 ? menu.open( event , row ) : event.stopPropagation() }
 * ```
 *
 * Stopping the event matters when the target sits in another one that opens
 * a menu too : without it, the outer menu opens in its place.
 *
 * 🔑 **The ground of a box.** `groundRef( { skip , payload } )` is a `ref` for
 * a box whose empty space opens the menu — the ground of a grid (« New
 * folder », « Upload »). It listens natively : the box is not a control, and
 * its tiles and rows keep their own menus through `skip`, a selector — a right
 * click on what matches it (`'a, button, [data-menu]'`) is left to that, or to
 * the browser. Give the hook `disabled` while the ground has no entry.
 *
 * ```jsx
 * const ground = useContextMenu( { disabled : groundItems.length === 0 } ) ;
 *
 * <div ref={ ground.groundRef( { skip : 'a, button, [data-tile]' } ) }>…tiles…</div>
 *
 * <ContextMenu { ...ground.props } items={ groundItems } />
 * ```
 *
 * @module hooks/useContextMenu
 *
 * @param {Object}  [options]
 * @param {boolean} [options.disabled=false]      - Nothing opens ; the browser's menu stays everywhere.
 * @param {boolean} [options.shiftForNative=true] - `Shift` + right click keeps the browser's menu.
 * @param {boolean} [options.touch=false]         - Open on a `contextmenu` fired by a finger too.
 *
 * @returns {{
 *   open    : ( event : Event , payload ?: * ) => boolean ,
 *   openAt  : ( point : { x : number , y : number } , payload ?: * , target ?: ?HTMLElement ) => void ,
 *   close   : () => void ,
 *   bind    : ( payload ?: * ) => { onContextMenu : Function , onKeyDown : Function } ,
 *   groundRef : ( options ?: { skip ?: string , payload ?: * } ) => Function ,
 *   isOpen  : boolean ,
 *   payload : * ,
 *   props   : { open : boolean , x : number , y : number , flipX : number , flipY : number , keyboard : boolean , target : ?HTMLElement , payload : * , onClose : Function } ,
 * }}
 *
 * @example
 * ```jsx
 * import ContextMenu    from 'oihana-next-ui/components/menus/ContextMenu' ;
 * import useContextMenu from 'oihana-next-ui/hooks/useContextMenu' ;
 *
 * const menu = useContextMenu() ;
 *
 * <div className="card" { ...menu.bind( card ) }>…</div>
 *
 * <ContextMenu
 *     { ...menu.props }
 *     items = {[
 *         { id : 'open'   , label : 'Open'   , onClick : () => show( menu.payload ) } ,
 *         { id : 'sep'    , type  : 'divider' } ,
 *         { id : 'remove' , label : 'Remove' , className : 'text-error' , onClick : () => remove( menu.payload ) } ,
 *     ]}
 * />
 * ```
 */

import { useCallback , useMemo , useRef , useState } from 'react' ;

/**
 * The keys that ask for a context menu from the keyboard.
 * @param {KeyboardEvent} event
 * @returns {boolean}
 */
const isContextMenuKey = event => event?.key === 'ContextMenu' || ( event?.shiftKey === true && event?.key === 'F10' ) ;

/**
 * Whether a `contextmenu` event comes from the keyboard : no pointer behind
 * it (`pointerType` empty), or no coordinates at all.
 * @param {Event} event
 * @returns {boolean}
 */
const fromKeyboard = event =>
{
    if ( event?.type === 'keydown' )
    {
        return true ;
    }

    if ( event?.pointerType === '' )
    {
        return true ;
    }

    return event?.clientX === 0 && event?.clientY === 0 ;
} ;

/**
 * Whether a `contextmenu` event comes from a finger.
 * @param {Event} event
 * @returns {boolean}
 */
const fromTouch = event => event?.pointerType === 'touch' || event?.sourceCapabilities?.firesTouchEvents === true ;

const useContextMenu = ( { disabled = false , shiftForNative = true , touch = false } = {} ) =>
{
    const [ state , setState ] = useState( null ) ;

    const close = useCallback( () => setState( null ) , [] ) ;

    const openAt = useCallback( ( point , payload = null , target = null ) =>
    {
        const x = point?.x ?? 0 ;
        const y = point?.y ?? 0 ;

        setState( { x , y , flipX : x , flipY : y , keyboard : false , payload , target } ) ;
    } , [] ) ;

    const open = useCallback( ( event , payload = null ) =>
    {
        if ( disabled || !event )
        {
            return false ;
        }

        const native = event.nativeEvent ?? event ;

        if ( !touch && fromTouch( native ) )
        {
            return false ;
        }

        const keyboard = fromKeyboard( native ) ;

        if ( shiftForNative && event.shiftKey === true && !keyboard )
        {
            return false ;
        }

        event.preventDefault() ;
        event.stopPropagation() ;

        const target = event.currentTarget instanceof Element ? event.currentTarget : null ;

        if ( keyboard && target )
        {
            const box = target.getBoundingClientRect() ;

            setState( { x : box.left , y : box.bottom , flipX : box.right , flipY : box.top , keyboard : true , payload , target } ) ;
            return true ;
        }

        const x = native.clientX ?? 0 ;
        const y = native.clientY ?? 0 ;

        setState( { x , y , flipX : x , flipY : y , keyboard , payload , target } ) ;

        return true ;
    } , [ disabled , shiftForNative , touch ] ) ;

    const bind = useCallback( ( payload = null ) => (
    {
        onContextMenu : event => open( event , payload ) ,
        onKeyDown     : event =>
        {
            if ( isContextMenuKey( event ) )
            {
                open( event , payload ) ;
            }
        } ,
    } ) , [ open ] ) ;

    // The ground's listener reads the latest `open` : its ref stays the same
    // from one render to the next, the listener is not set again for each.
    const openLatest = useRef( open ) ;

    openLatest.current = open ;

    const grounds = useRef( new Map() ) ;

    const groundRef = useCallback( ( { skip = null , payload = null } = {} ) =>
    {
        const id = skip ?? '' ;

        let ground = grounds.current.get( id ) ;

        if ( !ground )
        {
            ground = { payload } ;

            ground.ref = node =>
            {
                if ( !node )
                {
                    return ;
                }

                const listen = event =>
                {
                    const hit = skip ? event.target?.closest?.( skip ) : null ;

                    if ( hit && hit !== node && node.contains( hit ) )
                    {
                        return ;
                    }

                    openLatest.current( event , ground.payload ) ;
                } ;

                node.addEventListener( 'contextmenu' , listen ) ;

                return () => node.removeEventListener( 'contextmenu' , listen ) ;
            } ;

            grounds.current.set( id , ground ) ;
        }

        ground.payload = payload ;

        return ground.ref ;
    } , [] ) ;

    const props = useMemo( () => (
    {
        open     : state !== null ,
        x        : state?.x ?? 0 ,
        y        : state?.y ?? 0 ,
        flipX    : state?.flipX ?? 0 ,
        flipY    : state?.flipY ?? 0 ,
        keyboard : state?.keyboard === true ,
        target   : state?.target ?? null ,
        payload  : state?.payload ?? null ,
        onClose  : close ,
    } ) , [ state , close ] ) ;

    return { open , openAt , close , bind , groundRef , isOpen : state !== null , payload : state?.payload ?? null , props } ;
} ;

export default useContextMenu ;
