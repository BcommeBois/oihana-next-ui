'use client' ;

/**
 * A bubble anchored to a place on the map.
 *
 * @module components/maps/MapPopup
 */

import { useEffect , useRef , useState } from 'react' ;

import { MdClose } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import { withoutPointFields } from '../../helpers/geo/pointFields' ;

import focusFirst from '../../helpers/keyboard/focusFirst' ;

import cn    from '../../themes/helpers/cn' ;
import toRem from '../../themes/helpers/toRem' ;

import { getMapPopupClassNames } from '../../themes/components/map' ;
import getButtonClassNames from '../../themes/components/button' ;

import { Popup } from './engine' ;

/** MapLibre caps a popup at 240px, which is narrow for anything but a sentence. */
const DEFAULT_MAX_WIDTH = 320 ;

/** Enough to clear a marker of the usual size without floating away from it. */
const DEFAULT_OFFSET = 14 ;

/**
 * Spreads one distance over the eight anchors.
 *
 * **A single offset is the wrong shape for this.** MapLibre applies it as
 * given, whatever side the bubble ends up on — so `[ 0 , -12 ]` lifts a bubble
 * that hangs *below* the point straight onto the marker it was meant to clear.
 * The direction has to follow the anchor, and « away from the point » is the
 * only thing a caller actually means.
 *
 * The sign reads off the anchor : the anchor names the bubble's own edge that
 * touches the point, so `top` extends downwards and must be pushed down.
 *
 * @param {number} distance - Pixels between the point and the bubble.
 * @returns {Object} An offset per anchor, as the engine wants it.
 */
export const spreadOffset = ( distance ) => ({
    'bottom'       : [ 0 , -distance ] ,
    'bottom-left'  : [ distance , -distance ] ,
    'bottom-right' : [ -distance , -distance ] ,
    'center'       : [ 0 , 0 ] ,
    'left'         : [ distance , 0 ] ,
    'right'        : [ -distance , 0 ] ,
    'top'          : [ 0 , distance ] ,
    'top-left'     : [ distance , distance ] ,
    'top-right'    : [ -distance , distance ] ,
}) ;

/**
 * A bubble that belongs to the map rather than to the page.
 *
 * **It is anchored to coordinates, not to an element.** That is the whole
 * difference with `Popover`, which follows a DOM node : during a pan the marker
 * moves continuously, and only the engine can keep a bubble glued to its
 * ground. `Modal` answers a different question again — this one says « what is
 * this point », a modal says « let us work on it ».
 *
 * **Anything goes inside.** A `Card`, a `Button`, an image, a sentence. The
 * engine's own padding is removed so the content decides its own, which is what
 * lets a `Card` sit in it without a frame inside a frame.
 *
 * **It takes the keyboard, and gives it back.** The focus goes into the bubble as
 * it opens, the page staying where it is — the engine's own focus scrolls it to a
 * bubble that may still be out of the frame. Closed from there, the focus returns
 * to the marker or the row of a list it was opened from.
 *
 * **The close button is ours**, not the engine's : same cross, same accessible
 * name and same behaviour as `Modal` and `Popover`, rather than a third one
 * that looks almost like them.
 *
 * @param {Object} props
 * @param {string} [props.anchor] - Which side hangs from the point — `top`, `bottom`, `left`, `right`, and the corners. Chosen by the engine when omitted.
 * @param {React.ReactNode} props.children - What the bubble holds.
 * @param {string} [props.className] - Classes on the bubble.
 * @param {boolean} [props.closeOnClick=true] - Close when the map is clicked elsewhere.
 * @param {boolean} [props.closeOnMove=false] - Close as soon as the map moves.
 * @param {string} [props.closeLabel] - Name of the cross. Defaults to the i18n `close` key read at `path`.
 * @param {string} [props.contentClassName] - Classes on the inner box.
 * @param {boolean} [props.focusAfterOpen=true] - Move the focus into the bubble as it opens.
 * @param {number} props.latitude - Latitude in WGS 84.
 * @param {number} props.longitude - Longitude in WGS 84.
 * @param {string|number} [props.maxWidth=320] - Ceiling on the bubble's width. A number is in pixels for texts at 100 %, and grows with them.
 * @param {number|number[]|Object} [props.offset=14] - Distance from the point, in pixels. A number is spread over the eight anchors so the bubble always moves *away* ; an array or an object is handed to the engine as is.
 * @param {Function} [props.onClose] - Called when the bubble closes, however it closed.
 * @param {string} [props.path='components.alert'] - i18n path the close label is read from.
 * @param {boolean} [props.showCloseButton=true] - Draw the cross.
 *
 * @example
 * ```jsx
 * <Map { ...centre } mapStyle={ style }>
 *     <MapMarker { ...point } onClick={ () => setOpen( site ) } />
 *
 *     { open && (
 *         <MapPopup { ...fromSchema( open ) } onClose={ () => setOpen( null ) }>
 *             <Card>…</Card>
 *         </MapPopup>
 *     ) }
 * </Map>
 * ```
 */
