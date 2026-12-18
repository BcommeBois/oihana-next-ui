'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import ImageViewer , { ZOOM_ACTUAL_SIZE } from '@/components/images/ImageViewer' ;

import ImageViewerModal , { IMAGE_VIEWER_PRESENTATIONS } from '@/components/images/ImageViewerModal' ;

import useModal from '@/components/modals/hooks/useModal' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

/**
 * The photographs of the album : a picsum id, and the shape of the frame —
 * landscapes and portraits mixed, so the fit is seen on both.
 * @type {Array<[ number , number , number ]>}
 */
const PHOTOS =
[
    [ 1015 , 1600 , 1000 ] ,
    [ 1025 , 1000 , 1500 ] ,
    [ 1035 , 1600 , 1067 ] ,
    [ 1043 , 1600 , 900  ] ,
    [ 1050 , 1000 , 1400 ] ,
    [ 1069 , 1600 , 1067 ] ,
    [ 1074 , 1600 , 1000 ] ,
    [ 1080 , 1000 , 1500 ] ,
    [ 1084 , 1600 , 1067 ] ,
    [ 110  , 1600 , 1000 ] ,
    [ 129  , 1000 , 1400 ] ,
    [ 137  , 1600 , 900  ] ,
] ;

/**
 * How many images the album of the paged demo adds each time.
 * @type {number}
 */
const PAGE_SIZE = 4 ;

/**
 * An image of the album, at its size and at half of it — a `srcSet` lets the
 * browser take what the frame needs.
 *
 * @param {[ number , number , number ]} photo
 * @param {number} rank - From 1.
 * @param {Object} labels
 * @returns {import('@/components/images/ImageViewer').ImageViewerItem}
 */
const toItem = ( [ id , width , height ] , rank , labels ) =>
{
    const at = ( w , h ) => `https://picsum.photos/id/${ id }/${ w }/${ h }` ;

    return {
        alt     : format( labels.alt ?? '' , rank ) ,
        caption : format( labels.caption ?? '' , rank ) ,
        id ,
        sizes   : '100vw' ,
        src     : at( width , height ) ,
        srcSet  : `${ at( width / 2 , height / 2 ) } ${ width / 2 }w, ${ at( width , height ) } ${ width }w` ,
        title   : format( labels.title ?? '' , rank ) ,
    } ;
} ;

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
 * A button opening the album in one presentation of `ImageViewerModal`.
 *
 * @param {Object} props
 * @param {Array} props.items
 * @param {string} props.label
 * @param {string} props.presentation
 * @returns {JSX.Element}
 */
const PresentationButton = ( { items , label , presentation } ) =>
{
    const { modalRef , open } = useModal() ;

    return (
        <>
            <Button onClick={ open } size="sm" style="soft">
                { label }
            </Button>

            <ImageViewerModal
                caption
                items        = { items }
                navigation
                presentation = { presentation }
                ref          = { modalRef }
            />
        </>
    ) ;
} ;

/**
 * Lab demo of the image viewer : one image to zoom into, zoom levels to pick
 * from within chosen bounds, an album to browse,
 * the three presentations in a dialog, and an album its host loads by pages.
 *
 * @module demo/images/ImageViewerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.images.imageViewer'] - Dot notation path to the demo locale.
 */
const ImageViewerDemo = ( { path = 'demo.images.imageViewer' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const album         = t.album ?? {} ;
    const levels        = t.levels ?? {} ;
    const paged         = t.paged ?? {} ;
    const photo         = t.photo ?? {} ;
    const presentations = t.presentations ?? {} ;
    const single        = t.single ?? {} ;

    const all = PHOTOS.map( ( value , index ) => toItem( value , index + 1 , photo ) ) ;

    const six = all.slice( 0 , 6 ) ;

    const lone = [ { ...all[ 0 ] , alt : single.title , title : single.title } ] ;

    const [ loaded , setLoaded ] = useState( PAGE_SIZE ) ;

    const page = all.slice( 0 , loaded ) ;

    const loadMore = () => setLoaded( value => Math.min( all.length , value + PAGE_SIZE ) ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ single.description } title={ t.sections?.single }>
                <ImageViewer className="h-96 rounded-box border border-base-300 overflow-hidden" items={ lone } />
            </Section>

            <Section description={ levels.description } title={ t.sections?.levels }>
                <ImageViewer
                    className    = "h-96 rounded-box border border-base-300 overflow-hidden"
                    items        = { [ all[ 3 ] ] }
                    maxZoom      = { 3 }
                    minZoom      = { 0.5 }
                    toolbarProps = { { showZoomLevels : true } }
                    zoomLevels   = { [ 0.5 , 0.75 , 1 , ZOOM_ACTUAL_SIZE , 1.5 , 2 , 3 ] }
                />
            </Section>

            <Section description={ album.description } title={ t.sections?.album }>
                <p className="text-sm text-base-content/60">{ album.keys }</p>
                <ImageViewer
                    caption
                    className  = "h-[28rem] rounded-box border border-base-300 overflow-hidden"
                    items      = { six }
                    navigation
                />
            </Section>

            <Section description={ presentations.description } title={ t.sections?.presentations }>
                <div className="flex flex-wrap gap-2">
                    { Object.values( IMAGE_VIEWER_PRESENTATIONS ).map( presentation => (
                        <PresentationButton
                            items        = { six }
                            key          = { presentation }
                            label        = { presentations[ presentation ] ?? presentation }
                            presentation = { presentation }
                        />
                    ) ) }
                </div>
            </Section>

            <Section description={ paged.description } title={ t.sections?.paged }>
                <div>
                    <Badge color="info" style="soft">
                        { format( paged.loaded ?? '{0} / {1}' , page.length , all.length ) }
                    </Badge>
                </div>
                <ImageViewer
                    className  = "h-[28rem] rounded-box border border-base-300 overflow-hidden"
                    items      = { page }
                    navigation
                    onReachEnd = { loadMore }
                    toolbar    = "bottom"
                />
            </Section>

        </Container>
    ) ;
} ;

export default ImageViewerDemo ;
