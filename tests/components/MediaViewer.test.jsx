import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import mediaViewer from '../../src/@locale/components/mediaViewer' ;

import MediaViewer from '../../src/components/media/MediaViewer' ;

import MediaViewerModal , { MEDIA_VIEWER_PRESENTATIONS } from '../../src/components/media/MediaViewerModal' ;

import { withLocale } from '../support/locale' ;

const items =
[
    { src : '/a.jpg' , title : 'Harbour' , type : 'image/jpeg' } ,
    { poster : '/b.jpg' , src : '/b.mp4' , title : 'Film' , type : 'video/mp4' } ,
    { duration : 33 , src : '/c.mp3' , title : 'Waves' , type : 'audio/mpeg' } ,
    { src : '/d.pdf' , title : 'Plan' , type : 'application/pdf' } ,
    { title : 'Archive.zip' , type : 'application/zip' } ,
] ;

const render = element => renderToStaticMarkup( withLocale( { components : { mediaViewer : mediaViewer.fr } } , element ) ) ;

const show = ( index , props ) => render( <MediaViewer index={ index } items={ items } navigation { ...props } /> ) ;

describe( 'MediaViewer' , () =>
{
    test( 'an image keeps the image viewer, with its zoom' , () =>
    {
        const html = show( 0 ) ;

        expect( html ).toContain( 'src="/a.jpg"' ) ;
        expect( html ).toContain( 'Zoomer' ) ;
        expect( html ).toContain( '1 / 5' ) ;
    } ) ;

    test( 'a video and a sound have their player, and no zoom' , () =>
    {
        const video = show( 1 ) ;

        expect( video ).toMatch( /<video[^>]*poster="\/b.jpg"/ ) ;
        expect( video ).toContain( 'src="/b.mp4"' ) ;
        expect( video ).not.toContain( 'Zoomer' ) ;

        const sound = show( 2 ) ;

        expect( sound ).toMatch( /<audio[^>]*src="\/c.mp3"/ ) ;
        expect( sound ).toContain( '0:33' ) ;
    } ) ;

    test( 'one file at a time' , () =>
    {
        const html = show( 1 ) ;

        expect( html ).not.toContain( '/a.jpg' ) ;
        expect( html ).not.toContain( '/c.mp3' ) ;
        expect( html ).not.toContain( '/d.pdf' ) ;
    } ) ;

    test( 'a PDF keeps the pointer, and one full screen button ; the album\'s buttons leave its pages' , () =>
    {
        const html = show( 3 ) ;

        expect( html ).toContain( 'data-viewer-own-pointer' ) ;
        expect( html.match( /aria-label="(Plein écran|Full screen)"/g ) ).toHaveLength( 1 ) ;
        expect( html ).toContain( 'aria-label="Fichier suivant"' ) ;
        expect( html ).not.toContain( 'top-1/2 left-2' ) ;
        expect( show( 1 ) ).toContain( 'top-1/2 left-2' ) ;
    } ) ;

    test( 'the album\'s buttons are in the toolbar whatever is shown, and on the sides too except on a PDF' , () =>
    {
        const buttons = index => show( index ).match( /aria-label="Fichier suivant"/g ) ;

        expect( [ 0 , 1 , 2 , 3 , 4 ].map( index => buttons( index ).length ) ).toEqual( [ 2 , 2 , 2 , 1 , 2 ] ) ;

        // The large ones may go, or be the only ones.
        expect( show( 0 , { navigationPosition : 'toolbar' } ) ).not.toContain( 'top-1/2 left-2' ) ;
        expect( show( 0 , { navigationPosition : 'sides' } ).match( /aria-label="Fichier suivant"/g ) ).toHaveLength( 1 ) ;
    } ) ;

    test( 'without a toolbar, the album\'s buttons stay on the sides of a PDF' , () =>
    {
        expect( show( 3 , { toolbar : false } ) ).toContain( 'top-1/2 left-2' ) ;
    } ) ;

    test( 'a file nothing can show has its name, and the buttons of the host' , () =>
    {
        const html = show( 4 , { actions : item => <a href="/get">{ `Get ${ item.title }` }</a> } ) ;

        expect( html ).toContain( 'Archive.zip' ) ;
        expect( html ).toContain( 'Ce type de fichier ne peut pas être affiché ici.' ) ;
        expect( html ).toContain( 'Get Archive.zip' ) ;
    } ) ;

    test( 'the buttons of the host follow the file shown' , () =>
    {
        const actions = item => <a href={ item.src }>Get it</a> ;

        expect( show( 0 , { actions } ) ).toContain( 'href="/a.jpg"' ) ;
        expect( show( 2 , { actions } ) ).toContain( 'href="/c.mp3"' ) ;
    } ) ;

    test( 'a text has its reader, without its download button when the host gives buttons' , () =>
    {
        const text = [ { src : '/notes.md' , title : 'Notes' , type : 'text/plain' } ] ;

        expect( render( <MediaViewer items={ text } /> ) ).toContain( 'aria-label="Download"' ) ;

        const html = render( <MediaViewer actions={ () => <button type="button">Save</button> } items={ text } skipUnsupported /> ) ;

        expect( html ).toContain( 'aria-label="Text tools"' ) ;
        expect( html ).not.toContain( 'aria-label="Download"' ) ;
    } ) ;

    test( 'props for a kind of file' , () =>
    {
        expect( show( 1 , { videoProps : { controls : { rate : false } } } ) ).not.toContain( 'Speed' ) ;
        expect( show( 1 ) ).toContain( 'Speed' ) ;
    } ) ;

    test( 'skipUnsupported : the files with only a card are not counted, and the index stays the one of the list' , () =>
    {
        const files = [ items[ 4 ] , items[ 0 ] , items[ 4 ] , items[ 1 ] ] ;

        const at = index => render( <MediaViewer index={ index } items={ files } navigation skipUnsupported /> ) ;

        expect( at( 1 ) ).toContain( '1 / 2' ) ;
        expect( at( 1 ) ).toContain( 'src="/a.jpg"' ) ;
        expect( at( 3 ) ).toContain( '2 / 2' ) ;
        expect( at( 3 ) ).toContain( 'src="/b.mp4"' ) ;

        // Asked for one it passes over : the next one that can be shown.
        expect( at( 2 ) ).toContain( 'src="/b.mp4"' ) ;
        expect( at( 0 ) ).not.toContain( 'Archive.zip' ) ;

        expect( render( <MediaViewer items={ [ items[ 4 ] ] } navigation skipUnsupported /> ) ).not.toContain( 'Archive.zip' ) ;
    } ) ;

    test( 'schema : medias read as they come, the media in the record of the file' , () =>
    {
        const medias = [ { _key : '1' , contentUrl : '/1' , encodingFormat : 'image/webp' , name : 'Front' } , { _key : '2' , contentUrl : '/2' , encodingFormat : 'video/mp4' , name : 'Film' } ] ;

        const actions = item => <a href={ `/get/${ item.record._key }` }>Get it</a> ;

        const at = ( index , schema = true ) => render( <MediaViewer actions={ actions } index={ index } items={ medias } navigation schema={ schema } /> ) ;

        expect( at( 0 ) ).toContain( 'src="/1"' ) ;
        expect( at( 1 ) ).toMatch( /<video[^>]*src="\/2"/ ) ;
        expect( at( 1 ) ).toContain( 'href="/get/2"' ) ;
        expect( at( 1 , { addressOf : url => `/relay${ url }` } ) ).toContain( 'src="/relay/2"' ) ;
    } ) ;

    test( 'a file nothing here can show keeps the buttons of the host' , () =>
    {
        const medias = [ { _key : '3' , contentUrl : '/3.zip' , encodingFormat : 'application/zip' , name : 'Archive' } ] ;

        const html = render( <MediaViewer actions={ item => <a href={ item.src }>Get it</a> } items={ medias } schema /> ) ;

        // In the toolbar, and on the card.
        expect( html.split( 'href="/3.zip"' ) ).toHaveLength( 3 ) ;
    } ) ;

    test( 'info : the band and the button, and nothing of them without it' , () =>
    {
        const files = [ { caption : 'At dawn' , height : 3000 , size : 482113 , src : '/a.jpg' , title : 'Harbour' , type : 'image/jpeg' , width : 4000 } ] ;

        const html = info => render( <MediaViewer info={ info } items={ files } /> ) ;

        expect( html( false ) ).not.toContain( 'At dawn' ) ;
        expect( html( false ) ).not.toContain( 'Informations' ) ;

        expect( html( true ) ).toContain( 'JPEG · 4000 × 3000 · ' ) ;
        expect( html( true ) ).toContain( 'At dawn' ) ;
        expect( html( true ) ).toContain( '>Harbour</p>' ) ;
        expect( html( true ) ).toContain( 'aria-expanded="false"' ) ;
        expect( html( true ) ).toContain( 'Informations' ) ;

        expect( html( { strip : false } ) ).not.toContain( 'At dawn' ) ;
        expect( html( { panel : false } ) ).not.toContain( 'aria-expanded' ) ;
        expect( html( { title : false } ) ).not.toContain( '>Harbour</p>' ) ;
    } ) ;

    test( 'shortcuts : the button, closed, and none of it without them' , () =>
    {
        const files = [ { src : '/a.jpg' , title : 'Harbour' } ] ;

        expect( render( <MediaViewer items={ files } /> ) ).not.toContain( 'Raccourcis clavier' ) ;

        const html = render( <MediaViewer items={ files } shortcuts /> ) ;

        expect( html ).toContain( 'Raccourcis clavier' ) ;
        expect( html ).toContain( 'aria-expanded="false"' ) ;
        expect( html ).not.toContain( '<kbd' ) ;
    } ) ;

    test( 'a PDF has one download button : the one of the host, else its own' , () =>
    {
        const OWN = 'Download the PDF' ;

        const texts = { components : { document : { download : OWN } , mediaViewer : mediaViewer.fr } } ;

        const plan = props => renderToStaticMarkup( withLocale( texts , <MediaViewer index={ 3 } items={ items } { ...props } /> ) ) ;

        const actions = <a href="/d.pdf">Get it</a> ;

        expect( plan() ).toContain( OWN ) ;
        expect( plan( { actions : () => null } ) ).toContain( OWN ) ;
        expect( plan( { actions } ) ).not.toContain( OWN ) ;
        expect( plan( { actions , pdfProps : { toolbarProps : { showDownload : true } } } ) ).toContain( OWN ) ;
    } ) ;

    test( 'a video of another site : nothing asked of it, and nothing over its player' , () =>
    {
        const film = { poster : '/f.jpg' , title : 'The film' , url : 'https://youtu.be/aqz-KE-bpKQ' } ;

        const html = render( <MediaViewer items={ [ film , items[ 0 ] ] } navigation /> ) ;

        expect( html ).toContain( 'aria-label="Play “The film” on YouTube"' ) ;
        expect( html ).toContain( 'src="/f.jpg"' ) ;
        expect( html ).not.toContain( '<iframe' ) ;
        expect( html ).not.toContain( 'top-1/2 left-2' ) ;
        expect( html.match( /aria-label="Fichier suivant"/g ) ).toHaveLength( 1 ) ;

        expect( render( <MediaViewer embedProps={ { consent : false } } items={ [ film ] } /> ) ).not.toContain( 'Play “' ) ;
    } ) ;

    test( 'a media of a site nobody knows : its card, with a link to its page' , () =>
    {
        const film = { name : 'The film' , nature : 'embedded' } ;

        const html = render( <MediaViewer items={ [ { ...film , embedUrl : 'https://example.com/9' } ] } schema /> ) ;

        expect( html ).toContain( 'href="https://example.com/9"' ) ;
        expect( html ).toContain( 'The film' ) ;
        expect( render( <MediaViewer items={ [ { ...film , embedUrl : 'javascript:alert(1)' } ] } schema /> ) ).not.toContain( 'javascript' ) ;
    } ) ;

    test( 'nothing to show, and nothing breaks' , () =>
    {
        expect( render( <MediaViewer /> ) ).toContain( 'aria-label="Visionneuse"' ) ;
    } ) ;
} ) ;

describe( 'MediaViewerModal' , () =>
{
    test.each( Object.values( MEDIA_VIEWER_PRESENTATIONS ) )( '%p : the title of the file, which is not asked for while it is closed' , presentation =>
    {
        const html = render( <MediaViewerModal defaultIndex={ 1 } items={ items } navigation presentation={ presentation } /> ) ;

        expect( html ).toContain( '<dialog' ) ;
        expect( html ).toContain( 'Film' ) ;
        expect( html ).not.toContain( '<video' ) ;
        expect( html ).not.toContain( '/b.mp4' ) ;
    } ) ;

    test( 'skipUnsupported : the title is the one of the file shown instead' , () =>
    {
        const html = render( <MediaViewerModal items={ [ items[ 4 ] , items[ 1 ] ] } navigation skipUnsupported /> ) ;

        expect( html ).toContain( 'Film' ) ;
        expect( html ).not.toContain( 'Archive.zip' ) ;
    } ) ;
} ) ;
