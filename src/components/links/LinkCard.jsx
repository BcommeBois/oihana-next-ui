'use client' ;

/**
 * LinkCard — the card of one item in a list, which is a link when there is
 * somewhere to go.
 *
 * Two shapes, chosen by `display`, so one collection can be read three ways
 * without its items being written twice :
 *
 *  - **`flex`** — a row : a rectangular thumbnail on the left, full row height,
 *    the title and its trimmings on the right, actions at the far end ;
 *  - **`grid`, `masonry`, or nothing** — a card : the cover image on top, the
 *    body underneath, actions in `card-actions`.
 *
 * 🔑 **It takes an `href`, already resolved.** Turning a record into an address
 * is the application's business — its API, its routes, its identifiers — and a
 * card that went looking for one would drag all of it into the library. No
 * `href` means no link : the very same card is rendered as a `<div>`.
 *
 * ⚠️ **`navigable={ false }` is how a forbidden destination is said**, rather
 * than a callback returning nothing. A reader without the right to open a
 * record still sees it, without the pointer, the hover and the underlined
 * promise — and a caller that has to know whether the card links reads a
 * boolean instead of comparing a function to a sentinel.
 *
 * Slots, from the outside in : `top` (over the body, replacing the cover),
 * `left` (replacing the thumbnail), `before` and `after` around the title,
 * `right` for the actions, `cornerTopRight` pinned to the card's own corner —
 * scoped to the card, so it never floats over the page's own furniture.
 *
 * **`narrow` gives the row a second shape, under `sm`.** A small square
 * thumbnail beside the title and its `subtitle`, then `middle` across the whole
 * width, then a last line : `start` on the left, `end` and the actions on the
 * right. The choice is made in CSS, so the server and the browser agree.
 *
 *  - The title, the link, the image and `right` are in the page once, and CSS
 *    moves them. An action is therefore never written twice.
 *  - `left`, `before`, `after` and what is laid over the image are hidden there.
 *  - A part of `right` that has no place on a narrow screen carries
 *    `max-sm:hidden` ; `rightClassName="max-sm:hidden"` hides all of it.
 *  - An image hidden in one shape, because of `thumb` or `left`, is fetched
 *    there all the same with `priority`, and only then.
 *
 * @module components/links/LinkCard
 *
 * @example
 * ```jsx
 * <LinkCard
 *     display  = "flex"
 *     href     = "/articles/42"
 *     imageUrl = { article.image }
 *     title    = { article.title }
 *     after    = { <span className="text-xs text-muted">{ article.date }</span> }
 * />
 *
 * // A second shape under `sm` : the menu moves down, beside the amount
 * <LinkCard
 *     display = "flex"
 *     after   = { <Period value={ booking } /> }
 *     href    = "/bookings/42"
 *     narrow  = { { end : booking.price , middle : <Tags /> , start : <Period value={ booking } /> , subtitle : booking.room } }
 *     right   = { <BookingMenu /> }
 *     title   = { booking.name }
 * />
 *
 * // Visible, but not to be opened
 * <LinkCard navigable={ false } title="Restricted" />
 * ```
 */

import Link from 'next/link' ;

import Picture from '../images/Picture' ;

import { FLEX } from '../layouts/Layout' ;

import SlideDown from '../../motions/SlideDown' ;

import cn from '../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

/**
 * @typedef {import('../layouts/Layout').LayoutDisplay} LayoutDisplay
 */

/**
 * What the browser is told to fetch for a row's thumbnail.
 * @type {string}
 */
export const FLEX_IMAGE_SIZES = '(max-width: 768px) 80px, (max-width: 1280px) 100px, 120px' ;

/**
 * What the browser is told to fetch for a card's cover.
 * @type {string}
 */
export const GRID_IMAGE_SIZES = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, (max-width: 1536px) 33vw, 25vw' ;

