import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import mediaGallery from '../../src/@locale/components/mediaGallery' ;

import MediaGallery , { THUMBNAILS } from '../../src/components/media/MediaGallery' ;

import { withLocale } from '../support/locale' ;

const render = element => renderToStaticMarkup( withLocale( { components : { mediaGallery : mediaGallery.fr } } , element ) ) ;

const photos = count => Array.from( { length : count } , ( _ , rank ) => ( { src : `/${ rank + 1 }.jpg` , title : `Vue ${ rank + 1 }` } ) ) ;

const FILES = [ ...photos( 2 ) , { poster : '/p.jpg' , src : '/f.mp4' , title : 'Le film' } ] ;

const countOf = ( html , text ) => html.split( text ).length - 1 ;

describe( 'MediaGallery' , () =>
{
    test( 'a large image that opens the viewer, and a named thumbnail for each file' , () =>
    {
        const html = render( <MediaGallery items={ FILES } title="Fauteuil" /> ) ;

        expect( html ).toContain( 'aria-label="Fauteuil" aria-roledescription="carrousel"' ) ;
        expect( html ).toContain( 'aria-label="Agrandir : Vue 1, 1 sur 3"' ) ;
        expect( html ).toContain( 'aria-label="Lire : Vidéo : Le film, 3 sur 3"' ) ;
        expect( html ).toContain( 'aria-label="Choisir un fichier"' ) ;
        expect( html ).toMatch( /<button aria-disabled="true" aria-label="Vue 1, 1 sur 3"/ ) ;
        expect( countOf( html , 'inert=""' ) ).toBe( 2 ) ;
        expect( html ).not.toContain( '<video' ) ;
        expect( html ).not.toContain( '<dialog' ) ;
    } ) ;

    test( 'the first image waits its turn, unless it has the priority' , () =>
    {
        expect( render( <MediaGallery items={ FILES } /> ) ).not.toContain( 'loading="eager"' ) ;

        const html = render( <MediaGallery items={ FILES } priority /> ) ;

        expect( countOf( html , 'loading="eager"' ) ).toBe( 1 ) ;
        expect( html ).toMatch( /<img[^>]*fetchPriority="high"[^>]*src="\/1.jpg"/i ) ;
    } ) ;

    test( 'too many thumbnails : the last one says how many are left' , () =>
    {
        const html = render( <MediaGallery items={ photos( 12 ) } /> ) ;

        expect( html ).toContain( 'aria-label="Voir les 5 autres"' ) ;
        expect( html ).toContain( '+5<' ) ;
        expect( render( <MediaGallery items={ photos( 8 ) } /> ) ).not.toContain( 'autres' ) ;
        expect( render( <MediaGallery items={ photos( 8 ) } maxThumbnails={ 4 } thumbnails={ THUMBNAILS.START } /> ) ).toContain( '+5<' ) ;
    } ) ;

    test( 'one file : nothing to choose from ; none : the room is kept' , () =>
    {
        const one = render( <MediaGallery items={ photos( 1 ) } /> ) ;

        expect( one ).toContain( 'Agrandir' ) ;
        expect( one ).not.toContain( 'Suivant' ) ;
        expect( one ).not.toContain( 'Choisir' ) ;
        expect( one ).not.toContain( '1 / 1' ) ;

        expect( render( <MediaGallery /> ) ).toContain( 'aria-label="Pas d’image"' ) ;
        expect( render( <MediaGallery fallback={ <b>rien</b> } /> ) ).toContain( '<b>rien</b>' ) ;
    } ) ;

    test( 'without thumbnails, and without the viewer' , () =>
    {
        const html = render( <MediaGallery index={ 1 } items={ FILES } thumbnails={ false } viewer={ false } /> ) ;

        expect( html ).not.toContain( 'Choisir' ) ;
        expect( html ).not.toContain( 'Agrandir' ) ;
        expect( html ).not.toContain( 'Lire :' ) ;
        expect( html ).toMatch( /role="status">Vue 2, 2 sur 3</ ) ;
    } ) ;

    test( 'schema.org medias, with the copies of each image' , () =>
    {
        const copies = [ { contentUrl : '/s.jpg' , height : 100 , width : 100 } , { contentUrl : '/l.jpg' , height : 900 , width : 900 } ] ;

        const html = render( <MediaGallery items={ [ { contentUrl : '/o.jpg' , encodingFormat : 'image/jpeg' , name : 'Vue' , thumbnail : copies } , { contentUrl : '/z.zip' , encodingFormat : 'application/zip' , name : 'Archive' } ] } schema sizes="50vw" /> ) ;

        expect( html ).toMatch( /sizes="50vw" srcSet="\/l.jpg 900w, \/s.jpg 100w" src="\/l.jpg"/i ) ;
        expect( html ).toMatch( /sizes="5rem"/ ) ;
        expect( html ).toContain( '>Archive</span>' ) ;
    } ) ;
} ) ;
