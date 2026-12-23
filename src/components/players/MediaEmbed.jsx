'use client' ;

/**
 * MediaEmbed — a video or a sound that lives on YouTube, Vimeo, SoundCloud or
 * Dailymotion, in the page. **Nothing is asked of the service before the reader
 * presses Play** : until then there is your image, a button and what pressing it
 * means. The player of the service then takes the same place and starts.
 *
 * `url` is the address of the page, as people share it, or the one of the player.
 * It is read, never copied into the frame : {@link module:helpers/players/readEmbed}.
 * An address no service knows is a plain link.
 *
 * ### What the reader agrees to
 *
 * | `consent` | |
 * |:--|:--|
 * | left out | a sentence under the image tells of the trackers, and pressing Play agrees to them, for this player only |
 * | `true` | no sentence : the reader has agreed before, in the banner of the site |
 * | `false` | no player, only the link to the page of the service |
 *
 * It may be a function of the service. Nothing is kept : `onConsent` tells the host
 * that the reader has agreed, and the host remembers it, or not.
 *
 * ### One at a time
 *
 * Pressing Play pauses the `VideoPlayer` or `AudioPlayer` of the page, and puts the
 * image back in place of another `MediaEmbed`. Starting one of those puts the image
 * back here too : what was playing stops, and its position is lost. Knowing it
 * would take a script of the service in the page.
 *
 * ### The keyboard
 *
 * It goes to the player of the service, which keeps every key : no page can take
 * one back from a frame.
 *
 * @module components/players/MediaEmbed
 *
 * @example
 * ```jsx
 * <MediaEmbed poster="/films/harbour.jpg" title="The harbour at dawn" url="https://youtu.be/aqz-KE-bpKQ" />
 *
 * // The banner of the site has the answer.
 * <MediaEmbed consent={ service => accepted.includes( service ) } url={ url } />
 * ```
 */

import { useEffect , useId , useRef , useState } from 'react' ;

import { MdMusicNote , MdOndemandVideo , MdOpenInNew , MdPlayArrow } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import parseWebAddress from '../../helpers/net/parseWebAddress' ;
import embedAddress    from '../../helpers/players/embedAddress' ;
import pagePlayback    from '../../helpers/players/pagePlayback' ;
import readEmbed       from '../../helpers/players/readEmbed' ;

import { EMBED_SERVICES } from '../../helpers/players/embedServices' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

const AUDIO = 'audio' ;

const AUTO = 'auto' ;

const LANDSCAPE = '16/9' ;
const PORTRAIT  = '9/16' ;

/**
 * What the frame may do, besides the full screen.
 * @type {string}
 */
const ALLOWED = 'autoplay; encrypted-media; picture-in-picture' ;

/**
 * YouTube refuses to play for a page that does not say where it is.
 * @type {string}
 */
const REFERRER_POLICY = 'strict-origin-when-cross-origin' ;

/**
 * A link to another site, in another tab.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {string} props.href
 * @param {Object} props.labels
 * @returns {React.JSX.Element}
 */
const OutsideLink = ( { children , className , href , labels } ) => (
    <a className={ cn( 'link' , className ) } href={ href } rel="noopener noreferrer" target="_blank">
        { children }
        <MdOpenInNew aria-hidden="true" className="ms-1 inline size-3.5" />
        <span className="sr-only">{ ` (${ labels.newTab ?? 'new tab' })` }</span>
    </a>
) ;

/**
 * The image, then the player, of an address a service knows.
 *
 * @param {Object} props - Those of `MediaEmbed`, with what was read of the address.
 * @returns {React.JSX.Element}
 */