/**
 * The second shape of a row, under `sm`.
 *
 * @typedef {Object} LinkCardNarrow
 * @property {React.ReactNode} [end]            - Last line, on the right, before the actions of `right`.
 * @property {React.ReactNode} [middle]         - Between the title and the last line, across the whole width.
 * @property {React.ReactNode} [start]          - Last line, on the left.
 * @property {React.ReactNode} [subtitle]       - Under the title.
 * @property {React.ReactNode} [thumb]          - The thumbnail ; the card's image by default.
 * @property {string}          [thumbClassName] - The size of the thumbnail, `size-10` by default. Anything but a size is written with `max-sm:`.
 */

/**
 * Keeps a node out of the narrow shape, without a box of its own in the row.
 * @type {string}
 */
const WIDE_ONLY = 'max-sm:hidden sm:contents' ;

/**
 * Buttons of 40 px fit in a line of 32 : the negative margins take the rest.
 * @type {string}
 */
const NARROW_ACTIONS = 'max-sm:row-start-3 max-sm:ml-2 max-sm:-mb-1 max-sm:min-h-10 max-sm:self-center max-sm:empty:hidden' ;

/**
 * Brings the icon of a last square button to the edge of the text : its inset
 * depends on the size of the button. A menu keeps its panel after its trigger.
 * @type {string}
 */
const NARROW_ICON_EDGE = 'max-sm:[--icon-inset:0.5rem] max-sm:has-[.btn-sm]:[--icon-inset:0.375rem] max-sm:has-[>:is(.btn-square,.btn-circle):last-child,>:last-child_:is(.btn-square,.btn-circle):last-child,>.dropdown:last-child>:is(.btn-square,.btn-circle)]:-mr-(--icon-inset)' ;

/**
 * @param {Object}            [props]
 * @param {string}            [props.accentColor]           - A thin band in an arbitrary colour : under the cover, or between the thumbnail and the body. Applied as an inline style — never a class built at runtime.
 * @param {React.ReactNode}   [props.after]                 - Inside the body, after the title.
 * @param {boolean}           [props.animated=true]         - Wraps the card in `MotionComponent`.
 * @param {React.ReactNode}   [props.before]                - Inside the body, before the title.
 * @param {string}            [props.bodyClassName]         - Class names for the card body.
 * @param {string}            [props.className]             - Class names for the card root.
 * @param {React.ReactNode}   [props.cornerTopRight]        - Pinned to the card's top-right corner, scoped to the card.
 * @param {string}            [props.coverClassName]        - Class names for the cover figure.
 * @param {boolean}           [props.coverGradient=false]   - Fades the bottom of the cover, for depth.
 * @param {string}            [props.defaultImageUrl]       - Used when `imageUrl` is empty.
 * @param {boolean}           [props.disabled]              - Greyed out and inert.
 * @param {string}            [props.disabledClassName='opacity-60'] - Class applied when disabled.
 * @param {LayoutDisplay}     [props.display]               - `flex` for a row, anything else for a card.
 * @param {string}            [props.href]                  - Where the card goes. Absent : no link.
 * @param {string}            [props.imageAlt]              - Alternative text ; the title by default.
 * @param {React.ReactNode}   [props.imageBottomLeft]       - Overlaid in the image's bottom-left corner.
 * @param {React.ReactNode}   [props.imageBottomRight]      - Overlaid in the image's bottom-right corner.
 * @param {boolean}           [props.imageFade=false]       - Fade the image in when it arrives, without any loader. See `Picture`.
 * @param {string}            [props.imageSizes]            - `sizes` of the image ; a default per shape.
 * @param {React.ReactNode}   [props.imageTopLeft]          - Overlaid in the image's top-left corner.
 * @param {React.ReactNode}   [props.imageTopRight]         - Overlaid in the image's top-right corner.
 * @param {string}            [props.imageUrl]              - The thumbnail (`flex`) or the cover.
 * @param {boolean}           [props.lazyMount]             - Mounts the image only once it is near the viewport. Ignored with `priority`.
 * @param {React.ReactNode}   [props.left]                  - Replaces the automatic thumbnail.
 * @param {string}            [props.leftClassName]         - Class names for the thumbnail's container.
 * @param {React.ElementType} [props.MotionComponent]       - The motion wrapper ; `SlideDown` by default.
 * @param {Object}            [props.motionOptions]         - Props forwarded to the motion wrapper.
 * @param {LinkCardNarrow}    [props.narrow=null]           - A second shape for a row, under `sm`. Without effect on a card.
 * @param {boolean}           [props.navigable=true]        - `false` renders the card without its link, `href` or not.
 * @param {boolean}           [props.priority]              - Loads the image eagerly, for the largest paint.
 * @param {React.ReactNode}   [props.right]                 - The actions.
 * @param {string}            [props.rightClassName]        - Class names for the actions' container.
 * @param {React.ReactNode}   [props.title]                 - The title. A title, not a record to read one from.
 * @param {string}            [props.titleClassName]        - REPLACES the title's default cut : one line, two from 150 % of text size.
 * @param {string}            [props.titleExtraClassName]   - Appended to the title's classes, whatever `titleClassName` does.
 * @param {React.ReactNode}   [props.top]                   - Replaces the automatic cover.
 *
 * @returns {React.ReactElement}
 */
