'use client' ;

/**
 * MediaViewer — one viewer for every file : an image, a PDF, a video, a sound,
 * alone or in an album that mixes them. It fills the box it is given ; the host
 * sets the height. `MediaViewerModal` is the same in a dialog.
 *
 * | File | Shown by |
 * |:--|:--|
 * | image | {@link module:components/images/ImageViewer} : zoom, drag, double tap |
 * | PDF | {@link module:components/documents/PdfViewer} |
 * | video | {@link module:components/players/VideoPlayer} |
 * | sound | {@link module:components/players/AudioPlayer} |
 * | anything else | its icon, its name, and the host's `actions` |
 *
 * {@link module:helpers/files/mediaKind} tells which, from the `type` of the file,
 * else from its extension.
 *
 * **One file is mounted at a time.** Leaving a video stops it, and nothing is
 * asked of the server before a file is reached — except the images next to the
 * one shown (`preload`).
 *
 * ### The keyboard
 *
 * In an album (`navigation`), ← and → always change the file, a video being
 * played included : there, J and L skip 10 seconds, and the arrows move the time
 * bar once it has the focus. Home and End go to the first and the last file.
 * In a PDF, they go to its first and last page. In the browser's full screen,
 * the video is alone on the screen : the arrows are its own again.
 *
 * A file shown alone keeps its own arrows. The keys of the player — Space, K, M,
 * F, C… — and Page Up / Page Down in a PDF work as soon as the viewer has the
 * focus, without a click in the file.
 *
 * ### The buttons
 *
 * Previous and next are in the toolbar, around the counter, and large ones are on
 * the sides — except over a PDF, whose text they would hide. `navigationPosition`
 * keeps only the ones of the toolbar, or only the large ones.
 *
 * ### Files nothing can show
 *
 * They have their card, unless `skipUnsupported` passes over them : the counter
 * and the arrows then only know the others. The indexes given and received stay
 * those of `items`.
 *
 * @module components/media/MediaViewer
 *
 * @example
 * ```jsx
 * <MediaViewer
 *     className = "h-[70vh]"
 *     items     = { [
 *         { id : 1 , src : '/a.jpg' , title : 'The harbour' , type : 'image/jpeg' } ,
 *         { id : 2 , poster : '/b.jpg' , src : '/b.mp4' , title : 'The film' , type : 'video/mp4' } ,
 *         { id : 3 , src : '/c.pdf' , title : 'The plan' , type : 'application/pdf' } ,
 *     ] }
 *     navigation
 * />
 * ```
 *
 * @example
 * ```jsx
 * // A button that follows the file shown.
 * <MediaViewer
 *     actions = { item => <Button as="a" download href={ item.src }>Download</Button> }
 *     items   = { files }
 * />
 * ```
 */

import { useCallback , useMemo , useRef , useState } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useMergeRefs from '../../hooks/useMergeRefs' ;

