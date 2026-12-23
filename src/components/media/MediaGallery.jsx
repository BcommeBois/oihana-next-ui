'use client' ;

/**
 * MediaGallery — the images and the videos of one thing, a product for instance :
 * a large one, the others in thumbnails, and the viewer when it is pressed.
 *
 * ### The large one
 *
 * A strip that the browser scrolls, one file at a time : a finger swipes it as it
 * swipes anything else, and a mouse has two buttons. Nothing turns by itself.
 *
 * A video shows its poster and a play sign ; it plays in the viewer, since its
 * time bar and the swipe would fight for the same finger. Pressing the poster
 * opens the viewer and starts it.
 *
 * ### The thumbnails
 *
 * Under it, or beside it. A gallery too narrow for them — its own width counts,
 * not the one of the screen — says « 3 / 8 » instead. Past `maxThumbnails`, the
 * last one says « +5 » and opens the viewer : a strip of hidden thumbnails lets
 * one think there is nothing else.
 *
 * ### The viewer
 *
 * `MediaViewerModal`, at the same file ; the gallery follows it. It is only
 * loaded when the pointer or the focus comes near, for the page to stay light.
 *
 * ### Another version of the product
 *
 * Give other `items` : the file shown stays when it is still among them, else the
 * gallery goes back to the first.
 *
 * @module components/media/MediaGallery
 */

import { useCallback , useEffect , useRef , useState } from 'react' ;

import { MdChevronLeft , MdChevronRight , MdImage , MdPlayArrow } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import mediaKind , { MEDIA_KINDS } from '../../helpers/files/mediaKind' ;
import fileKey                     from '../../helpers/media/fileKey' ;
import keptRank                    from '../../helpers/media/keptRank' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import GalleryImage  from './gallery/GalleryImage' ;
import useMediaItems from './hooks/useMediaItems' ;
import useSnapStrip  from './hooks/useSnapStrip' ;

/**
 * Where the thumbnails are.
 * @type {Readonly<{ BOTTOM : string , START : string }>}
 */
export const THUMBNAILS = Object.freeze( { BOTTOM : 'bottom' , START : 'start' } ) ;

/**
 * How the large image fills its frame.
 * @type {Readonly<Object<string, string>>}
 */
const FITS = Object.freeze( { contain : 'object-contain' , cover : 'object-cover' } ) ;

/**
 * The files that play.
 * @type {ReadonlyArray<string>}
 */
const PLAYED = Object.freeze( [ MEDIA_KINDS.AUDIO , MEDIA_KINDS.EMBED , MEDIA_KINDS.VIDEO ] ) ;

/**
 * The keys that change the file.
 * @type {Readonly<Object<string, number>>}
 */
const STEPS = Object.freeze( { ArrowLeft : -1 , ArrowRight : 1 } ) ;

/**
 * The width of a thumbnail at most, and what the browser picks its copy by.
 * @type {string}
 */
const THUMBNAIL_SIZE = '5rem' ;

/**
 * The module of the viewer. The browser keeps it once read, and asks again after a failure.
 *
 * @returns {Promise<{ default : React.ElementType }>}
 */
const loadViewer = () => import( './gallery/GalleryViewer' ) ;

/**
 * Reads the viewer ahead. A failure is told when the reader opens it, not before.
 */