const LinkCard =
({
    accentColor ,
    after ,
    animated          = true ,
    before ,
    bodyClassName ,
    className ,
    cornerTopRight ,
    coverClassName ,
    coverGradient     = false ,
    defaultImageUrl ,
    disabled ,
    disabledClassName = 'opacity-60' ,
    display ,
    href ,
    imageAlt ,
    imageBottomLeft ,
    imageBottomRight ,
    imageFade = false ,
    imageSizes ,
    imageTopLeft ,
    imageTopRight ,
    imageUrl ,
    lazyMount ,
    left ,
    leftClassName ,
    MotionComponent   = SlideDown ,
    motionOptions ,
    narrow            = null ,
    navigable         = true ,
    priority ,
    right ,
    rightClassName ,
    title ,
    titleClassName ,
    titleExtraClassName ,
    top ,
} = {}) =>
{
    const uri = navigable && href ? href : null ;

    // -------- Image — a priority image is never deferred

    const resolvedLazyMount = priority ? false : lazyMount ;
    const resolvedLoading   = priority ? 'eager' : 'lazy' ;
    const hasImage          = !!( imageUrl || defaultImageUrl ) ;
    const resolvedImageAlt  = imageAlt ?? ( typeof title === 'string' ? title : '' ) ;

    // -------- Disabled

    const disabledClassNames = disabled && cn( disabledClassName , 'pointer-events-none' ) ;

    // -------- Title — `titleClassName` REPLACES the default truncation

    const titleClassNames = cn
    (
        'text-base font-medium transition-colors duration-200' ,
        titleClassName ?? TRUNCATE_NAME ,
        uri && 'group-hover:text-primary' ,
        titleExtraClassName ,
    ) ;

    // -------- The row — a thumbnail on the left, the body on the right

    if ( display === FLEX )
    {
        const { end , middle , start , subtitle , thumb , thumbClassName } = narrow ?? {} ;

        // The image takes the place of the narrow thumbnail, unless one is given
        const hasSquare = !!narrow && !thumb && hasImage ;
        const hasThumb  = !!narrow && ( !!thumb || hasImage ) ;

        const wideOnly = node => narrow && node ? <div className={ WIDE_ONLY }>{ node }</div> : node ;

        // Rectangular and stretched to the row's height, narrow on a phone so
        // the body keeps room for the title, wider on a desktop. Skipped when
        // the caller fills the `left` slot itself.
        //
        // With `narrow`, the same image is a small square under `sm`, `left` or not.
        const image = ( hasSquare || ( !left && hasImage ) ) &&
        (
            <div className={ hasSquare
                ? cn( 'relative shrink-0 overflow-hidden size-10 max-sm:rounded-lg' , thumbClassName , 'sm:h-full sm:w-24' )
                : 'relative h-full w-16 shrink-0 overflow-hidden sm:w-24' }
            >
                <Picture
                    alt            = { resolvedImageAlt }
                    bottomLeft     = { wideOnly( imageBottomLeft ) }
                    bottomRight    = { wideOnly( imageBottomRight ) }
                    fade           = { imageFade }
                    fill           = { true }
                    imageClassName = "object-cover"
                    lazyMount      = { resolvedLazyMount }
                    loading        = { resolvedLoading }
                    priority       = { priority }
                    sizes          = { imageSizes ?? FLEX_IMAGE_SIZES }
                    src            = { imageUrl ?? defaultImageUrl }
                    topLeft        = { wideOnly( imageTopLeft ) }
                    topRight       = { wideOnly( imageTopRight ) }
                />
            </div>
        ) ;

        const cardClassNames = cn
        (
            'group card card-side relative bg-base-200 shadow-sm overflow-hidden' ,
            // Nothing touches the edges any more : the tooltips of the last line may leave the card
            narrow && 'max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] max-sm:p-3 max-sm:overflow-visible' ,
            uri && 'cursor-pointer transition-[transform,box-shadow] duration-300 ease-out hover:bg-base-300 hover:shadow-md' ,
            disabledClassNames ,
            className ,
        ) ;

        // Top margins of the last line : less without a middle, and 4 px less beside `min-h-10`
        const startGap   = middle ? 'mt-3' : 'mt-1.5' ;
        const actionsGap = middle ? 'max-sm:mt-2' : 'max-sm:mt-0.5' ;

        const cardContent =
        (
            <>
                { thumb &&
                    <div className={ cn( 'col-start-1 row-start-1 flex size-10 shrink-0 items-center justify-center self-start overflow-hidden rounded-lg' , thumbClassName , 'sm:hidden' ) }>
                        { thumb }
                    </div>
                }

                {/* Beside `left`, the image is there for the narrow shape alone */}
                { left && image &&
                    <div className="col-start-1 row-start-1 self-start sm:hidden">
                        { image }
                    </div>
                }

                {/* Stretched, so the image fills the row's height without a gap */}
                { ( left || image ) &&
                    <div className={ cn
                    (
                        'flex-none self-stretch' ,
                        narrow && ( left || thumb ? 'max-sm:hidden' : 'max-sm:col-start-1 max-sm:row-start-1 max-sm:m-0 max-sm:w-auto max-sm:self-start max-sm:p-0' ) ,
                        leftClassName ,
                    ) }>
                        { left ?? image }
                    </div>
                }

                { accentColor && ( left || image ) &&
                    <div
                        aria-hidden = "true"
                        className   = { cn( 'w-1 shrink-0 self-stretch' , narrow && 'max-sm:hidden' ) }
                        style       = { { backgroundColor : accentColor } }
                    />
                }

                {/* Under `sm`, the band runs along the card's own edge and follows its corners */}
                { accentColor && narrow && ( left || hasThumb ) &&
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] sm:hidden">
                        <div className="h-full w-1" style={ { backgroundColor : accentColor } } />
                    </div>
                }

                <div className={ cn
                (
                    'card-body min-w-0 gap-0.5 p-3!' ,
                    narrow && 'max-sm:row-start-1 max-sm:self-center max-sm:p-0! max-sm:wrap-anywhere' ,
                    narrow && ( hasThumb ? 'max-sm:col-[2/-1] max-sm:ml-3' : 'max-sm:col-span-full' ) ,
                    bodyClassName ,
                ) }>

                    { wideOnly( before ) }

                    <span className={ titleClassNames }>{ title }</span>

                    { subtitle && <div className="text-sm text-muted sm:hidden">{ subtitle }</div> }

                    { wideOnly( after ) }

                </div>

                { middle &&
                    <div className="col-span-full row-start-2 mt-3 min-w-0 text-sm wrap-anywhere empty:hidden sm:hidden">{ middle }</div>
                }

                { start &&
                    <div className={ cn( 'col-[1/3] row-start-3 flex min-h-8 min-w-0 items-center self-center text-sm wrap-anywhere empty:hidden sm:hidden' , startGap ) }>
                        { start }
                    </div>
                }

                { end &&
                    <div className={ cn( 'col-start-3 flex items-center text-sm sm:hidden' , NARROW_ACTIONS , actionsGap , !right && NARROW_ICON_EDGE ) }>
                        { end }
                    </div>
                }

                { right &&
                    <div className={ cn
                    (
                        'flex shrink-0 items-center pr-3' ,
                        narrow && [ NARROW_ACTIONS , NARROW_ICON_EDGE , actionsGap , 'max-sm:col-start-4 max-sm:flex-row max-sm:items-center max-sm:pr-0' ] ,
                        rightClassName ,
                    ) }>
                        { right }
                    </div>
                }

                { cornerTopRight &&
                    <div className="absolute right-2 top-2 flex">{ cornerTopRight }</div>
                }
            </>
        ) ;

        const element = uri
            ? <Link className={ cardClassNames } href={ uri }>{ cardContent }</Link>
            : <div className={ cardClassNames }>{ cardContent }</div> ;

        return animated && MotionComponent
            ? <MotionComponent { ...motionOptions }>{ element }</MotionComponent>
            : element ;
    }

    // -------- The card — a cover on top, the body underneath

    const coverImage = !top && hasImage &&
    (
        <figure className={ cn( 'relative h-40 w-full overflow-hidden' , coverClassName ) }>
            <Picture
                alt            = { resolvedImageAlt }
                bottomLeft     = { imageBottomLeft }
                bottomRight    = { imageBottomRight }
                fade           = { imageFade }
                fill           = { true }
                imageClassName = "object-cover"
                lazyMount      = { resolvedLazyMount }
                loading        = { resolvedLoading }
                priority       = { priority }
                sizes          = { imageSizes ?? GRID_IMAGE_SIZES }
                src            = { imageUrl ?? defaultImageUrl }
                topLeft        = { imageTopLeft }
                topRight       = { imageTopRight }
            />

            { coverGradient &&
                <span
                    aria-hidden = "true"
                    className   = "pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/15 to-transparent"
                />
            }

            { accentColor &&
                <span
                    aria-hidden = "true"
                    className   = "pointer-events-none absolute inset-x-0 bottom-0 h-1"
                    style       = { { backgroundColor : accentColor } }
                />
            }
        </figure>
    ) ;

    const cardClassNames = cn
    (
        'group card relative bg-base-200 shadow-sm' ,
        left && 'card-side' ,
        uri && 'cursor-pointer transition-[transform,box-shadow] duration-500 ease-out motion-reduce:transition-shadow hover:shadow-lg hover:-translate-y-0.5' ,
        ( hasImage || top ) && 'overflow-hidden' ,
        disabledClassNames ,
        className ,
    ) ;

    const cardContent =
    (
        <>
            { top ?? coverImage }

            {/* A figure on the left is what turns the card sideways */}
            { left &&
                <figure className={ cn( 'flex-none' , leftClassName ) }>
                    { left }
                </figure>
            }

            <div className={ cn( 'card-body gap-1' , bodyClassName ) }>

                { before }

                <span className={ titleClassNames }>{ title }</span>

                { after }

                { right &&
                    <div className={ cn( 'card-actions justify-end' , rightClassName ) }>
                        { right }
                    </div>
                }

            </div>

            { cornerTopRight &&
                <div className="absolute right-2 top-2 flex">{ cornerTopRight }</div>
            }
        </>
    ) ;

    const element = uri
        ? <Link className={ cardClassNames } href={ uri }>{ cardContent }</Link>
        : <div className={ cardClassNames }>{ cardContent }</div> ;

    return animated && MotionComponent
        ? <MotionComponent { ...motionOptions }>{ element }</MotionComponent>
        : element ;
} ;

LinkCard.displayName = 'LinkCard' ;

export default LinkCard ;
