'use client' ;

import { useRef } from 'react' ;

import { MdDownload } from 'react-icons/md' ;

import Button from '@/components/Button' ;

import VideoPlayer from '@/components/players/VideoPlayer' ;

import VideoPlayerModal , { VIDEO_PLAYER_PRESENTATIONS } from '@/components/players/VideoPlayerModal' ;

import MediaButton     from '@/components/players/controls/MediaButton' ;
import MediaPlayButton from '@/components/players/controls/MediaPlayButton' ;
import MediaTimeSlider from '@/components/players/controls/MediaTimeSlider' ;

import useModal from '@/components/modals/hooks/useModal' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useMediaElement from '@/hooks/useMediaElement' ;

import Container from '@/display/Container' ;

/**
 * The trailer of an open film, and what comes with it.
 */
const FILM = '/videos/bunny.mp4' ;

/** In seconds. */
const FILM_LENGTH = 33 ;

const POSTER = '/videos/bunny.jpg' ;

const TRACKS =
[
    { label : 'Français' , src : '/videos/bunny.fr.vtt' , srcLang : 'fr' } ,
    { label : 'English'  , src : '/videos/bunny.en.vtt' , srcLang : 'en' } ,
] ;

/**
 * An address where there is nothing.
 */
const MISSING = '/videos/missing.mp4' ;

/**
 * The credit asked for by the licence of the film, CC-BY 3.0.
 */
const CREDIT = '(c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ;

/**
 * The keys of the player, and the label of each.
 */
const SHORTCUTS =
[
    { id : 'play'       , keys : [ 'Space' , 'K' ] } ,
    { id : 'skip'       , keys : [ '←' , '→' ] } ,
    { id : 'jump'       , keys : [ 'J' , 'L' ] } ,
    { id : 'volume'     , keys : [ '↑' , '↓' ] } ,
    { id : 'mute'       , keys : [ 'M' ] } ,
    { id : 'fullscreen' , keys : [ 'F' ] } ,
    { id : 'captions'   , keys : [ 'C' ] } ,
    { id : 'tenths'     , keys : [ '0' , '9' ] } ,
] ;

/**
 * A section of the demo : its title, a sentence, and what it shows.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {React.ReactNode} [props.description]
 * @param {React.ReactNode} props.title
 * @returns {JSX.Element}
 */
const Section = ( { children , description , title } ) => (
    <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold border-b-2 border-primary pb-2">
            { title }
        </h3>
        { description && <p className="text-base-content/70">{ description }</p> }
        { children }
    </div>
) ;

/**
 * A `<video>`, the hook, and two of the controls laid out under it.
 *
 * @param {Object} props
 * @param {string} props.title
 * @returns {JSX.Element}
 */
const Assembly = ( { title } ) =>
{
    const video = useRef( null ) ;

    const media = useMediaElement( video ) ;

    return (
        <div className="max-w-xl overflow-hidden rounded-box bg-neutral text-neutral-content">
            <video aria-label={ title } className="block aspect-video w-full" playsInline poster={ POSTER } preload="metadata" ref={ video } src={ FILM }>
                <track kind="captions" label={ TRACKS[ 0 ].label } src={ TRACKS[ 0 ].src } srcLang={ TRACKS[ 0 ].srcLang } />
            </video>
            <div className="flex items-center gap-2 p-2">
                <MediaPlayButton media={ media } />
                <MediaTimeSlider className="flex-1" color="secondary" media={ media } />
            </div>
        </div>
    ) ;
} ;

/**
 * A button opening the film in one presentation of `VideoPlayerModal`.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {string} props.presentation
 * @param {string} props.title
 * @returns {JSX.Element}
 */
const PresentationButton = ( { label , presentation , title } ) =>
{
    const { modalRef , open } = useModal() ;

    return (
        <>
            <Button onClick={ open } size="sm" style="soft">
                { label }
            </Button>

            <VideoPlayerModal
                autoPlay
                poster       = { POSTER }
                presentation = { presentation }
                ref          = { modalRef }
                src          = { FILM }
                title        = { title }
                tracks       = { TRACKS }
            />
        </>
    ) ;
} ;

