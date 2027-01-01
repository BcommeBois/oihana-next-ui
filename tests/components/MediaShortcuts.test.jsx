import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import mediaViewer from '../../src/@locale/components/mediaViewer' ;

import MediaShortcuts from '../../src/components/media/MediaShortcuts' ;
import viewerShortcuts from '../../src/helpers/media/viewerShortcuts' ;

import { withLocale } from '../support/locale' ;

const OPTIONS = { album : true , captions : true , info : true , textSize : true } ;

const render = ( kind , lang ) => renderToStaticMarkup( withLocale( { components : { mediaViewer : mediaViewer[ lang ] } } , <MediaShortcuts shortcuts={ viewerShortcuts( kind , OPTIONS ) } /> ) ) ;

describe( 'MediaShortcuts' , () =>
{
    test( 'the keys in the language of the page, a sign with its name aside' , () =>
    {
        const html = render( 'pdf' , 'fr' ) ;

        expect( html ).toContain( 'Raccourcis clavier' ) ;
        expect( html ).toContain( 'Page préc.' ) ;
        expect( html ).toContain( '<span aria-hidden="true">←</span><span class="sr-only">Flèche gauche</span>' ) ;
        expect( html ).toContain( 'Ctrl' ) ;
        expect( render( 'video' , 'fr' ) ).toContain( 'Espace' ) ;
    } ) ;

    test( 'every shortcut has its text, in both languages' , () =>
    {
        for ( const kind of [ 'audio' , 'image' , 'pdf' , 'text' , 'video' ] )
        {
            for ( const album of [ true , false ] )
            {
                for ( const { name } of viewerShortcuts( kind , { ...OPTIONS , album } ) )
                {
                    expect( mediaViewer.fr.shortcutNames[ name ] ).toBeString() ;
                    expect( mediaViewer.en.shortcutNames[ name ] ).toBeString() ;
                }
            }
        }
    } ) ;
} ) ;