const MapPopup =
({
    anchor ,
    children ,
    className ,
    closeLabel ,
    closeOnClick = true ,
    closeOnMove = false ,
    contentClassName ,
    focusAfterOpen = true ,
    latitude ,
    longitude ,
    maxWidth = DEFAULT_MAX_WIDTH ,
    offset = DEFAULT_OFFSET ,
    onClose ,
    path = 'components.alert' ,
    showCloseButton = true ,
    ...rest
}) =>
{
    // The same key `Alert` reads : one cross, one name, one translation.
    const { close : closeFromI18n = 'Close' } = useI18n( path , NO_LOCALE , false ) ;

    const closeText = closeLabel ?? closeFromI18n ;

    const contentRef = useRef( null ) ;

    const [ opener ] = useState( () => globalThis.document?.activeElement ?? null ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: `focusAfterOpen` counts as the bubble opens, and only then
    useEffect( () =>
    {
        if ( focusAfterOpen )
        {
            focusFirst( contentRef.current ) ;
        }

        return () =>
        {
            const { activeElement , body } = document ;

            // Lost with the bubble : anywhere else, the reader has already moved on.
            if ( ( !activeElement || activeElement === body ) && opener?.isConnected && opener !== body )
            {
                opener.focus( { preventScroll : true } ) ;
            }
        } ;
    }
    , [ opener ] ) ;

    if ( !Number.isFinite( latitude ) || !Number.isFinite( longitude ) )
    {
        return null ;
    }

    return (
        <Popup
            anchor       = { anchor }
            className    = { getMapPopupClassNames({ className }) }
            closeButton  = { false }
            closeOnClick = { closeOnClick }
            closeOnMove  = { closeOnMove }
            latitude     = { latitude }
            longitude    = { longitude }
            maxWidth     = { toRem( maxWidth ) }
            offset       = { typeof offset === 'number' ? spreadOffset( offset ) : offset }
            onClose      = { onClose }
            { ...withoutPointFields( rest ) }
            focusAfterOpen = { false }
        >
            <div className={ cn( 'relative' , contentClassName ) } ref={ contentRef }>
                {
                    showCloseButton && onClose && (
                        <button
                            aria-label = { closeText }
                            className  = { getButtonClassNames({
                                beforeClassName : 'absolute end-1 top-1 z-10 shrink-0 text-current hover:bg-current/10' ,
                                shape           : 'circle' ,
                                size            : 'xs' ,
                                style           : 'ghost' ,
                            })}
                            onClick    = { onClose }
                            title      = { closeText }
                            type       = "button"
                        >
                            <MdClose aria-hidden="true" className="size-4" />
                        </button>
                    )
                }

                { children }
            </div>
        </Popup>
    ) ;
} ;

MapPopup.displayName = 'MapPopup' ;

export default MapPopup ;