/**
 * Lab demo of the video player : complete, without a poster, where it was left, in a narrow
 * column, on a missing file, its parts laid out by hand, the three
 * presentations in a dialog, and behind a page.
 *
 * @module demo/players/VideoPlayerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.players.videoPlayer'] - Dot notation path to the demo locale.
 */
const VideoPlayerDemo = ( { path = 'demo.players.videoPlayer' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const background    = t.background ?? {} ;
    const full          = t.full ?? {} ;
    const presentations = t.presentations ?? {} ;

    const download = <MediaButton as="a" download href={ FILM } icon={ MdDownload } label={ full.download } /> ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ full.description } title={ t.sections?.full }>
                <div className="flex max-w-4xl flex-col gap-2">
                    <VideoPlayer
                        actions   = { download }
                        className = "rounded-box"
                        poster    = { POSTER }
                        src       = { FILM }
                        title     = { t.film }
                        tracks    = { TRACKS }
                    />
                    <p className="text-xs text-base-content/60">{ CREDIT }</p>
                </div>
                <p className="text-sm text-base-content/60">{ full.keys }</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    { SHORTCUTS.map( ( { id , keys } ) => (
                        <li className="flex items-center gap-1" key={ id }>
                            { keys.map( key => <kbd className="kbd kbd-sm" key={ key }>{ key }</kbd> ) }
                            <span className="ms-1">{ full.shortcuts?.[ id ] }</span>
                        </li>
                    ) ) }
                </ul>
            </Section>

            <Section description={ t.bare?.description } title={ t.sections?.bare }>
                <VideoPlayer
                    className = "max-w-2xl rounded-box"
                    controls  = { { pictureInPicture : false , rate : false } }
                    src       = { FILM }
                    startTime = { 9 }
                    title     = { t.film }
                />
            </Section>

            <Section description={ t.known?.description } title={ t.sections?.known }>
                <VideoPlayer
                    className = "max-w-2xl rounded-box"
                    duration  = { FILM_LENGTH }
                    poster    = { POSTER }
                    preload   = "none"
                    src       = { FILM }
                    title     = { t.film }
                />
            </Section>

            <Section description={ t.resume?.description } title={ t.sections?.resume }>
                <VideoPlayer
                    className = "max-w-2xl rounded-box"
                    poster    = { POSTER }
                    resumeKey = "lab-bunny"
                    src       = { FILM }
                    title     = { t.film }
                />
            </Section>

            <Section description={ t.narrow?.description } title={ t.sections?.narrow }>
                <VideoPlayer
                    className = "max-w-xs rounded-box"
                    poster    = { POSTER }
                    src       = { FILM }
                    title     = { t.film }
                    tracks    = { TRACKS }
                />
            </Section>

            <Section description={ t.error?.description } title={ t.sections?.error }>
                <VideoPlayer
                    actions   = { download }
                    className = "max-w-xl rounded-box"
                    src       = { MISSING }
                    title     = { t.film }
                />
            </Section>

            <Section description={ t.assembly?.description } title={ t.sections?.assembly }>
                <Assembly title={ t.film } />
            </Section>

            <Section description={ presentations.description } title={ t.sections?.presentations }>
                <div className="flex flex-wrap gap-2">
                    { Object.values( VIDEO_PLAYER_PRESENTATIONS ).map( presentation => (
                        <PresentationButton
                            key          = { presentation }
                            label        = { presentations[ presentation ] ?? presentation }
                            presentation = { presentation }
                            title        = { t.film }
                        />
                    ) ) }
                </div>
            </Section>

            <Section description={ background.description } title={ t.sections?.background }>
                <div className="relative grid h-80 place-items-center overflow-hidden rounded-box bg-neutral">
                    <VideoPlayer background poster={ POSTER } src={ FILM } videoClassName="brightness-50" />
                    <div className="relative flex flex-col items-center gap-2 p-6 text-center text-white">
                        <p className="text-3xl font-bold">{ background.heading }</p>
                        <p>{ background.text }</p>
                    </div>
                </div>
            </Section>

        </Container>
    ) ;
} ;

export default VideoPlayerDemo ;
