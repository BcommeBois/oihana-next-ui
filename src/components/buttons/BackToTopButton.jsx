'use client' ;

import { useState } from 'react' ;

import { MdArrowUpward } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useFarFromTop from '../../hooks/useFarFromTop' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

/** It rises as it fades in, and leaves the same way. For a reader who asked for less motion, it only fades. */
const MOTION = 'transition duration-300 ease-out inert:opacity-0 motion-safe:inert:translate-y-4 print:hidden' ;

/** Seen on any theme : `neutral` may be the colour of the page. A `style` draws its own. */
const EDGE = 'border-base-content/70' ;

/** Wide enough for a finger. */
const TOUCH = 'pointer-coarse:min-h-11 pointer-coarse:min-w-11' ;

/**
 * Goes back to the top of a long page. It shows once the reader is far enough down
 * for it to help, and leaves once they are back above that place.
 *
 * Hidden, it is out of reach of the mouse, the keyboard and a screen reader, and
 * keeps its room : it never lands on what ends the page. It does not leave while it
 * has the focus : the keyboard would start the page again.
 *
 * A click takes the focus to the main title of the page, or to `focusRef`.
 *
 * It says nothing of its place : `className` holds it, `sticky` in a corner, last in
 * the column that scrolls. Everything else goes to the `Button` : `tooltipPosition` for one,
 * `left` by default, to change where the page reads from right to left.
 *
 * In an application drawn with `rootClassName`, put it after that box, not in it : on a
 * phone the box scrolls sideways, and nothing sticks in a box that scrolls.
 *
 * {@link module:hooks/useFarFromTop} does the same without a button.
 *
 * @module components/buttons/BackToTopButton
 *
 * @param {Object} props
 * @param {string} [props.className] - Its place.
 * @param {import('../../themes/components/button').ButtonColorValue} [props.color='neutral'] - Button color.
 * @param {number} [props.distance=1.5] - How far down it shows, in heights of what scrolls.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.focusRef] - What takes the focus at the top : the first `h1` by default, or what scrolls.
 * @param {React.ElementType} [props.icon] - Icon component.
 * @param {string} [props.label] - Its text. The one of `path` by default, « Back to top ».
 * @param {Function} [props.onClick] - Called on a click, before the page scrolls.
 * @param {string} [props.path='components.buttons.backToTop'] - i18n path of the text.
 * @param {string} [props.scrollClassName='drawer-content'] - Class of what scrolls, without a `scrollRef` ; the page when there is none.
 * @param {React.RefObject<HTMLElement>|HTMLElement} [props.scrollRef] - What scrolls.
 * @param {boolean} [props.showLabel=true] - Shows the text beside the icon. Without it, the text is in the tooltip, and still read aloud.
 * @param {import('../../themes/components/button').ButtonSize} [props.size='sm'] - Button size. At least 44 px for a finger.
 * @param {import('../../themes/components/button').ButtonStyle} [props.style] - Button style : `soft` for a lighter ground.
 *
 * @returns {?React.ReactElement}
 *
 * @example
 * ```jsx
 * <main className="flex flex-col">
 *     <h1>Articles</h1>
 *     …
 *     <BackToTopButton className="sticky bottom-6 z-10 self-end" />
 * </main>
 * ```
 */
const BackToTopButton =
({
    className ,
    color = 'neutral' ,
    distance ,
    focusRef ,
    icon = MdArrowUpward ,
    label ,
    onClick ,
    path = 'components.buttons.backToTop' ,
    scrollClassName ,
    scrollRef ,
    showLabel = true ,
    size = 'sm' ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { isFar , isLong , scrollToTop } = useFarFromTop( { distance , scrollClassName , scrollRef } ) ;

    const [ focused , setFocused ] = useState( false ) ;

    if ( !isLong && !focused )
    {
        return null ;
    }

    const text = label ?? labels.label ?? 'Back to top' ;

    // The window may lose the focus and give it back : the button still has its own.
    const handleBlur = ( { target } ) => setFocused( document.activeElement === target ) ;

    const handleClick = event =>
    {
        onClick?.( event ) ;
        scrollToTop( focusRef ) ;
    } ;

    return (
        // biome-ignore lint/a11y/noStaticElementInteractions: it follows the focus of the button.
        <div className={ cn( MOTION , className ) } inert={ !isFar && !focused } onBlur={ handleBlur } onFocus={ () => setFocused( true ) }>
            <Button
                className       = { cn( TOUCH , 'rounded-full shadow-lg' , !rest.style && EDGE ) }
                color           = { color }
                icon            = { icon }
                onClick         = { handleClick }
                shape           = { showLabel ? undefined : 'circle' }
                size            = { size }
                title           = { showLabel ? undefined : text }
                tooltip         = { showLabel ? undefined : text }
                tooltipPosition = "left"
                { ...rest }
            >
                { showLabel ? text : null }
            </Button>
        </div>
    ) ;
} ;

BackToTopButton.displayName = 'BackToTopButton' ;

export default BackToTopButton ;