import mediaKind , { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;
import viewableRanks               from '../../helpers/files/viewableRanks' ;
import albumKey , { ALBUM_MOVES }  from '../../helpers/keyboard/albumKey' ;
import nearestPosition             from '../../helpers/lists/nearestPosition' ;

import getFullscreenElement from '../../helpers/fullscreen/getFullscreenElement' ;
import handlePlayerKey      from '../../helpers/players/handlePlayerKey' ;

import ImageViewer , { NAVIGATION_POSITIONS } from '../images/ImageViewer' ;

import MediaSlide from './MediaSlide' ;

/**
 * A file of the viewer. An image takes everything `ImageViewer` does :
 * `srcSet`, `sizes`, `alt`.
 *
 * @typedef {Object} MediaViewerItem
 * @property {string|number} [id] - A stable key ; the index otherwise.
 * @property {React.ReactNode} [caption] - Shown under the file with `caption`.
 * @property {string} [description] - Under the title of a sound.
 * @property {number} [duration] - Of a sound, in seconds, when it is known.
 * @property {string} [fileName] - The name a PDF is saved under.
 * @property {string} [kind] - One of `MEDIA_KINDS`, when the type does not say enough.
 * @property {number[]} [peaks] - The waveform of a sound, from `0` to `1`.
 * @property {string} [poster] - The image of a video before it plays, or next to a sound.
 * @property {string} [resumeKey] - A video or a sound starts again where it was left.
 * @property {*} [source] - Of a PDF, when an address is not enough : `{ url , headers }`, a `File`…
 * @property {string|Array<{ src : string , type : string }>} [src] - Its address, or the same video or sound in several formats.
 * @property {number} [startTime] - Of a video or a sound, in seconds.
 * @property {string} [title]
 * @property {Object[]} [tracks] - The captions of a video.
 * @property {string} [type] - Its MIME type.
 */

/**
 * What a player handle does not say, read on its tag : the keys need it.
 *
 * @param {Object} player - The handle of a `VideoPlayer` or of an `AudioPlayer`.
 * @returns {Object}
 */
const readPlayer = player =>
{
    const { duration , muted , volume } = player.element ;

    return { ...player , duration : Number.isFinite( duration ) ? duration : null , muted , volume } ;
} ;

/**
 * The page of a PDF each key leads to, from the one shown. The reader keeps it
 * within the document.
 * @type {Readonly<Object<string, function(number): number>>}
 */
const PAGES = Object.freeze(
{
    End      : () => Number.POSITIVE_INFINITY ,
    Home     : () => 1 ,
    PageDown : page => page + 1 ,
    PageUp   : page => page - 1 ,
} ) ;

/**
 * @param {Object} props
 * @param {React.ReactNode|Function} [props.actions] - The host's own buttons, at the end of the toolbar, or `( item ) => node` for the file shown.
 * @param {Object} [props.audioProps] - Props of every `AudioPlayer`.
 * @param {number} [props.defaultIndex=0] - The file shown first, uncontrolled.
 * @param {number} [props.index] - The file shown (controlled), with `onIndexChange`.
 * @param {MediaViewerItem[]} [props.items=[]] - The files.
 * @param {boolean} [props.navigation=false] - Previous / next : buttons, ← / →, a swipe, and the counter.
 * @param {'both'|'toolbar'|'sides'} [props.navigationPosition='both'] - Where the previous and next buttons sit : `'toolbar'` takes the large ones off the sides. Over a PDF, always in the toolbar.
 * @param {Function} [props.onIndexChange] - `( index , item ) => void` when another file is shown.
 * @param {Function} [props.onReachEnd] - `( index ) => void` once the last file is shown : the host may load more.
 * @param {string} [props.path='components.mediaViewer'] - i18n path the labels are read from.
 * @param {Object} [props.pdfProps] - Props of every `PdfViewer`.
 * @param {React.Ref} [props.ref] - The handle of `ImageViewer` : `next`, `previous`, `goTo`, `toggleFullscreen`…
 * @param {boolean} [props.skipUnsupported=false] - Pass over the files nothing here can show, instead of showing their card.
 * @param {Object} [props.videoProps] - Props of every `VideoPlayer` : `autoPlay`, `controls`…
 * @param {Object} [props.rest] - Every other prop goes to {@link module:components/images/ImageViewer} : `className`, `caption`, `loop`, `preload`, `toolbar`, `zoom`…
 * @returns {React.JSX.Element}
 */
const MediaViewer =
({
    actions ,
    audioProps ,
    defaultIndex = 0 ,
    index ,
    items = [] ,
    navigation = false ,
    navigationPosition = NAVIGATION_POSITIONS.BOTH ,
    onIndexChange ,
    onReachEnd ,
    path = 'components.mediaViewer' ,
    pdfProps ,
    ref ,
    skipUnsupported = false ,
    videoProps ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const viewer = useRef( null ) ;
    const player = useRef( null ) ;
    const pdf    = useRef( null ) ;
    const page   = useRef( 1 ) ;

    const hostRef = useMergeRefs( ref ) ;

    const [ own , setOwn ] = useState( defaultIndex ) ;

    // The files browsed, by their place in `items` : the host only knows that one.
    const ranks = useMemo( () => ( skipUnsupported ? viewableRanks( items ) : [ ...items.keys() ] ) , [ items , skipUnsupported ] ) ;

    const count   = ranks.length ;
    const current = nearestPosition( ranks , index ?? own ) ;
    const item    = items[ ranks[ current ] ] ?? null ;
    const kind    = mediaKind( item ) ;
    const album   = navigation && count > 1 ;

    // Only an image keeps its address : the viewer reads the neighbours ahead, as images.
    const slides = useMemo( () => ranks.map( rank =>
    {
        const media = items[ rank ] ;

        return { ...media , media , rank , src : mediaKind( media ) === MEDIA_KINDS.IMAGE ? media.src : undefined } ;
    } )
    , [ items , ranks ] ) ;

    // Called again by the viewer each time its handle changes.
    const viewerRef = useCallback( handle =>
    {
        viewer.current = handle ;

        hostRef( handle && skipUnsupported
            ? { ...handle , goTo : rank => handle.goTo( nearestPosition( ranks , rank ) ) }
            : handle ) ;
    }
    , [ hostRef , ranks , skipUnsupported ] ) ;

    // The viewer tells the end again each time this is another function.
    const onEnd = useCallback( position => onReachEnd?.( ranks[ position ] ) , [ onReachEnd , ranks ] ) ;

    const buttons = typeof actions === 'function' ? ( item && actions( item ) ) : actions ;

    // --------- The keyboard

    const isPdf    = kind === MEDIA_KINDS.PDF ;
    const isPlayer = kind === MEDIA_KINDS.AUDIO || kind === MEDIA_KINDS.VIDEO ;

    // On the way down : a player would skip in the video before the album hears of it.
    const onSlideKey = event =>
    {
        // The video in the browser's full screen : changing the file would throw the reader out of it.
        const alone = event.currentTarget.contains( getFullscreenElement() ) ;

        const move = album && !alone ? albumKey( event , { ends : isPlayer } ) : null ;

        if ( !move )
        {
            return ;
        }

        event.preventDefault() ;
        event.stopPropagation() ;

        switch ( move )
        {
            case ALBUM_MOVES.FIRST    : viewer.current?.goTo( 0 ) ; break ;
            case ALBUM_MOVES.LAST     : viewer.current?.goTo( count - 1 ) ; break ;
            case ALBUM_MOVES.PREVIOUS : viewer.current?.previous() ; break ;
            default                   : viewer.current?.next() ; break ;
        }
    } ;

    // With the focus on the viewer rather than in the file.
    const onViewerKey = event =>
    {
        if ( event.defaultPrevented || ( album && albumKey( event , { ends : !isPdf } ) ) )
        {
            return ;
        }

        if ( isPlayer && player.current?.element )
        {
            handlePlayerKey( event , readPlayer( player.current ) ) ;
        }
        else if ( isPdf && event.key in PAGES )
        {
            event.preventDefault() ;
            pdf.current?.goTo( PAGES[ event.key ]( page.current ) ) ;
        }
    } ;

    const tellPage = pdfProps?.onPageChange ;

    // The reader calls it again each time it is another function.
    const onPageChange = useCallback( next =>
    {
        page.current = next ;
        tellPage?.( next ) ;
    }
    , [ tellPage ] ) ;

    // --------- Render

    const renderItem = ( { media , rank } ) =>
    {
        const kindOfSlide = mediaKind( media ) ;

        if ( kindOfSlide === MEDIA_KINDS.IMAGE )
        {
            return null ;
        }

        return (
            <div className="flex size-full items-center justify-center" key={ media.id ?? rank } onKeyDownCapture={ onSlideKey }>
                <MediaSlide
                    actions    = { buttons }
                    audioProps = { audioProps }
                    item       = { media }
                    kind       = { kindOfSlide }
                    labels     = { labels }
                    pdfProps   = { { ...pdfProps , onPageChange } }
                    pdfRef     = { pdf }
                    playerRef  = { player }
                    videoProps = { videoProps }
                />
            </div>
        ) ;
    } ;

    return (
        <ImageViewer
            { ...rest }
            actions            = { buttons }
            index              = { current }
            items              = { slides }
            navigation         = { navigation }
            navigationPosition = { isPdf ? NAVIGATION_POSITIONS.TOOLBAR : navigationPosition }
            onIndexChange      = { next =>
            {
                const rank = ranks[ next ] ;

                setOwn( rank ) ;
                onIndexChange?.( rank , items[ rank ] ) ;
            } }
            onKeyDown          = { onViewerKey }
            onReachEnd         = { onEnd }
            path               = { path }
            ref                = { viewerRef }
            renderItem         = { renderItem }
        />
    ) ;
} ;

MediaViewer.displayName = 'MediaViewer' ;

export default MediaViewer ;
