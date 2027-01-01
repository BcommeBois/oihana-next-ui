'use client' ;

/**
 * MediaViewer — one viewer for every file : an image, a PDF, a text, a video, a
 * sound, here or on another site, alone or in an album that mixes them. It fills the
 * box it is given ; the host sets the height. `MediaViewerModal` is the same in a dialog.
 *
 * | File | Shown by |
 * |:--|:--|
 * | image | {@link module:components/images/ImageViewer} : zoom, drag, double tap |
 * | PDF | {@link module:components/documents/PdfViewer} |
 * | text | {@link module:components/documents/TextViewer} : Markdown, CSV, JSON, log… |
 * | video | {@link module:components/players/VideoPlayer} |
 * | sound | {@link module:components/players/AudioPlayer} |
 * | `url`, a page of YouTube, Vimeo, SoundCloud… | {@link module:components/players/MediaEmbed} |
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
 * In a PDF, they go to its first and last page, and in a text to its beginning
 * and its end. In the browser's full screen, the video is alone on the screen :
 * the arrows are its own again.
 *
 * A file shown alone keeps its own arrows. The keys of the player — Space, K, M,
 * F, C… — and Page Up / Page Down in a PDF or a text, whose ↑ and ↓ scroll it
 * — work as soon as the viewer has the focus, without a click in the file.
 *
 * ⚠️ The player of another site keeps every key once it has started, Escape and the
 * arrows included : no page can take one back from it. The buttons still work.
 *
 * ### The buttons
 *
 * Previous and next are in the toolbar, around the counter, and large ones are on
 * the sides — except over a PDF or a text, whose words they would hide, and over the
 * player of another site : YouTube wants nothing in front of its own.
 * `navigationPosition` keeps only the ones of the toolbar, or only the large ones.
 *
 * ### Files nothing can show
 *
 * They have their card, unless `skipUnsupported` passes over them : the counter
 * and the arrows then only know the others. The indexes given and received stay
 * those of `items`.
 *
 * ### schema.org, or plain objects
 *
 * With `schema`, the files are read out of schema.org medias, `ImageObject`,
 * `VideoObject` or any other : {@link module:helpers/media/fromSchema}. The media
 * is in the `record` of the file given to `actions` and `onIndexChange`.
 *
 * ### What is known of the file
 *
 * `info` adds a band under the file — its name, its caption, a short line of
 * facts — and a button, or the I key, for a panel with the rest. What the panel
 * says is chosen by kind of file.
 *
 * ### The keys
 *
 * `shortcuts` adds a button, or the « ? » key, for the list of the keys that do
 * something for the file shown. It takes the place of the panel of `info` :
 * one of the two is open at a time.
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
 *
 * @example
 * ```jsx
 * // The medias of an API, and what to say of the images.
 * <MediaViewer info={ { fields : { image : [ 'dimensions' , 'dateCreated' ] } } } items={ medias } navigation schema />
 * ```
 */

import { useCallback , useMemo , useRef , useState } from 'react' ;

import { MdInfoOutline , MdKeyboard } from 'react-icons/md' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useMergeRefs from '../../hooks/useMergeRefs' ;