const readAhead = () =>
{
    loadViewer().catch( () => {} ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.aspectRatio='1/1'] - The room of the large image : the page does not jump.
 * @param {string} [props.className]
 * @param {number} [props.defaultIndex=0] - The file shown first, uncontrolled.
 * @param {React.ReactNode} [props.fallback] - In place of the image when there is no file ; an icon by default.
 * @param {'contain'|'cover'} [props.fit='contain'] - `cover` fills the frame and crops the image.
 * @param {number} [props.index] - The file shown (controlled), with `onIndexChange`.
 * @param {Array<import('./MediaViewer').MediaViewerItem|Object>} [props.items=[]] - The files, or schema.org medias with `schema`.
 * @param {number} [props.maxThumbnails=8] - How many thumbnails at most ; the last one then stands for all the others.
 * @param {Function} [props.onIndexChange] - `( index , item ) => void` when the reader goes to another file, in the viewer too.
 * @param {string} [props.path='components.mediaGallery'] - i18n path the labels are read from.
 * @param {boolean} [props.priority=false] - The first image is read before the others of the page : for a gallery at the top of it.
 * @param {boolean|{ addressOf : Function , prefer : string }} [props.schema=false] - Read the items as schema.org medias. `addressOf` has to keep the same reference from one render to the next.
 * @param {string} [props.sizes='(min-width: 64rem) 50vw, 100vw'] - The width the large image takes in the page, to pick among its copies.
 * @param {'bottom'|'start'|false} [props.thumbnails='bottom'] - Under the large image, beside it, or none.
 * @param {string} [props.title] - What the gallery shows, read aloud : the name of the product.
 * @param {boolean} [props.viewer=true] - Pressing the large image opens the viewer. Without it, a video is only its poster.
 * @param {Object} [props.viewerProps] - Those of `MediaViewerModal` : `actions`, `info`, `shortcuts`, `embedProps`, `presentation`…
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaGallery items={ product.image } priority schema title={ product.name } />
 * ```
 *
 * @example
 * ```jsx
 * // Beside the image, with the facts of each file in the viewer.
 * <MediaGallery items={ files } thumbnails={ THUMBNAILS.START } viewerProps={ { info : true } } />
 * ```
 */
const MediaGallery =
({
    aspectRatio = '1/1' ,
    className ,
    defaultIndex = 0 ,
    fallback ,
    fit = 'contain' ,
    index ,
    items : given = [] ,
    maxThumbnails = 8 ,
    onIndexChange ,
    path = 'components.mediaGallery' ,
    priority = false ,
    schema = false ,
    sizes = '(min-width: 64rem) 50vw, 100vw' ,
    thumbnails = THUMBNAILS.BOTTOM ,
    title ,
    viewer = true ,
    viewerProps ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const items = useMediaItems( given , schema , viewerProps?.embedProps?.services ) ;

    const keys  = items.map( fileKey ) ;
    const count = items.length ;

    // A file given twice still has a key of its own.
    const slots = keys.map( ( key , rank ) => ( keys.indexOf( key ) === rank ? key : `${ key } ${ rank }` ) ) ;

    const [ shown , setShown ] = useState( { key : undefined , rank : defaultIndex } ) ;

    const current = keptRank( keys , index === undefined ? shown : { rank : index } ) ;

    const [ opened , setOpened ]   = useState( false ) ;
    const [ failed , setFailed ]   = useState( false ) ;
    const [ loading , setLoading ] = useState( false ) ;
    const [ Viewer , setViewer ]   = useState( null ) ;

    // The images next to the one shown are read once it is there itself.
    const [ ready , setReady ] = useState( false ) ;

    const onReady = useCallback( () => setReady( true ) , [] ) ;

    const goTo = rank =>
    {
        const next = Math.max( 0 , Math.min( count - 1 , rank ) ) ;

        if ( next !== current )
        {
            setShown( { key : keys[ next ] , rank : next } ) ;
            onIndexChange?.( next , items[ next ] ) ;
        }
    } ;

    const { ref : stripRef , ...strip } = useSnapStrip( { current , onReach : goTo , signature : keys.join( '\n' ) } ) ;

    // The slide that had the focus goes out of reach : the next one takes it.
    const refocus = useRef( false ) ;

    useEffect( () =>
    {
        if ( refocus.current )
        {
            refocus.current = false ;
            stripRef.current?.children[ current ]?.querySelector( 'button' )?.focus( { preventScroll : true } ) ;
        }
    }
    , [ current , stripRef ] ) ;

    const section = useRef( null ) ;

    if ( count === 0 )
    {
        return (
            <div
                { ...rest }
                className = { cn( 'flex w-full items-center justify-center overflow-hidden rounded-box bg-base-200 text-base-content/60' , className ) }
                style     = { { aspectRatio , ...rest.style } }
            >
                { fallback ?? <MdImage aria-label={ labels.empty ?? 'No image' } className="size-16" role="img" /> }
            </div>
        ) ;
    }

    const several = count > 1 ;

    const nameOf = rank =>
    {
        const position = format( labels.position ?? '{0} of {1}' , rank + 1 , count ) ;
        const name     = items[ rank ].title ? format( labels.named ?? '{0}, {1}' , items[ rank ].title , position ) : position ;

        switch ( mediaKind( items[ rank ] ) )
        {
            case MEDIA_KINDS.AUDIO :
            {
                return format( labels.sound ?? 'Sound : {0}' , name ) ;
            }

            case MEDIA_KINDS.EMBED :
            case MEDIA_KINDS.VIDEO :
            {
                return format( labels.video ?? 'Video : {0}' , name ) ;
            }

            default :
            {
                return name ;
            }
        }
    } ;

    const plays = rank => viewer && PLAYED.includes( mediaKind( items[ rank ] ) ) ;

    const open = rank =>
    {
        goTo( rank ) ;
        setFailed( false ) ;

        if ( Viewer )
        {
            setOpened( true ) ;
            return ;
        }

        setLoading( true ) ;

        loadViewer().then(
            module =>
            {
                setLoading( false ) ;
                setViewer( () => module.default ) ;
                setOpened( true ) ;
            } ,
            () =>
            {
                setLoading( false ) ;
                setFailed( true ) ;
            } ) ;
    } ;

    const onClose = () =>
    {
        setOpened( false ) ;

        // The browser gives the focus back to what opened the viewer, out of reach if the file has changed.
        if ( !section.current?.contains( document.activeElement ) )
        {
            stripRef.current?.children[ current ]?.querySelector( 'button' )?.focus( { preventScroll : true } ) ;
        }
    } ;

    const onKeyDown = event =>
    {
        const step = STEPS[ event.key ] ;

        if ( !step || !several || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey )
        {
            return ;
        }

        event.preventDefault() ;

        refocus.current = Boolean( stripRef.current?.contains( document.activeElement ) ) && items[ current + step ] !== undefined ;

        goTo( current + step ) ;
    } ;

    const beside = thumbnails === THUMBNAILS.START ;
    const listed = several && Boolean( thumbnails ) ;
    const most   = Math.max( 2 , maxThumbnails ) ;
    const cut    = count > most ? most - 1 : count ;

    const thumbnailClass = active => cn(
        'relative cursor-pointer overflow-hidden rounded-field border-2 bg-base-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content' ,
        beside ? 'min-h-0 w-full flex-1 max-h-20' : 'aspect-square' ,
        active ? 'border-primary' : 'border-transparent hover:border-base-content/30' ,
    ) ;

    // The dialog stays out of the section : its keys are its own, and it is not as wide as the gallery.
    return (
        <>
            <section
                { ...rest }
                aria-label           = { title ?? labels.name ?? 'Gallery' }
                aria-roledescription = { labels.carousel ?? 'carousel' }
                className            = { cn( '@container w-full' , className ) }
                onFocus              = { viewer ? readAhead : undefined }
                onKeyDown            = { onKeyDown }
                onPointerEnter       = { viewer ? readAhead : undefined }
                ref                  = { section }
            >
                <div className={ cn( 'flex flex-col gap-2' , beside && '@md:flex-row-reverse' ) }>

                    <div className="relative min-w-0 flex-1 overflow-hidden rounded-box bg-base-200">

                        <div
                            { ...strip }
                            className = "flex w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                            ref       = { stripRef }
                            style     = { { aspectRatio } }
                        >
                            { items.map( ( item , rank ) =>
                            {
                                const picture = (
                                    <GalleryImage
                                        className = { FITS[ fit ] ?? FITS.contain }
                                        eager     = { ready && Math.abs( rank - current ) <= 1 }
                                        item      = { item }
                                        onReady   = { rank === current ? onReady : undefined }
                                        priority  = { priority && rank === defaultIndex }
                                        sizes     = { sizes }
                                    />
                                ) ;

                                return (
                                    // biome-ignore lint/a11y/useSemanticElements: a slide is a named group, as the W3C describes it.
                                    <div
                                        aria-label           = { nameOf( rank ) }
                                        aria-roledescription = { labels.slide ?? 'slide' }
                                        className            = "relative w-full flex-none snap-center snap-always"
                                        inert                = { rank !== current }
                                        key                  = { slots[ rank ] }
                                        role                 = "group"
                                    >
                                        { viewer ? (
                                            <button
                                                aria-busy  = { loading || undefined }
                                                aria-label = { format( plays( rank ) ? labels.play ?? 'Play : {0}' : labels.open ?? 'Enlarge : {0}' , nameOf( rank ) ) }
                                                className  = { cn( 'absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-base-content' , loading ? 'cursor-progress' : plays( rank ) ? 'cursor-pointer' : 'cursor-zoom-in' ) }
                                                onClick    = { () => open( rank ) }
                                                type       = "button"
                                            >
                                                { picture }
                                                { plays( rank ) && (
                                                    <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                                                        <span className="flex size-16 items-center justify-center rounded-full bg-black/60 text-white">
                                                            <MdPlayArrow className="size-10" />
                                                        </span>
                                                    </span>
                                                ) }
                                            </button>
                                        ) : <div className="absolute inset-0">{ picture }</div> }
                                    </div>
                                ) ;
                            } ) }
                        </div>

                        { several && (
                            <>
                                {/* A finger swipes ; the buttons stay for a screen reader. */}
                                <Button
                                    aria-disabled = { current === 0 || undefined }
                                    className     = "absolute top-1/2 left-2 -translate-y-1/2 bg-base-100/80 pointer-coarse:not-focus-visible:sr-only"
                                    icon          = { MdChevronLeft }
                                    onClick       = { () => goTo( current - 1 ) }
                                    shape         = "circle"
                                    title         = { labels.previous ?? 'Previous' }
                                />
                                <Button
                                    aria-disabled = { current === count - 1 || undefined }
                                    className     = "absolute top-1/2 right-2 -translate-y-1/2 bg-base-100/80 pointer-coarse:not-focus-visible:sr-only"
                                    icon          = { MdChevronRight }
                                    onClick       = { () => goTo( current + 1 ) }
                                    shape         = "circle"
                                    title         = { labels.next ?? 'Next' }
                                />
                                <span aria-hidden="true" className={ cn( 'pointer-events-none absolute right-2 bottom-2 rounded-field bg-black/60 px-2 py-0.5 text-sm text-white tabular-nums' , listed && '@md:hidden' ) }>
                                    { current + 1 } / { count }
                                </span>
                                <span className="sr-only" role="status">{ nameOf( current ) }</span>
                            </>
                        ) }
                    </div>

                    { listed && (
                        // biome-ignore lint/a11y/useSemanticElements: a fieldset is for a form.
                        <div
                            aria-label = { labels.choose ?? 'Choose a file' }
                            className  = { cn( 'hidden gap-2' , beside ? 'relative w-16 flex-none @md:block' : '@md:grid' ) }
                            role       = "group"
                            style      = { beside ? undefined : { gridTemplateColumns : `repeat( ${ most } , minmax( 0 , ${ THUMBNAIL_SIZE } ) )` } }
                        >
                            {/* Beside the image, the column takes its height and never makes it taller. */}
                            <div className={ beside ? 'absolute inset-0 flex flex-col gap-2' : 'contents' }>
                                { items.slice( 0 , cut ).map( ( item , rank ) => (
                                    <button
                                        aria-disabled = { rank === current || undefined }
                                        aria-label    = { nameOf( rank ) }
                                        className     = { thumbnailClass( rank === current ) }
                                        key           = { slots[ rank ] }
                                        onClick       = { () => goTo( rank ) }
                                        type          = "button"
                                    >
                                        <GalleryImage className="object-cover" item={ item } sizes={ THUMBNAIL_SIZE } small />
                                        { PLAYED.includes( mediaKind( item ) ) && (
                                            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                                                <MdPlayArrow className="size-6 rounded-full bg-black/60 text-white" />
                                            </span>
                                        ) }
                                    </button>
                                ) ) }
                                { cut < count && (
                                    <button
                                        aria-label = { format( labels.more ?? 'See the {0} others' , count - cut ) }
                                        className  = { thumbnailClass( current >= cut ) }
                                        onClick    = { () => ( viewer ? open( Math.max( cut , current ) ) : goTo( Math.max( cut , current ) ) ) }
                                        type       = "button"
                                    >
                                        <GalleryImage className="object-cover" item={ items[ cut ] } sizes={ THUMBNAIL_SIZE } small />
                                        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-black/60 font-semibold text-white">+{ count - cut }</span>
                                    </button>
                                ) }
                            </div>
                        </div>
                    ) }
                </div>

                { failed && <p className="mt-2 text-sm text-error" role="alert">{ labels.failed ?? 'The viewer could not open. Try again.' }</p> }
            </section>

            { viewer && Viewer && (
                <Viewer
                    navigation = { several }
                    { ...viewerProps }
                    index         = { current }
                    items         = { items }
                    onClose       = { onClose }
                    onIndexChange = { goTo }
                    open          = { opened }
                />
            ) }
        </>
    ) ;
} ;

MediaGallery.displayName = 'MediaGallery' ;

export default MediaGallery ;
