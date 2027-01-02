'use client' ;

/**
 * ChoiceTile — one answer drawn as a tile : its mark, its name, a sentence under
 * it, and a tick once it is chosen. A real radio or checkbox stands inside, out of
 * sight : the keyboard and a screen reader find what they know.
 *
 * For a few answers to be seen all at once. A group of them is a
 * {@link module:components/choices/ChoiceTiles} ; use the tile alone for a single
 * yes or no, or for a layout of your own. Radios then go in a `role="radiogroup"`
 * that has a name, and share their `name`.
 *
 * Nothing moves when it is chosen : the tick has its place while it is hidden, and the
 * name is thickened without taking more room.
 *
 * @module components/choices/ChoiceTile
 */

import { MdCheckCircle } from 'react-icons/md' ;

import getChoiceCardClasses , { CHOICE_CARD , CHOICE_CARD_HOVER } from '../../themes/components/choiceCard' ;
import cn                   from '../../themes/helpers/cn' ;

const CHECKBOX = 'checkbox' ;

/**
 * The layout of the tile. `relative` holds the hidden control : placed further out, it
 * would make a scrolling window taller, and reaching it would move the whole window.
 */
const LAYOUT = 'relative flex min-w-0 items-center gap-3 px-3 py-2' ;

/**
 * Takes the place of the shape of the choice card, whose `rounded-box` would stay beside any other
 * corner. Written this way, the corners give way to those of `className`, `rounded-box` included.
 */
const SHAPE = 'cursor-pointer rounded-(--radius-field) border transition-colors' ;

/** The border alone : a ground of its own would hide the one of `className`. */
const HOVER = 'hover:border-primary/40' ;

const FOCUS = 'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus contrasted:has-focus-visible:outline-3' ;

/**
 * 48 px high with the padding and the border of the tile. On the text, not on the tile : a tile
 * with a minimum of its own would be squeezed under its content in a column that scrolls.
 */
const TEXT = 'flex min-h-7.5 min-w-0 flex-1 flex-col justify-center gap-0.5 wrap-break-word' ;

/** Opaque, for the tile to stand out on the ground of a `FormZone`. */
const REST = 'border-base-300 bg-base-100' ;

/** The `primary` wash of the choice card, on `base-100` rather than on what is behind. */
const CHECKED = 'bg-[color-mix(in_oklab,var(--color-primary)_5%,var(--color-base-100))]' ;

/** As tall as the tile, for the whole tile to scroll into view when the keyboard reaches it. */
const CONTROL = 'sr-only inset-y-0 h-full scroll-mt-[calc(var(--focus-room-top,0px)+0.5rem)] scroll-mb-[calc(var(--focus-room-bottom,0px)+0.5rem)]' ;

/** A bold that does not widen the letters, as `font-semibold` does : a word would go to the next line. */
const BOLD = '[-webkit-text-stroke:0.035em_currentColor]' ;

/**
 * The icon above the name, the tick in the corner : on one line, a narrow tile has no room for the
 * name. In `rem`, like the texts : when they grow, the tile goes back to one line.
 */
const STACKED = '@2xs:flex-col @2xs:justify-center @2xs:gap-1 @2xs:text-center' ;

const STACKED_TICK = '@2xs:absolute @2xs:end-1.5 @2xs:top-1.5' ;

/**
 * @param {Object}          props
 * @param {boolean}         [props.checked=false]
 * @param {string}          [props.className] - Additional classes of the tile.
 * @param {boolean}         [props.disabled=false]
 * @param {React.ReactNode} [props.helper]    - A sentence under the name.
 * @param {boolean}         [props.invalid=false] - Tells a screen reader the answer is wrong. For a `checkbox` : a group of radios says it itself.
 * @param {React.ReactNode} props.label       - The name of the answer.
 * @param {React.ReactNode} [props.mark]      - An icon, a dot of colour, an image. Decorative : a screen reader does not read it.
 * @param {string}          [props.name]      - The name of the group, for a `radio`.
 * @param {( checked : boolean , event : React.ChangeEvent ) => void} [props.onChange]
 * @param {boolean}         [props.stacked=false] - The `mark` above the name, once what holds the tile is 288 px wide : an element with the class `@container`, such as a `ChoiceTiles` that is `stacked`.
 * @param {'checkbox'|'radio'} [props.type='checkbox']
 * @param {string|number}   [props.value]     - What a form sends.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <ChoiceTile
 *     checked  = { gift }
 *     helper   = "With a card of your own."
 *     label    = "Gift wrapping"
 *     mark     = { <MdCardGiftcard size={ 24 } /> }
 *     onChange = { setGift }
 * />
 * ```
 */
const ChoiceTile =
({
    checked  = false ,
    className ,
    disabled = false ,
    helper ,
    invalid  = false ,
    label ,
    mark ,
    name ,
    onChange ,
    stacked  = false ,
    type = CHECKBOX ,
    value ,
}) =>
(
    <label
        className = { getChoiceCardClasses
        ({
            after     : { [ CHOICE_CARD ] : false , [ CHOICE_CARD_HOVER ] : false } ,
            before    : { [ SHAPE ] : true } ,
            checked ,
            className : [ LAYOUT , FOCUS , checked ? CHECKED : REST , !checked && !disabled && HOVER , stacked && STACKED , className ] ,
            disabled ,
        }) }
    >

        <input
            aria-invalid = { ( invalid && type === CHECKBOX ) || undefined }
            checked      = { Boolean( checked ) }
            className    = { CONTROL }
            disabled     = { disabled }
            name         = { name }
            onChange     = { event => onChange?.( event.target.checked , event ) }
            type         = { type }
            value        = { value }
        />

        { mark && <span aria-hidden="true" className="flex shrink-0 items-center">{ mark }</span> }

        <span className={ TEXT }>

            <span className={ cn( 'text-sm' , checked && BOLD ) }>{ label }</span>

            { helper && <span className="text-xs text-muted">{ helper }</span> }

        </span>

        <MdCheckCircle aria-hidden="true" className={ cn( 'size-5 shrink-0 text-primary' , stacked && STACKED_TICK , !checked && 'opacity-0' ) } />

    </label>
) ;

ChoiceTile.displayName = 'ChoiceTile' ;

export default ChoiceTile ;
