'use client' ;

import { useState } from 'react' ;

import Link from 'next/link' ;

import { MdClose , MdDeleteOutline , MdDeleteSweep , MdExpandLess , MdHistory } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;
import cn        from '../../themes/helpers/cn' ;

import useScaledValue from '../../themes/hooks/useScaledValue' ;
import getDisplay     from '../../themes/layout/display' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import BottomSheet from '../modals/BottomSheet' ;

/**
 * Where the bar reads its copy by default.
 *
 * @type {string}
 */
export const RECENT_I18N_PATH = 'components.recent' ;

/**
 * A slot left empty.
 *
 * @returns {null}
 */
const NOTHING = () => null ;

/** The chips from `md`, and under it one line that opens the list. */
const CHIPS = { xs : 'hidden' , md : 'flex' } ;
const LINE  = { xs : 'flex' , md : 'hidden' } ;

/**
 * A « recently viewed » bar : the entries as chips that lead back to them,
 * each with its own remove button, and a button that clears them all.
 *
 * Under the `md` breakpoint, where a row of chips would wrap over several
 * lines, it folds into one line : the last entry viewed, and a button that
 * opens the whole list in a bottom sheet, where a bin removes an entry : a cross
 * would read as « close ». Nothing is drawn while the list is empty.
 *
 * The bar knows nothing of where the list is kept : give it the `items` of
 * {@link module:hooks/useRecentList} and its `remove` / `clear`. Two slots per
 * entry add what the app knows about it — `before` the name (a number), `after`
 * it (a count, a status).
 *
 * @module components/recent/RecentChipsBar
 *
 * @param {Object}   props
 * @param {Array<{ key : string , name : string , id? : string }>} props.items - Most recent first.
 * @param {( item : Object ) => string} props.hrefOf - Where an entry leads.
 * @param {( key : string ) => void}    props.onRemove - Removes one entry.
 * @param {() => void}                  props.onClear  - Removes them all.
 * @param {( item : Object ) => React.ReactNode} [props.before] - Drawn before the name of an entry.
 * @param {( item : Object ) => React.ReactNode} [props.after]  - Drawn after the name of an entry.
 * @param {React.ElementType} [props.icon=MdHistory] - The icon of the bar.
 * @param {string} [props.path='components.recent'] - i18n path holding `label`, `remove`, `clear`, `open` and `all`.
 * @param {string} [props.className]
 *
 * @returns {React.ReactElement|null}
 *
 * @example
 * ```jsx
 * const { items , remove , clear } = useRecentList( 'recent-cities' , { owner : user.id } ) ;
 *
 * <RecentChipsBar
 *     before   = { city => <Badge size="xs">{ city.id }</Badge> }
 *     hrefOf   = { city => `/cities/${ city.key }` }
 *     items    = { items }
 *     onClear  = { clear }
 *     onRemove = { remove }
 * />
 * ```
 */
