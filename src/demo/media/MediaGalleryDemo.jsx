'use client' ;

import { useMemo , useState } from 'react' ;

import Container from '@/display/Container' ;

import SegmentedControl from '@/components/SegmentedControl' ;

import MediaGallery , { THUMBNAILS } from '@/components/media/MediaGallery' ;

import useI18n from '@/contexts/locale/useI18n' ;

const NONE = 'none' ;

const PLACES = Object.freeze( [ THUMBNAILS.BOTTOM , THUMBNAILS.START , NONE ] ) ;

const VIEWS = Object.freeze( [ 'front' , 'side' , 'fabric' , 'room' ] ) ;

const LINEN = 'linen' ;

const SAGE = 'sage' ;

/**
 * The credit asked for by the licence of the film, CC-BY 3.0.
 */
const CREDIT = '(c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ;

/**
 * The images of an armchair in one finish.
 *
 * @param {string} finish
 * @param {Object} [names] - The name of each view.
 * @returns {Object[]}
 */
const photosOf = ( finish , names ) => VIEWS.map( view => ( { src : `/products/armchair-${ finish }-${ view }.svg` , title : names?.[ view ] , type : 'image/svg+xml' } ) ) ;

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
 * The lab's page of `MediaGallery` : photos, videos and a document together, in
 * little room, driven by the page, and with one image or none.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.mediaGallery'] - Dot notation path to the demo locale.
 * @returns {JSX.Element}
 */
const MediaGalleryDemo = ( { path = 'demo.media.mediaGallery' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { album = {} , chosen = {} , views } = t ;

    const [ place , setPlace ] = useState( THUMBNAILS.BOTTOM ) ;
    const [ index , setIndex ] = useState( 0 ) ;

    const photos = useMemo( () => photosOf( SAGE , views ) , [ views ] ) ;

    const files = useMemo( () =>
    [
        photos[ 0 ] ,
        { duration : 32 , poster : '/videos/bunny.jpg' , src : '/videos/bunny.mp4' , title : views?.video , type : 'video/mp4' } ,
        ...photos.slice( 1 ) ,
        { poster : '/videos/bunny.jpg' , title : views?.film , url : 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' } ,
        { src : '/documents/sample.pdf' , title : views?.notice , type : 'application/pdf' } ,
        ...photosOf( LINEN , views ) ,
    ]
    , [ photos , views ] ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ album.description } title={ t.sections?.album }>
                <SegmentedControl
                    ariaLabel = { album.place }
                    items     = { PLACES.map( key => ( { key , label : album.places?.[ key ] ?? key } ) ) }
                    onChange  = { setPlace }
                    value     = { place }
                />
                <MediaGallery className="max-w-2xl" items={ files } thumbnails={ place === NONE ? false : place } title={ t.sections?.album } viewerProps={ { info : true } } />
                <p className="text-xs text-base-content/60">{ CREDIT }</p>
            </Section>

            <Section description={ t.narrow?.description } title={ t.sections?.narrow }>
                <MediaGallery className="max-w-xs" items={ files } title={ t.sections?.narrow } />
            </Section>

            <Section description={ chosen.description } title={ t.sections?.chosen }>
                <SegmentedControl
                    ariaLabel = { chosen.choice }
                    items     = { VIEWS.map( ( view , rank ) => ( { key : rank , label : views?.[ view ] ?? view } ) ) }
                    onChange  = { setIndex }
                    value     = { index }
                />
                <MediaGallery aspectRatio="4/3" className="max-w-xl" fit="cover" index={ index } items={ photos } onIndexChange={ setIndex } thumbnails={ false } title={ t.sections?.chosen } viewer={ false } />
            </Section>

            <Section description={ t.few?.description } title={ t.sections?.few }>
                <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
                    <MediaGallery items={ photos.slice( 0 , 1 ) } title={ views?.front } />
                    <MediaGallery />
                </div>
            </Section>

        </Container>
    ) ;
} ;

export default MediaGalleryDemo ;