const EmbedPlayer = ( { address , aspectRatio , className , consent , embed , exclusive , labels , onConsent , poster , service , title , ...rest } ) =>
{
    const { height , kind , page } = embed ;

    const { label , name , owner , policy } = service ;

    const noticeId = useId() ;

    const frame = useRef( null ) ;

    const [ started , setStarted ] = useState( false ) ;
    const [ offline , setOffline ] = useState( false ) ;

    const agreed  = ( typeof consent === 'function' ? consent( name ) : consent ) ?? null ;
    const refused = agreed === false ;
    const asking  = agreed === null ;
    const open    = started && !refused ;

    useEffect( () =>
    {
        if ( !open || !exclusive )
        {
            return undefined ;
        }

        const turn = { pause : () => setStarted( false ) } ;

        pagePlayback.claim( turn ) ;

        return () => pagePlayback.release( turn ) ;
    }
    , [ exclusive , open ] ) ;

    // The button that had the focus is gone.
    useEffect( () =>
    {
        if ( open )
        {
            frame.current?.focus( { preventScroll : true } ) ;
        }
    }
    , [ open ] ) ;

    const start = () =>
    {
        const cut = navigator.onLine === false ;

        setOffline( cut ) ;

        if ( cut )
        {
            return ;
        }

        if ( asking )
        {
            onConsent?.( name ) ;
        }

        setStarted( true ) ;
    } ;

    const Icon = kind === AUDIO ? MdMusicNote : MdOndemandVideo ;

    const ratio = aspectRatio ?? embed.aspectRatio ?? LANDSCAPE ;

    const fills = !height && ratio === AUTO ;

    const playName = title
        ? format( labels.playOn ?? 'Play “{0}” on {1}' , title , label )
        : format( labels.playHere ?? 'Play on {0}' , label ) ;

    const notice = service.advertising
        ? labels.noticeAdvertising ?? 'By pressing Play, you agree that {0} stores trackers on your device, for advertising too.'
        : labels.notice ?? 'By pressing Play, you agree that {0} stores trackers on your device.' ;

    return (
        <div { ...rest } className={ cn( 'flex w-full flex-col gap-2' , !aspectRatio && embed.aspectRatio === PORTRAIT && 'max-w-xs' , className ) }>
            <div
                className =
                {
                    cn(
                        'relative flex w-full overflow-clip bg-neutral text-neutral-content' ,
                        fills ? 'flex-1' : 'shrink-0' ,
                        !height && 'min-h-50' ,
                        // Nothing may cover the player, not even at its corners.
                        !open && 'rounded-box' ,
                    )
                }
                style = { height ? { height } : fills ? undefined : { aspectRatio : ratio } }
            >
                { open ? (
                    <iframe
                        allow           = { ALLOWED }
                        allowFullScreen
                        className       = "absolute inset-0 size-full border-0"
                        ref             = { frame }
                        referrerPolicy  = { REFERRER_POLICY }
                        src             = { address }
                        title           = { title ? `${ title } — ${ label }` : label }
                    />
                ) : (
                    <>
                        { poster && (
                            <>
                                { /* biome-ignore lint/performance/noImgElement: the host's own address, not for next/image to rewrite. */ }
                                <img alt="" className="absolute inset-0 size-full object-cover" loading="lazy" src={ poster } />
                                <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
                            </>
                        ) }
                        <div className={ cn( 'relative m-auto flex max-w-full flex-col items-center gap-3 p-4 text-center' , poster && 'text-white' ) }>
                            { !poster && <Icon aria-hidden="true" className="size-8 opacity-70" /> }
                            { title && <p className="line-clamp-2 font-medium wrap-anywhere">{ title }</p> }
                            { refused ? (
                                <p className="max-w-prose text-sm">
                                    { format( labels.refused ?? 'You have not agreed to the trackers of {0} : it plays on its own site.' , label ) }
                                </p>
                            ) : (
                                <Button
                                    aria-describedby = { asking ? noticeId : undefined }
                                    color            = "primary"
                                    icon             = { MdPlayArrow }
                                    iconClassName    = "size-6"
                                    onClick          = { start }
                                    size             = "md"
                                    title            = { playName }
                                >
                                    { labels.play ?? 'Play' }
                                </Button>
                            ) }
                            <p className="text-sm empty:hidden" role="status">
                                { offline && !refused ? labels.offline ?? 'No connection : it cannot start.' : null }
                            </p>
                        </div>
                    </>
                ) }
            </div>

            { /* Kept once it plays : the page does not move, and the link serves when the service cannot play it here. */ }
            <div className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                { asking && (
                    <p className="min-w-0 flex-1 basis-60 text-base-content/70" id={ noticeId }>
                        { format( notice , owner ? `${ label } (${ owner })` : label ) }
                        { policy && <>{ ' ' }<OutsideLink href={ policy } labels={ labels }>{ labels.policy ?? 'Its privacy policy' }</OutsideLink></> }
                    </p>
                ) }
                { page && <OutsideLink className="ms-auto" href={ page } labels={ labels }>{ format( labels.view ?? 'See it on {0}' , label ) }</OutsideLink> }
            </div>
        </div>
    ) ;
} ;

EmbedPlayer.displayName = 'EmbedPlayer' ;

/**
 * @param {Object} props
 * @param {string} [props.aspectRatio] - `16/9` by default, `9/16` for a YouTube Short. `auto` takes the height `className` leaves. A sound has the height its service gives.
 * @param {string} [props.className]
 * @param {boolean|Function} [props.consent] - Whether the reader has agreed to the trackers of the service, or `( service ) => boolean|undefined`. Left out, or `undefined`, pressing Play agrees.
 * @param {boolean} [props.exclusive=true] - One player at a time in the page.
 * @param {Function} [props.onConsent] - `( service ) => void` when the reader agrees by pressing Play.
 * @param {string} [props.path='components.embed'] - i18n path the labels are read from.
 * @param {string} [props.poster] - Your image. The one of the service would tell it who opens the page.
 * @param {ReadonlyArray<import('../../helpers/players/embedServices').EmbedService>} [props.services=EMBED_SERVICES] - Those read : fewer, or with yours.
 * @param {string} [props.title] - The name of the video or of the sound.
 * @param {string} props.url - Its page, or its player.
 * @param {Object} [props.rest] - Other props go to the root.
 * @returns {?React.JSX.Element}
 */
const MediaEmbed =
({
    aspectRatio ,
    className ,
    consent ,
    exclusive = true ,
    onConsent ,
    path = 'components.embed' ,
    poster ,
    services = EMBED_SERVICES ,
    title ,
    url ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { locale } = useNumberFormat() ;

    const embed   = readEmbed( url , { services } ) ;
    const address = embedAddress( embed , { autoPlay : true , locale : locale?.split( '-' )[ 0 ] , services } ) ;

    if ( !address )
    {
        const page = parseWebAddress( url )?.href ;

        return page ? <OutsideLink className={ cn( 'wrap-anywhere' , className ) } href={ page } labels={ labels }>{ title ?? page }</OutsideLink> : null ;
    }

    return (
        <EmbedPlayer
            { ...rest }
            address     = { address }
            aspectRatio = { aspectRatio }
            className   = { className }
            consent     = { consent }
            embed       = { embed }
            exclusive   = { exclusive }
            key         = { url }
            labels      = { labels }
            onConsent   = { onConsent }
            poster      = { poster }
            service     = { services.find( ( { name } ) => name === embed.service ) }
            title       = { title }
        />
    ) ;
} ;

MediaEmbed.displayName = 'MediaEmbed' ;

export default MediaEmbed ;
