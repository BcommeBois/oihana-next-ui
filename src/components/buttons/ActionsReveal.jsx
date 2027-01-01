'use client' ;

/**
 * ActionsReveal — a button that unfolds a few others beside it, and folds them back.
 *
 * For what is seldom used, and would fill a bar. The button stays in its place : the others
 * come out before it, so a second press at the same place folds them. Escape does too, from
 * any of them, and gives the focus back to the button. A click elsewhere does not.
 *
 * Folded, they are `inert`, out of reach of the keyboard and of a screen reader. In the page
 * they follow the button, whatever is seen : Tab goes from the button to what it unfolds.
 *
 * The fold cuts what goes past it while it moves only : once open, the list of a dropdown and
 * a tooltip are whole.
 *
 * Its state is its own, unless it is given `open` : then every press asks, through
 * `onOpenChange`. It is what a bar needs when a small screen shows the same things in a sheet.
 *
 * {@link module:components/panels/ToolbarDisclosure} is for the criteria of a list : it unfolds
 * downwards, and remembers.
 *
 * @module components/buttons/ActionsReveal
 *
 * @example
 * ```jsx
 * <ActionsReveal label="More actions">
 *     <Button icon={ MdContentCopy } shape="square" style="ghost" tooltip="Copy" />
 *     <Button icon={ MdArchive } shape="square" style="ghost" tooltip="Archive" />
 * </ActionsReveal>
 * ```
 */

import { useCallback , useEffect , useId , useRef , useState } from 'react' ;

import { MdMoreHoriz } from 'react-icons/md' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

const TRACK = 'grid transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none' ;

const CLIP = 'flex min-w-0 justify-end' ;

/** Waits for the end of the move before it stops cutting. To fold, it cuts at once. */
const CLIP_OPEN = 'overflow-visible motion-safe:[transition:overflow_0s_300ms_allow-discrete]' ;

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children - The buttons it unfolds.
 * @param {string} [props.className]
 * @param {boolean} [props.defaultOpen=false] - Unfolded on arrival.
 * @param {React.ElementType} [props.icon] - The icon of the button, three dots by default.
 * @param {string} [props.label] - The name of the button. The one of `path` by default, « More actions ».
 * @param {( open : boolean ) => void} [props.onOpenChange] - Called when it unfolds or folds. With `open`, asked to.
 * @param {boolean} [props.open] - Unfolded or not, decided by its owner.
 * @param {string} [props.path='components.buttons.actions'] - i18n path of the name, its `title`.
 * @param {import('../../themes/components/button').ButtonSize} [props.size='md'] - The size of the button.
 * @param {import('../../themes/components/tooltip').TooltipAlignment} [props.tooltipAlign]
 * @param {import('../../themes/components/tooltip').TooltipPosition} [props.tooltipPosition]
 *
 * @returns {React.ReactElement}
 */
const ActionsReveal =
({
    children ,
    className ,
    defaultOpen = false ,
    icon = MdMoreHoriz ,
    label ,
    onOpenChange ,
    open : openProp ,
    path = 'components.buttons.actions' ,
    size = 'md' ,
    tooltipAlign ,
    tooltipPosition ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const [ openState , setOpenState ] = useState( defaultOpen ) ;

    const open = openProp ?? openState ;

    const request = useCallback( next =>
    {
        setOpenState( next ) ;
        onOpenChange?.( next ) ;
    }
    , [ onOpenChange ] ) ;

    const id        = useId() ;
    const rootRef   = useRef( null ) ;
    const buttonRef = useRef( null ) ;

    useEffect( () =>
    {
        if ( !open )
        {
            return ;
        }

        const handleEscape = event =>
        {
            const { activeElement , body } = document ;

            const root = rootRef.current ;

            // Safari leaves the focus on the page when a button is clicked. Elsewhere, a dialog for one, Escape is not ours.
            const isOurs = !activeElement || activeElement === body || root?.contains( activeElement ) ;

            // A list opened from one of the buttons closes first.
            const hasList = root?.querySelector( `[id="${ id }"] [aria-expanded="true"]` ) ;

            if ( event.key === 'Escape' && !event.defaultPrevented && isOurs && !hasList )
            {
                buttonRef.current?.focus( { preventScroll : true } ) ;
                request( false ) ;
            }
        } ;

        // Before the lists, which listen to the document too : they are still open here.
        document.addEventListener( 'keydown' , handleEscape , true ) ;

        return () => document.removeEventListener( 'keydown' , handleEscape , true ) ;
    }
    , [ id , open , request ] ) ;

    return (
        <div className={ cn( 'flex flex-row-reverse items-center' , className ) } ref={ rootRef }>

            <Button
                active          = { open }
                aria-controls   = { id }
                aria-expanded   = { open }
                icon            = { icon }
                onClick         = { () => request( !open ) }
                ref             = { buttonRef }
                shape           = "square"
                size            = { size }
                style           = "ghost"
                tooltip         = { label ?? labels.title ?? 'More actions' }
                tooltipAlign    = { tooltipAlign }
                tooltipPosition = { tooltipPosition }
            />

            <div className={ cn( TRACK , open ? 'grid-cols-[1fr] opacity-100' : 'grid-cols-[0fr] opacity-0' ) } id={ id } inert={ !open }>
                <div className={ cn( CLIP , open ? CLIP_OPEN : 'overflow-hidden' ) }>
                    <div className="me-1 flex shrink-0 items-center gap-1">
                        { children }
                    </div>
                </div>
            </div>

        </div>
    ) ;
} ;

ActionsReveal.displayName = 'ActionsReveal' ;

export default ActionsReveal ;
