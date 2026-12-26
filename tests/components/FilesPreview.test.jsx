import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FileDropzone from '../../src/components/media/FileDropzone' ;
import UploadQueue  from '../../src/components/media/UploadQueue' ;
import media        from '../../src/@locale/components/media' ;

import { UPLOAD_STATUS } from '../../src/hooks/useUploadQueue' ;

import { withLocale } from '../support/locale' ;

const load = () => Promise.reject( new Error( 'not asked for' ) ) ;

const file = new File( [ 'x' ] , 'harbour.mp4' , { type : 'video/mp4' } ) ;

const entry = ( props = {} ) => ( { file , id : 'a' , info : null , loaded : 0 , name : file.name , preview : null , ratio : 0 , size : 1 , status : UPLOAD_STATUS.READY , type : file.type , ...props } ) ;

const render = element => renderToStaticMarkup( withLocale( { components : { media : media.en } } , element ) ) ;

const renderQueue = ( props , preview ) => render( <UploadQueue preview={ preview } queue={ { cancel() {} , items : [ entry( props ) ] , remove() {} } } /> ) ;

describe( 'the files of a list' , () =>
{
    test( 'open only with preview' , () =>
    {
        expect( renderQueue() ).not.toContain( 'See “harbour.mp4”' ) ;
        expect( renderQueue( {} , load ) ).toContain( 'aria-label="See “harbour.mp4”"' ) ;

        const value = [ { file , id : 'a' } ] ;

        expect( render( <FileDropzone value={ value } /> ) ).not.toContain( 'See “harbour.mp4”' ) ;
        expect( render( <FileDropzone preview={ load } value={ value } /> ) ).toContain( 'aria-label="See “harbour.mp4”"' ) ;
    } ) ;

    test( 'keep the state of a file in sight, whatever its path' , () =>
    {
        const html = renderQueue( { path : `${ 'Reports/'.repeat( 20 ) }harbour.mp4` , status : UPLOAD_STATUS.REFUSED } ) ;

        const line = html.match( /<span class="[^"]*items-baseline[^"]*">.*?<\/span><\/span>/ )[ 0 ] ;

        expect( line ).toContain( 'flex-wrap' ) ;
        expect( line ).toContain( 'Reports/Reports' ) ;
        expect( line ).not.toMatch( /shrink-0|truncate/ ) ;
        expect( line.match( /wrap-anywhere/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'show what was read' , () =>
    {
        const info = { duration : 65 , playable : false } ;

        const html = renderQueue( { info , preview : 'blob:poster' } ) ;

        expect( html ).toContain( ' · 1:05' ) ;
        expect( html ).toContain( 'not playable in this browser' ) ;
        expect( html ).toContain( 'src="blob:poster"' ) ;

        expect( render( <FileDropzone value={ [ { file , id : 'a' , info , url : 'blob:poster' } ] } /> ) ).toContain( ' · 1:05' ) ;
    } ) ;

    test( 'being prepared : removed before it is asked to leave, cancelled after' , () =>
    {
        const waiting = renderQueue( { status : UPLOAD_STATUS.PREPARING } ) ;

        expect( waiting ).toContain( 'Preparing…' ) ;
        expect( waiting ).toContain( 'Preparing “harbour.mp4”' ) ;
        expect( waiting ).toContain( 'Remove “harbour.mp4”' ) ;

        const asked = renderQueue( { asked : true , status : UPLOAD_STATUS.PREPARING } ) ;

        expect( asked ).toContain( 'Cancel the upload of “harbour.mp4”' ) ;
        expect( asked ).not.toContain( 'Remove “harbour.mp4”' ) ;
    } ) ;

    test( 'a text for each state, in both languages' , () =>
    {
        for ( const { uploadQueue } of Object.values( media ) )
        {
            expect( Object.keys( uploadQueue.status ).sort() ).toEqual( Object.values( UPLOAD_STATUS ).sort() ) ;
        }
    } ) ;
} ) ;
