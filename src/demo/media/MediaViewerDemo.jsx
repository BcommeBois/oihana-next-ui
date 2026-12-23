'use client' ;

import { useState } from 'react' ;

import { MdDownload } from 'react-icons/md' ;

import Button from '@/components/Button' ;

import { NAVIGATION_POSITIONS } from '@/components/images/ImageViewer' ;

import MediaViewer from '@/components/media/MediaViewer' ;

import MediaViewerModal , { MEDIA_VIEWER_PRESENTATIONS } from '@/components/media/MediaViewerModal' ;

import useModal from '@/components/modals/hooks/useModal' ;

import Toggle from '@/components/checkboxes/Toggle' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

const POSTER = '/videos/bunny.jpg' ;

/**
 * The files of the album, without their names : one of each kind, and one that
 * has no viewer.
 */
const FILES =
[
    { id : 'image'    , src : POSTER , type : 'image/jpeg' } ,
    {
        id     : 'video' ,
        poster : POSTER ,
        src    : '/videos/bunny.mp4' ,
        tracks :
        [
            { label : 'Français' , src : '/videos/bunny.fr.vtt' , srcLang : 'fr' } ,
            { label : 'English'  , src : '/videos/bunny.en.vtt' , srcLang : 'en' } ,
        ] ,
        type   : 'video/mp4' ,
    } ,
    { id : 'sound'    , poster : POSTER , src : '/sounds/bunny.m4a' , type : 'audio/mp4' } ,
    { id : 'document' , src : '/documents/sample.pdf' , type : 'application/pdf' } ,
    { id : 'archive'  , type : 'application/zip' } ,
] ;

const VIDEO = 'video' ;

/**
 * The credit asked for by the licence of the film, CC-BY 3.0.
 */
const CREDIT = '(c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ;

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
 * A button opening the album in one presentation of `MediaViewerModal`.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {Object} props.rest - The props of the viewer.
 * @returns {JSX.Element}
 */
const PresentationButton = ( { label , ...rest } ) =>
{
    const { modalRef , open } = useModal() ;

    return (
        <>
            <Button onClick={ open } size="sm" style="soft">
                { label }
            </Button>

            <MediaViewerModal { ...rest } navigation ref={ modalRef } />
        </>
    ) ;
} ;

/**
 * Lab demo of the viewer of every file : an album that mixes them, the three
 * presentations in a dialog, and a file alone.
 *
 * @module demo/media/MediaViewerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.mediaViewer'] - Dot notation path to the demo locale.
 */
const MediaViewerDemo = ( { path = 'demo.media.mediaViewer' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ large , setLarge ]     = useState( true ) ;
    const [ skipped , setSkipped ] = useState( false ) ;

    const presentations = t.presentations ?? {} ;

    const items = FILES.map( file => ( { ...file , title : t.files?.[ file.id ] } ) ) ;

    const actions = item => ( item.src ? (
        <Button
            as              = "a"
            download
            href            = { item.src }
            icon            = { MdDownload }
            shape           = "square"
            size            = "sm"
            style           = "ghost"
            title           = { t.download }
            tooltip         = { t.download }
            tooltipAlign    = "end"
            tooltipPosition = "bottom"
        />
    ) : null ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ t.album?.description } title={ t.sections?.album }>
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                    <Toggle checked={ large } color="primary" label={ t.album?.large } onChange={ event => setLarge( event.target.checked ) } />
                    <Toggle checked={ skipped } color="primary" label={ t.album?.skip } onChange={ event => setSkipped( event.target.checked ) } />
                </div>
                <MediaViewer
                    actions            = { actions }
                    className          = "h-[70vh] rounded-box border border-base-300"
                    items              = { items }
                    navigation
                    navigationPosition = { large ? NAVIGATION_POSITIONS.BOTH : NAVIGATION_POSITIONS.TOOLBAR }
                    skipUnsupported    = { skipped }
                />
                <p className="text-xs text-base-content/60">{ CREDIT }</p>
            </Section>

            <Section description={ presentations.description } title={ t.sections?.presentations }>
                <div className="flex flex-wrap gap-2">
                    { Object.values( MEDIA_VIEWER_PRESENTATIONS ).map( presentation => (
                        <PresentationButton
                            actions      = { actions }
                            items        = { items }
                            key          = { presentation }
                            label        = { presentations[ presentation ] ?? presentation }
                            presentation = { presentation }
                        />
                    ) ) }
                </div>
            </Section>

            <Section description={ t.alone?.description } title={ t.sections?.alone }>
                <MediaViewer actions={ actions } className="h-96 max-w-3xl rounded-box border border-base-300" items={ items.filter( ( { id } ) => id === VIDEO ) } />
            </Section>

        </Container>
    ) ;
} ;

export default MediaViewerDemo ;
