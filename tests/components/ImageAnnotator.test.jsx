import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import imageAnnotator from '../../src/@locale/components/imageAnnotator' ;

import AnnotatorOptions from '../../src/components/media/annotator/AnnotatorOptions' ;
import AnnotatorTools   from '../../src/components/media/annotator/AnnotatorTools' ;
import useAnnotations   from '../../src/components/media/annotator/useAnnotations' ;

import { DEFAULT_COLORS , DEFAULT_SHAPES , SHAPES , TOOLS , thicknessFor } from '../../src/components/media/annotator/tools' ;

import ImageAnnotator      from '../../src/components/media/ImageAnnotator' ;
import ImageAnnotatorModal from '../../src/components/media/ImageAnnotatorModal' ;

import { withLocale } from '../support/locale' ;
import { runHook }    from '../support/hook' ;

const labels = imageAnnotator.fr ;

const render = element => renderToStaticMarkup( withLocale( { components : { imageAnnotator : labels } } , element ) ) ;

const IMAGE = { height : 600 , width : 1200 } ;

const keysOf = value => ( value && typeof value === 'object' ? Object.entries( value ).flatMap( ( [ key , inner ] ) => [ key , ...keysOf( inner ).map( name => `${ key }.${ name }` ) ] ) : [] ) ;

const add = annotation => list => [ ...list , annotation ] ;

const idsOf = state => state.current.list.map( ( { id } ) => id ) ;

describe( 'useAnnotations' , () =>
{
    test( 'each change is a step, undone and done again' , () =>
    {
        const state = runHook( () => useAnnotations() ) ;

        state.current.commit( add( { id : 1 } ) ) ;
        state.current.commit( add( { id : 2 } ) ) ;
        state.current.undo() ;
        expect( idsOf( state ) ).toEqual( [ 1 ] ) ;

        state.current.redo() ;
        expect( idsOf( state ) ).toEqual( [ 1 , 2 ] ) ;
        expect( state.current.canRedo ).toBe( false ) ;

        state.current.undo() ;
        state.current.commit( add( { id : 3 } ) ) ;
        expect( state.current.canRedo ).toBe( false ) ;
    } ) ;

    test( 'the same list is no step, nor is an undo with nothing to undo' , () =>
    {
        const state = runHook( () => useAnnotations() ) ;

        state.current.commit( list => list ) ;
        state.current.undo() ;
        expect( state.current.canUndo ).toBe( false ) ;
        expect( state.current.canRedo ).toBe( false ) ;
    } ) ;

    test( 'a key pressed ten times is one step, until something else is done' , () =>
    {
        const state = runHook( () => useAnnotations( [ { x : 0 } ] ) ) ;
        const right = () => state.current.commit( ( [ one ] ) => [ { ...one , x : one.x + 1 } ] , 'right' ) ;

        right() ;
        right() ;
        state.current.undo() ;
        expect( state.current.list[ 0 ].x ).toBe( 0 ) ;
        expect( state.current.canUndo ).toBe( false ) ;

        right() ;
        expect( state.current.canUndo ).toBe( true ) ;
    } ) ;

    test( 'annotations without an id get one' , () =>
    {
        expect( idsOf( runHook( () => useAnnotations( [ { id : 2 } , {} , {} ] ) ) ) ).toEqual( [ 2 , 3 , 4 ] ) ;
    } ) ;
} ) ;

describe( 'ImageAnnotator' , () =>
{
    test( 'waits for the image, and the dialog holds nothing while it is closed' , () =>
    {
        const html = render( <ImageAnnotator src="/a.jpg" /> ) ;

        expect( html ).toContain( 'aria-busy="true"' ) ;
        expect( html ).toContain( 'aria-label="Annoter l’image"' ) ;
        expect( render( <ImageAnnotatorModal src="/a.jpg" /> ) ).not.toContain( 'aria-busy' ) ;
    } ) ;

    test( 'a named button for each tool, and what cannot be done keeps the focus' , () =>
    {
        const html = render( <AnnotatorTools canClear={ false } canRedo={ false } canRemove={ false } canUndo labels={ labels } shape="ellipse" shapes={ DEFAULT_SHAPES } tool="arrow" tools={ [ 'select' , 'arrow' , 'shape' ] } /> ) ;

        expect( html ).toContain( 'aria-label="Flèche"' ) ;
        expect( html ).toContain( 'aria-label="Formes"' ) ;
        expect( html ).not.toContain( 'Masquer' ) ;
        expect( html.split( 'aria-disabled="true"' ).length - 1 ).toBe( 3 ) ;
        expect( html ).not.toContain( ' disabled=' ) ;
    } ) ;

    test( 'the colours for a drawing, the look for what hides' , () =>
    {
        const view    = { most : 4 , percent : 81 , scale : 0.81 , whole : true } ;
        const options = kind => render( <AnnotatorOptions color="#ef2b2d" colors={ DEFAULT_COLORS } image={ IMAGE } filled={ false } kind={ kind } labels={ labels } look="plain" shapes={ DEFAULT_SHAPES } size={ thicknessFor( 'thick' , IMAGE ) } view={ view } /> ) ;

        expect( options( 'arrow' ) ).toMatch( /aria-label="Rouge" aria-pressed="true"/ ) ;
        expect( options( 'arrow' ) ).toContain( '81 %' ) ;
        expect( options( 'arrow' ) ).not.toContain( 'Cercle' ) ;
        expect( options( 'ellipse' ) ).toMatch( /aria-label="Cercle"[^>]* aria-pressed="true"/ ) ;
        expect( options( 'ellipse' ) ).toContain( 'Forme pleine' ) ;
        expect( options( 'line' ) ).not.toContain( 'Forme pleine' ) ;
        expect( options( 'hide' ) ).not.toContain( 'Rouge' ) ;
        expect( options( 'hide' ) ).toContain( 'Plein' ) ;
    } ) ;

    test( 'a thickness follows the size of the image' , () =>
    {
        expect( thicknessFor( 'medium' , { height : 3600 , width : 100 } ) ).toBe( 21 ) ;
        expect( thicknessFor( 'unknown' , IMAGE ) ).toBe( 7 ) ;
    } ) ;

    test( 'every tool and every colour has a name in both languages' , () =>
    {
        expect( keysOf( imageAnnotator.fr ).sort() ).toEqual( keysOf( imageAnnotator.en ).sort() ) ;

        for ( const { colors , shapes , tools } of Object.values( imageAnnotator ) )
        {
            expect( Object.keys( tools ).sort() ).toEqual( Object.keys( TOOLS ).sort() ) ;
            expect( Object.keys( shapes ).sort() ).toEqual( Object.keys( SHAPES ).sort() ) ;
            expect( DEFAULT_COLORS.every( ( { id } ) => colors[ id ] ) ).toBe( true ) ;
        }
    } ) ;
} ) ;
