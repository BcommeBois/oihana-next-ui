import { useLayoutEffect , useRef } from 'react' ;

import { LINE_HEIGHT , TEXT_RATIO , outlineOn } from '../../../helpers/images/annotations/annotationShapes' ;
import { TEXT_WEIGHT }                          from '../../../helpers/images/annotations/drawAnnotations' ;

/** Under that, an iPhone zooms into the page when a field takes the focus. @type {number} */
const LEAST_FONT = 16 ;

/**
 * The field a text is typed in, where it will be and as large.
 *
 * @module components/media/annotator/TextEditor
 *
 * @param {Object} props
 * @param {Object} props.annotation
 * @param {{ height : number , width : number }} props.box - The text, in pixels of the image.
 * @param {string} props.label
 * @param {Function} props.onChange
 * @param {Function} props.onEnd - `( byKey ) => void`.
 * @param {{ scale : number , x : number , y : number }} props.view
 */
const TextEditor = ( { annotation , box , label , onChange , onEnd , view } ) =>
{
    const { color , size , text } = annotation ;

    const field = useRef( null ) ;

    useLayoutEffect( () =>
    {
        const node = field.current ;

        node.focus( { preventScroll : true } ) ;
        node.setSelectionRange( node.value.length , node.value.length ) ;
    }
    , [] ) ;

    const height = size * TEXT_RATIO * view.scale ;
    const font   = Math.max( LEAST_FONT , height ) ;
    const shrink = height / font ;

    return (
        <textarea
            aria-label = { label }
            className  = "absolute top-0 left-0 z-10 origin-top-left resize-none overflow-hidden rounded-xs p-0 whitespace-pre outline-2 outline-offset-4 outline-[#0a84ff] outline-dashed select-text"
            dir        = "ltr"
            // Not when another window is taken : it is still the field of this one.
            onBlur     = { ( { target } ) => document.activeElement !== target && onEnd( false ) }
            onChange   = { event => onChange( event.target.value ) }
            onKeyDown  = { event =>
            {
                // The letters are for the text, and Escape for it alone : not for the dialog.
                event.stopPropagation() ;

                if ( event.key === 'Escape' && !event.nativeEvent.isComposing )
                {
                    event.preventDefault() ;
                    onEnd( true ) ;
                }
            } }
            ref        = { field }
            rows       = { 1 }
            spellCheck = { false }
            style      = { {
                backgroundColor : `color-mix( in srgb , ${ outlineOn( color ) } 75% , transparent )` ,
                color ,
                fontSize        : font ,
                fontWeight      : TEXT_WEIGHT ,
                height          : box.height * view.scale / shrink ,
                // The image knows no other.
                letterSpacing   : 'normal' ,
                lineHeight      : LINE_HEIGHT ,
                transform       : `translate( ${ view.x + annotation.x * view.scale }px , ${ view.y + annotation.y * view.scale }px ) scale( ${ shrink } )` ,
                // Room for the letter being typed.
                width           : box.width * view.scale / shrink + font ,
                wordSpacing     : 'normal' ,
            } }
            value      = { text }
            wrap       = "off"
        />
    ) ;
} ;

TextEditor.displayName = 'TextEditor' ;

export default TextEditor ;
