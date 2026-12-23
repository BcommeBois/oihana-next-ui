'use client' ;

/**
 * MediaShortcuts — the keys of the viewer of every file, for the file shown.
 * The panel of {@link module:components/media/MediaViewer}, opened by the « ? » key.
 *
 * @module components/media/MediaShortcuts
 *
 * @example
 * ```jsx
 * <MediaShortcuts shortcuts={ viewerShortcuts( 'video' , { album : true } ) } />
 * ```
 */

import { Fragment , useSyncExternalStore } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import isApplePlatform from '../../helpers/keyboard/isApplePlatform' ;
import { COMMAND_KEY } from '../../helpers/media/viewerShortcuts' ;

import Kbd from '../Kbd' ;

import MediaPanel from './MediaPanel' ;

/**
 * What is drawn on a key, when it is a sign : its name is then said aside.
 * @type {Readonly<Object<string, string>>}
 */
const SIGNS = Object.freeze(
{
    '-'        : '−' ,
    ArrowDown  : '↓' ,
    ArrowLeft  : '←' ,
    ArrowRight : '→' ,
    ArrowUp    : '↑' ,
} ) ;

const KEY_NAMES = Object.freeze(
{
    ' '        : 'Space' ,
    '+'        : 'Plus' ,
    '-'        : 'Minus' ,
    '?'        : 'Question mark' ,
    ArrowDown  : 'Down arrow' ,
    ArrowLeft  : 'Left arrow' ,
    ArrowRight : 'Right arrow' ,
    ArrowUp    : 'Up arrow' ,
    End        : 'End' ,
    Escape     : 'Esc' ,
    Home       : 'Home' ,
    PageDown   : 'Page Down' ,
    PageUp     : 'Page Up' ,
} ) ;

const NAMES = Object.freeze(
{
    bounds      : 'Beginning, end' ,
    captions    : 'Captions' ,
    ends        : 'First, last file' ,
    exit        : 'Leave full screen' ,
    files       : 'Previous, next file' ,
    fit         : 'Fit to the frame' ,
    fullscreen  : 'Full screen' ,
    help        : 'These shortcuts' ,
    info        : 'Information' ,
    mute        : 'Sound on or off' ,
    pageEnds    : 'First, last page' ,
    pages       : 'Previous, next page' ,
    play        : 'Play or pause' ,
    rotate      : 'Rotate' ,
    scroll      : 'Scroll' ,
    scrollPages : 'Scroll by pages' ,
    search      : 'Search' ,
    skip        : 'Back, forward 5 seconds' ,
    skipMore    : 'Back, forward 10 seconds' ,
    tenths      : 'From the beginning to 90%' ,
    volume      : 'Volume' ,
    zoom        : 'Zoom in, out' ,
} ) ;

const COMMANDS = Object.freeze( { APPLE : '⌘' , OTHERS : 'Ctrl' } ) ;

const RANGE_SEPARATOR = '–' ;

/**
 * The keyboard does not change while the page is open.
 *
 * @returns {function(): void}
 */
const subscribe = () => () => {} ;

const isServerApple = () => false ;

/**
 * @param {Object} props
 * @param {string} [props.className]
 * @param {string} [props.path='components.mediaViewer'] - i18n path the labels are read from.
 * @param {Object[]} [props.shortcuts=[]] - Those of {@link module:helpers/media/viewerShortcuts}.
 * @returns {React.JSX.Element}
 */
const MediaShortcuts = ( { className , path = 'components.mediaViewer' , shortcuts = [] } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const apple = useSyncExternalStore( subscribe , () => isApplePlatform() , isServerApple ) ;

    const draw = key =>
    {
        if ( key === COMMAND_KEY )
        {
            return apple ? COMMANDS.APPLE : COMMANDS.OTHERS ;
        }

        const name = labels.keyNames?.[ key ] ?? KEY_NAMES[ key ] ;
        const sign = SIGNS[ key ] ?? ( key.trim().length === 1 ? key.toUpperCase() : null ) ;

        return sign && name ? <><span aria-hidden="true">{ sign }</span><span className="sr-only">{ name }</span></> : name ?? sign ?? key ;
    } ;

    return (
        <MediaPanel className={ className } label={ labels.shortcuts ?? 'Keyboard shortcuts' }>
            <ul className="text-sm">
                { shortcuts.map( ( { combination , keys , name , range } ) => (
                    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-base-300 py-1.5 last:border-0" key={ name }>
                        <span className="text-base-content/80">{ labels.shortcutNames?.[ name ] ?? NAMES[ name ] ?? name }</span>
                        { combination
                            ? <Kbd keys={ keys.map( draw ) } size="sm" />
                            : (
                                <span className="ms-auto flex items-center gap-1">
                                    { keys.map( ( key , rank ) => (
                                        <Fragment key={ key }>
                                            { range && rank > 0 && RANGE_SEPARATOR }
                                            <Kbd size="sm">{ draw( key ) }</Kbd>
                                        </Fragment>
                                    ) ) }
                                </span>
                            )
                        }
                    </li>
                ) ) }
            </ul>
        </MediaPanel>
    ) ;
} ;

MediaShortcuts.displayName = 'MediaShortcuts' ;

export default MediaShortcuts ;