import mediaKind , { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;
import viewableRanks               from '../../helpers/files/viewableRanks' ;
import albumKey , { ALBUM_MOVES }  from '../../helpers/keyboard/albumKey' ;
import isEditableTarget            from '../../helpers/keyboard/isEditableTarget' ;
import handleTextSizeKey           from '../../helpers/keyboard/handleTextSizeKey' ;
import scrollWithKey               from '../../helpers/keyboard/scrollWithKey' ;
import nearestPosition             from '../../helpers/lists/nearestPosition' ;

import getFullscreenElement from '../../helpers/fullscreen/getFullscreenElement' ;
import viewerShortcuts      from '../../helpers/media/viewerShortcuts' ;
import handlePdfKey         from '../../helpers/pdf/handlePdfKey' ;
import handlePlayerKey      from '../../helpers/players/handlePlayerKey' ;
import { PLAYER_ACTIONS }   from '../../helpers/players/playerKeyAction' ;

import Button from '../Button' ;

import ImageViewer , { NAVIGATION_POSITIONS } from '../images/ImageViewer' ;

import useMediaItems from './hooks/useMediaItems' ;

import MediaInfo      from './MediaInfo' ;
import MediaShortcuts from './MediaShortcuts' ;
import MediaSlide     from './MediaSlide' ;
import MediaStrip     from './MediaStrip' ;

/**
 * The panels beside the file, one at a time.
 * @type {Readonly<{ INFO : string , SHORTCUTS : string }>}
 */
const PANELS = Object.freeze( { INFO : 'info' , SHORTCUTS : 'shortcuts' } ) ;

/**
 * The key of each panel.
 * @type {Readonly<Object<string, string>>}
 */
const PANEL_KEYS = Object.freeze( { '?' : PANELS.SHORTCUTS , i : PANELS.INFO } ) ;

/**
 * A file of the viewer. An image takes everything `ImageViewer` does :
 * `srcSet`, `sizes`, `alt`. What `info` can say of it besides : `author`,
 * `camera`, `contentLocation`, `copyright`, `created`, `dateCreated`, `height`,
 * `keywords`, `modified`, `size`, `width`.
 *
 * @typedef {Object} MediaViewerItem
 * @property {string|number} [id] - A stable key ; the index otherwise.
 * @property {React.ReactNode} [caption] - Shown under the file with `caption`.
 * @property {Array<{ height : number , src : string , width : number }>} [copies] - The same image, or poster, in several sizes : `MediaGallery` picks among them.
 * @property {string} [description] - Under the title of a sound, and in the panel of `info`.
 * @property {number} [duration] - Of a video or a sound, in seconds, when it is known.
 * @property {string} [fileName] - The name a PDF is saved under.
 * @property {string} [kind] - One of `MEDIA_KINDS`, when the type does not say enough.
 * @property {number} [pages] - How many pages a PDF has, `info` says it. `numberOfPages` in schema.org.
 * @property {number[]} [peaks] - The waveform of a sound, from `0` to `1`.
 * @property {string} [poster] - The image of a video before it plays, or next to a sound.
 * @property {Object} [record] - The schema.org media it was read from.
 * @property {string} [resumeKey] - A video or a sound starts again where it was left.
 * @property {*} [source] - Of a PDF, when an address is not enough : `{ url , headers }`, a `File`…
 * @property {string|Array<{ src : string , type : string }>} [src] - Its address, or the same video or sound in several formats.
 * @property {number} [startTime] - Of a video or a sound, in seconds.
 * @property {string} [title]
 * @property {Object[]} [tracks] - The captions of a video.
 * @property {string} [type] - Its MIME type.
 * @property {string} [url] - In place of `src`, the page of a video or of a sound on another site.
 */

/**
 * What `info` shows.
 *
 * @typedef {Object} MediaViewerInfo
 * @property {Object<string, Array<string|Object>>} [fields] - The rows of the panel, by kind of file : `audio`, `embed`, `file`, `image`, `pdf`, `video`. Those of {@link module:helpers/media/mediaRows} for the kinds left out.
 * @property {boolean} [panel=true] - The panel, and its button.
 * @property {Function} [render] - `( item ) => node`, in place of the rows.
 * @property {boolean} [strip=true] - The band under the file.
 * @property {boolean} [title=true] - The name in the band.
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
 * A button that opens a panel. Declared at module level, so it keeps its focus across renders.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {boolean} props.open
 * @returns {React.JSX.Element}
 */
const PanelButton = ( { label , open , ...rest } ) => (
    <Button
        aria-expanded   = { open }
        className       = { open ? 'btn-active' : undefined }
        shape           = "square"
        size            = "sm"
        style           = "ghost"
        title           = { label }
        tooltip         = { label }
        tooltipAlign    = "end"
        tooltipPosition = "bottom"
        { ...rest }
    />
) ;

/**
 * @param {Object} props
 * @param {React.ReactNode|Function} [props.actions] - The host's own buttons, at the end of the toolbar, or `( item ) => node` for the file shown.
 * @param {Object} [props.audioProps] - Props of every `AudioPlayer`.
 * @param {number} [props.defaultIndex=0] - The file shown first, uncontrolled.
 * @param {Object} [props.embedProps] - Props of every `MediaEmbed` : `consent`, `onConsent`, `services`. Declare the services outside the component.
 * @param {number} [props.index] - The file shown (controlled), with `onIndexChange`.
 * @param {boolean|MediaViewerInfo} [props.info=false] - What is known of the file : a band under it, and a panel. An object chooses.
 * @param {Array<MediaViewerItem|Object>} [props.items=[]] - The files, or schema.org medias with `schema`.
 * @param {boolean} [props.navigation=false] - Previous / next : buttons, ← / →, a swipe, and the counter.
 * @param {'both'|'toolbar'|'sides'} [props.navigationPosition='both'] - Where the previous and next buttons sit : `'toolbar'` takes the large ones off the sides. Over a PDF, a text or the player of another site, always in the toolbar.
 * @param {Function} [props.onIndexChange] - `( index , item ) => void` when another file is shown. {@link module:helpers/files/mediaKind} tells its kind.
 * @param {Function} [props.onReachEnd] - `( index ) => void` once the last file is shown : the host may load more.
 * @param {string} [props.path='components.mediaViewer'] - i18n path the labels are read from.
 * @param {Object} [props.pdfProps] - Props of every `PdfViewer`. Its download button is left out when there are `actions` ; `toolbarProps : { showDownload : true }` puts it back.
 * @param {React.Ref} [props.ref] - The handle of `ImageViewer` : `next`, `previous`, `goTo`, `toggleFullscreen`…
 * @param {boolean|{ addressOf : Function , prefer : string }} [props.schema=false] - Read the items as schema.org medias. An object gives the options of {@link module:helpers/media/fromSchema} : declare its functions outside the component.
 * @param {boolean} [props.shortcuts=false] - The list of the keys, opened by a button or by « ? ». No button on a touch screen.
 * @param {boolean} [props.skipUnsupported=false] - Pass over the files nothing here can show, instead of showing their card.
 * @param {Object} [props.textProps] - Props of every `TextViewer` : `maxBytes`, `maxRows`, `showTextSize`, `showContrast`, and `displayKey` to keep them from one file to the next… Its download button is left out like that of a PDF ; `showDownload : true` puts it back.
 * @param {Object} [props.videoProps] - Props of every `VideoPlayer` : `autoPlay`, `controls`…
 * @param {Object} [props.rest] - Every other prop goes to {@link module:components/images/ImageViewer} : `className`, `caption`, `loop`, `preload`, `toolbar`, `zoom`…
 * @returns {React.JSX.Element}
 */
const MediaViewer =
({
    actions ,
    audioProps ,
    defaultIndex = 0 ,
    embedProps ,
    index ,
    info = false ,
    items : given = [] ,
    navigation = false ,
    navigationPosition = NAVIGATION_POSITIONS.BOTH ,
    onIndexChange ,
    onReachEnd ,
    path = 'components.mediaViewer' ,
    pdfProps ,
    ref ,
    schema = false ,
    shortcuts = false ,
    skipUnsupported = false ,
    textProps ,
    videoProps ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const items = useMediaItems( given , schema , embedProps?.services ) ;

    const viewer = useRef( null ) ;
    const player = useRef( null ) ;
    const pdf    = useRef( null ) ;
    const reader = useRef( null ) ;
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

    // --------- What is known of the file

    const { fields , panel = true , render , strip = true , title : named = true } = typeof info === 'object' && info !== null ? info : {} ;

    const told     = Boolean( info ) && item !== null ;
    const hasPanel = told && panel ;

    // --------- The panel beside the file

    const panels = [ hasPanel && PANELS.INFO , shortcuts && item !== null && PANELS.SHORTCUTS ].filter( Boolean ) ;

    // Kept from one file to the next.
    const [ asked , setAsked ] = useState( null ) ;

    const opened = panels.includes( asked ) ? asked : null ;

    const toggle = name => setAsked( value => ( value === name ? null : name ) ) ;

    const tools = panels.length > 0 ? (
        <>
            { buttons }
            { shortcuts && (
                <PanelButton
                    icon             = { MdKeyboard }
                    label            = { labels.shortcuts ?? 'Keyboard shortcuts' }
                    onClick          = { () => toggle( PANELS.SHORTCUTS ) }
                    open             = { opened === PANELS.SHORTCUTS }
                    tooltipClassName = "pointer-coarse:hidden"
                />
            ) }
            { hasPanel && (
                <PanelButton
                    icon    = { MdInfoOutline }
                    label   = { labels.info ?? 'Information' }
                    onClick = { () => toggle( PANELS.INFO ) }
                    open    = { opened === PANELS.INFO }
                />
            ) }
        </>
    ) : buttons ;

    // --------- The keyboard

    const isEmbed  = kind === MEDIA_KINDS.EMBED ;
    const isPdf    = kind === MEDIA_KINDS.PDF ;
    const isText   = kind === MEDIA_KINDS.TEXT ;
    const isVideo  = kind === MEDIA_KINDS.VIDEO ;
    const isPlayer = kind === MEDIA_KINDS.AUDIO || isVideo ;

    // The full screen of a video is its own, unless its button was taken away ; the others have the one of the viewer.
    const videoCovers  = isVideo && videoProps?.controls?.fullscreen !== false ;
    const viewerCovers = rest.toolbarProps?.showFullscreen !== false ;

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
        const held = event.altKey || event.ctrlKey || event.metaKey ;

        const asking = event.defaultPrevented || held || isEditableTarget( event.target ) ? null : PANEL_KEYS[ event.key.toLowerCase() ] ;

        if ( panels.includes( asking ) )
        {
            event.preventDefault() ;
            toggle( asking ) ;
            return ;
        }

        if ( event.defaultPrevented || ( album && albumKey( event , { ends : !isPdf && !isText } ) ) )
        {
            return ;
        }

        if ( isPlayer && player.current?.element )
        {
            handlePlayerKey( event , readPlayer( player.current ) , { except : videoCovers ? [] : [ PLAYER_ACTIONS.FULLSCREEN ] } ) ;
        }
        else if ( isPdf && pdf.current )
        {
            handlePdfKey( event , { ...pdf.current , page : page.current } , { fullscreen : false } ) ;
        }
        else if ( isText )
        {
            handleTextSizeKey( event , reader.current?.display ) || scrollWithKey( event , reader.current?.scroller ) ;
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
                    embedProps = { embedProps }
                    item       = { media }
                    kind       = { kindOfSlide }
                    labels     = { labels }
                    pdfProps   = { { ...pdfProps , onPageChange } }
                    pdfRef     = { pdf }
                    playerRef  = { player }
                    textProps  = { textProps }
                    textRef    = { reader }
                    videoProps = { videoProps }
                />
            </div>
        ) ;
    } ;

    let aside = null ;

    if ( opened === PANELS.INFO )
    {
        aside = <MediaInfo fields={ fields?.[ kind ] } item={ item } key={ item.id ?? current } path={ path }>{ render?.( item ) }</MediaInfo> ;
    }
    else if ( opened === PANELS.SHORTCUTS )
    {
        const keys = viewerShortcuts( kind ,
        {
            album ,
            captions   : item.tracks?.length > 0 ,
            fullscreen : videoCovers || viewerCovers ,
            info       : hasPanel ,
            textSize   : textProps?.showTextSize === true ,
            zoom       : rest.zoom !== false ,
        } ) ;

        aside = <MediaShortcuts path={ path } shortcuts={ keys } /> ;
    }

    return (
        <ImageViewer
            { ...rest }
            actions            = { tools }
            aside              = { aside }
            footer             = { told && strip ? <MediaStrip item={ item } path={ path } title={ named } /> : null }
            index              = { current }
            items              = { slides }
            navigation         = { navigation }
            navigationPosition = { isEmbed || isPdf || isText ? NAVIGATION_POSITIONS.TOOLBAR : navigationPosition }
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
