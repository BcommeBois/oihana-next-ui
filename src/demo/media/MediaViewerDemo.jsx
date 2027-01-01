'use client' ;

import { useState } from 'react' ;

import { MdDownload } from 'react-icons/md' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import { NAVIGATION_POSITIONS } from '@/components/images/ImageViewer' ;

import MediaViewer from '@/components/media/MediaViewer' ;

import MediaViewerModal , { MEDIA_VIEWER_PRESENTATIONS } from '@/components/media/MediaViewerModal' ;

import useModal from '@/components/modals/hooks/useModal' ;

import Toggle from '@/components/checkboxes/Toggle' ;

import useI18n from '@/contexts/locale/useI18n' ;

import mediaKind , { MEDIA_KINDS } from '@/helpers/files/mediaKind' ;
import fromSchema                  from '@/helpers/media/fromSchema' ;
import { EMBED_SERVICES }          from '@/helpers/players/embedServices' ;
import readEmbed                   from '@/helpers/players/readEmbed' ;

import Container from '@/display/Container' ;

import bunnyPeaks from '../players/bunnyPeaks' ;

const POSTER = '/videos/bunny.jpg' ;

const STUDIO = Object.freeze( { name : 'Blender Foundation' } ) ;

const LICENSE = 'CC-BY 3.0' ;

/**
 * The files of the album, as an API gives them : schema.org medias, one of each
 * kind, and one that has no viewer. Their names and texts are in the locale.
 */
const MEDIAS =
[
    {
        '@type'         : 'ImageObject' ,
        _key            : 'image' ,
        author          : STUDIO ,
        contentSize     : 82292 ,
        contentUrl      : POSTER ,
        copyrightHolder : STUDIO ,
        created         : '2026-12-23T08:44:00Z' ,
        encodingFormat  : 'image/jpeg' ,
        height          : 720 ,
        license         : LICENSE ,
        width           : 1280 ,
    } ,
    {
        '@type'         : 'VideoObject' ,
        _key            : 'video' ,
        author          : STUDIO ,
        caption         :
        [
            { contentUrl : '/videos/bunny.fr.vtt' , inLanguage : 'fr' , name : 'Français' } ,
            { contentUrl : '/videos/bunny.en.vtt' , inLanguage : 'en' , name : 'English' } ,
        ] ,
        contentSize     : 4038495 ,
        contentUrl      : '/videos/bunny.mp4' ,
        created         : '2026-12-23T08:42:00Z' ,
        duration        : 'PT33S' ,
        encodingFormat  : 'video/mp4' ,
        height          : 720 ,
        license         : LICENSE ,
        thumbnail       : POSTER ,
        width           : 1280 ,
    } ,
    {
        '@type'         : 'VideoObject' ,
        _key            : 'film' ,
        author          : STUDIO ,
        embedUrl        : 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' ,
        license         : LICENSE ,
        nature          : 'embedded' ,
        thumbnail       : POSTER ,
    } ,
    {
        '@type'         : 'AudioObject' ,
        _key            : 'sound' ,
        author          : STUDIO ,
        contentSize     : 542042 ,
        contentUrl      : '/sounds/bunny.m4a' ,
        created         : '2026-12-23T09:09:00Z' ,
        duration        : 33 ,
        encodingFormat  : 'audio/mp4' ,
        license         : LICENSE ,
        peaks           : bunnyPeaks ,
        thumbnail       : POSTER ,
    } ,
    {
        '@type'         : 'MediaObject' ,
        _key            : 'document' ,
        contentSize     : 1583 ,
        contentUrl      : '/documents/sample.pdf' ,
        created         : '2026-10-13T07:45:00Z' ,
        encodingFormat  : 'application/pdf' ,
        numberOfPages   : 2 ,
    } ,
    {
        '@type'         : 'MediaObject' ,
        _key            : 'notes' ,
        contentSize     : 1020 ,
        contentUrl      : '/documents/notes.md' ,
        created         : '2026-12-23T10:00:00Z' ,
        encodingFormat  : 'text/markdown' ,
    } ,
    {
        '@type'         : 'MediaObject' ,
        _key            : 'table' ,
        contentSize     : 420 ,
        contentUrl      : '/documents/cities.csv' ,
        created         : '2026-12-23T10:00:00Z' ,
        encodingFormat  : 'text/csv' ,
    } ,
    {
        '@type'         : 'MediaObject' ,
        _key            : 'archive' ,
        contentSize     : 776 ,
        contentUrl      : '/documents/sample.zip' ,
        created         : '2026-10-13T07:45:00Z' ,
        encodingFormat  : 'application/zip' ,
    } ,
] ;

/** The colours of a PDF can be inverted. */
const PDF_PROPS = Object.freeze( { toolbarProps : { showInvert : true } } ) ;

/** The size of the texts, kept from one to the next. */
const TEXT_PROPS = Object.freeze( { displayKey : 'oihana-next-ui:lab:reading' , showContrast : true , showTextSize : true } ) ;

/**
 * What shows each kind of file : the component, and the colour of its badge.
 */