const RecentChipsBar = (
{
    after     = NOTHING ,
    before    = NOTHING ,
    className ,
    hrefOf ,
    icon : Icon = MdHistory ,
    items ,
    onClear ,
    onRemove ,
    path      = RECENT_I18N_PATH ,
} ) =>
{
    const [ sheet , setSheet ] = useState( false ) ;

    const chips = useScaledValue( CHIPS ) ;
    const line  = useScaledValue( LINE ) ;

    const copy = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    if ( !Array.isArray( items ) || items.length === 0 )
    {
        return null ;
    }

    const [ last ] = items ;

    const label       = copy.label ?? 'Recently viewed' ;
    const clearLabel  = copy.clear ?? 'Clear' ;
    const removeLabel = item => format( copy.remove ?? 'Remove {0} from the recently viewed' , item.name ) ;

    return (
        <>
            <div className={ cn( getDisplay( chips ) , 'flex-wrap items-center gap-1.5' , className ) }>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                    <Icon aria-hidden className="size-4" />
                    { label }
                </span>
                { items.map( item =>
                {
                    const lead = before( item ) ;

                    return (
                        <span
                            className = "inline-flex min-w-0 max-w-full items-center rounded-full border border-base-300 bg-base-200 text-xs transition-colors hover:border-base-content/40"
                            key       = { item.key }
                        >
                            <Link
                                className = { cn( 'flex min-w-0 items-center gap-1.5 py-1 pr-0.5 font-medium' , lead ? 'pl-1.5' : 'pl-2.5' ) }
                                href      = { hrefOf( item ) }
                            >
                                { lead }
                                <span className="truncate">{ item.name }</span>
                                { after( item ) }
                            </Link>
                            <button
                                aria-label = { removeLabel( item ) }
                                className  = "btn btn-circle btn-ghost btn-xs mr-0.5"
                                type       = "button"
                                onClick    = { () => onRemove( item.key ) }
                            >
                                <MdClose aria-hidden size="0.75rem" />
                            </button>
                        </span>
                    ) ;
                } ) }
                <button
                    className = "btn btn-ghost btn-xs gap-1 text-muted"
                    type      = "button"
                    onClick   = { onClear }
                >
                    <MdDeleteSweep aria-hidden className="size-4" />
                    { clearLabel }
                </button>
            </div>

            <div className={ cn( getDisplay( line ) , 'items-stretch rounded-field border border-base-300 bg-base-200 text-xs' , className ) }>
                <Link
                    aria-label = { format( copy.open ?? '{0} — the last one viewed' , last.name ) }
                    className  = "flex min-w-0 flex-1 items-center gap-2 py-1.5 pl-2"
                    href       = { hrefOf( last ) }
                >
                    <Icon aria-hidden className="size-4 shrink-0 text-base-content/60" />
                    { before( last ) }
                    <span className="min-w-0 flex-1 truncate font-medium">{ last.name }</span>
                    { after( last ) }
                </Link>
                <button
                    aria-label = { copy.all ?? label }
                    className  = "flex min-h-9 shrink-0 items-center gap-0.5 border-l border-base-300 px-2.5 font-semibold"
                    type       = "button"
                    onClick    = { () => setSheet( true ) }
                >
                    { items.length > 1 && `+${ items.length - 1 }` }
                    <MdExpandLess aria-hidden className="size-4 text-base-content/60" />
                </button>
            </div>

            { sheet && (
                <BottomSheet
                    ariaLabel = { label }
                    onClose   = { () => setSheet( false ) }
                >
                    { ( { close } ) => (
                        <div className="flex flex-col">
                            <div className="flex items-center justify-between gap-2 px-1 pb-2">
                                <span className="inline-flex items-center gap-1.5 font-semibold">
                                    <Icon aria-hidden className="size-5 text-base-content/60" />
                                    { label }
                                </span>
                                <button
                                    className = "btn btn-ghost btn-sm gap-1"
                                    type      = "button"
                                    onClick   = { () =>
                                    {
                                        onClear() ;
                                        setSheet( false ) ;
                                    } }
                                >
                                    <MdDeleteSweep aria-hidden className="size-4" />
                                    { clearLabel }
                                </button>
                            </div>
                            <ul className="flex flex-col divide-y divide-base-300/60 border-t border-base-300/60">
                                { items.map( item => (
                                    <li className="flex items-center gap-2 py-1" key={ item.key }>
                                        <Link
                                            className = "flex min-w-0 flex-1 items-center gap-2 px-1"
                                            href      = { hrefOf( item ) }
                                            onClick   = { close }
                                        >
                                            { before( item ) }
                                            <span className={ cn( 'min-w-0 text-sm font-medium' , TRUNCATE_NAME ) }>{ item.name }</span>
                                            { after( item ) }
                                        </Link>
                                        <button
                                            aria-label = { removeLabel( item ) }
                                            className  = "btn btn-circle btn-ghost size-10"
                                            type       = "button"
                                            onClick    = { () =>
                                            {
                                                onRemove( item.key ) ;

                                                if ( items.length === 1 )
                                                {
                                                    setSheet( false ) ;
                                                }
                                            } }
                                        >
                                            <MdDeleteOutline aria-hidden className="size-5" />
                                        </button>
                                    </li>
                                ) ) }
                            </ul>
                        </div>
                    ) }
                </BottomSheet>
            ) }
        </>
    ) ;
} ;

RecentChipsBar.displayName = 'RecentChipsBar' ;

export default RecentChipsBar ;