const READERS = Object.freeze(
{
    [ MEDIA_KINDS.AUDIO ] : { color : 'secondary' , name : 'AudioPlayer' } ,
    [ MEDIA_KINDS.EMBED ] : { color : 'accent'    , name : 'MediaEmbed'  } ,
    [ MEDIA_KINDS.FILE  ] : { color : 'neutral'   , name : 'EmptyState'  } ,
    [ MEDIA_KINDS.IMAGE ] : { color : 'success'   , name : 'ImageViewer' } ,
    [ MEDIA_KINDS.PDF   ] : { color : 'error'     , name : 'PdfViewer'   } ,
    [ MEDIA_KINDS.TEXT  ] : { color : 'info'      , name : 'TextViewer'  } ,
    [ MEDIA_KINDS.VIDEO ] : { color : 'primary'   , name : 'VideoPlayer' } ,
} ) ;

const IMAGE = 'image' ;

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
 * What shows the file : its kind, the service for one of another site, and the component.
 *
 * @param {Object} props
 * @param {Object} props.file - A file of the viewer.
 * @param {Object} [props.labels] - The name of each kind.
 * @returns {JSX.Element}
 */
const KindBadge = ( { file , labels } ) =>
{
    const kind = mediaKind( file ) ;

    const { color , name } = READERS[ kind ] ;

    const site    = readEmbed( file.url )?.service ;
    const service = EMBED_SERVICES.find( entry => entry.name === site )?.label ;

    return (
        <p className="flex flex-wrap items-center gap-2" role="status">
            <Badge color={ color }>{ [ labels?.[ kind ] ?? kind , service ].filter( Boolean ).join( ' · ' ) }</Badge>
            <code className="text-sm text-base-content/70">{ name }</code>
        </p>
    ) ;
} ;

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
 * Lab demo of the viewer of every file : an album that mixes them, what is said
 * of each, the three presentations in a dialog, and a file alone.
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
    const [ told , setTold ]       = useState( true ) ;
    const [ skipped , setSkipped ] = useState( false ) ;
    const [ shown , setShown ]     = useState( 0 ) ;

    const presentations = t.presentations ?? {} ;

    // `caption` of the video : its subtitles, already there.
    const items = MEDIAS.map( media => (
    {
        caption     : t.captions?.[ media._key ] ,
        description : t.descriptions?.[ media._key ] ,
        keywords    : t.keywords?.[ media._key ] ,
        name        : t.files?.[ media._key ] ,
        ...media ,
    } ) ) ;

    const file = fromSchema( items[ shown ] ) ;

    const skip = event =>
    {
        setSkipped( event.target.checked ) ;

        // The file shown is one of those passed over.
        if ( event.target.checked && mediaKind( file ) === MEDIA_KINDS.FILE )
        {
            setShown( 0 ) ;
        }
    } ;

    const only = ( ...keys ) => items.filter( ( { _key } ) => keys.includes( _key ) ) ;

    const chosen =
    {
        image : [ 'dimensions' , 'size' , 'copyright' ] ,
        video : [ 'duration' , { key : 'license' , label : t.info?.license , value : ( { record } ) => record.license } ] ,
    } ;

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
                    <Toggle checked={ told } color="primary" label={ t.album?.info } onChange={ event => setTold( event.target.checked ) } />
                    <Toggle checked={ skipped } color="primary" label={ t.album?.skip } onChange={ skip } />
                </div>
                <KindBadge file={ file } labels={ t.kinds } />
                <MediaViewer
                    actions            = { actions }
                    className          = "h-[70vh] rounded-box border border-base-300"
                    index              = { shown }
                    info               = { told }
                    items              = { items }
                    navigation
                    navigationPosition = { large ? NAVIGATION_POSITIONS.BOTH : NAVIGATION_POSITIONS.TOOLBAR }
                    onIndexChange      = { setShown }
                    pdfProps           = { PDF_PROPS }
                    schema
                    shortcuts
                    skipUnsupported    = { skipped }
                    textProps          = { TEXT_PROPS }
                />
                <p className="text-xs text-base-content/60">{ CREDIT }</p>
            </Section>

            <Section description={ t.info?.description } title={ t.sections?.info }>
                <MediaViewer actions={ actions } className="h-[60vh] rounded-box border border-base-300" info={ { fields : chosen } } items={ only( IMAGE , VIDEO ) } navigation schema />
            </Section>

            <Section description={ presentations.description } title={ t.sections?.presentations }>
                <div className="flex flex-wrap gap-2">
                    { Object.values( MEDIA_VIEWER_PRESENTATIONS ).map( presentation => (
                        <PresentationButton
                            actions      = { actions }
                            info
                            items        = { items }
                            key          = { presentation }
                            label        = { presentations[ presentation ] ?? presentation }
                            presentation = { presentation }
                            schema
                            shortcuts
                        />
                    ) ) }
                </div>
            </Section>

            <Section description={ t.alone?.description } title={ t.sections?.alone }>
                <MediaViewer actions={ actions } className="h-96 max-w-3xl rounded-box border border-base-300" items={ only( VIDEO ) } schema />
            </Section>

        </Container>
    ) ;
} ;

export default MediaViewerDemo ;
