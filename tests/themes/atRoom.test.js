import { describe , expect , test } from 'bun:test' ;

import atRoom , { fitsRoom , isByRoom , propsAtRoom } from '../../src/themes/helpers/atRoom' ;

const COLUMNS = { xs : 1 , md : 2 , xl : 3 } ;

describe( 'atRoom' , () =>
{
    test( 'the object itself when the room is unknown : its classes by breakpoint are right' , () =>
    {
        expect( atRoom( COLUMNS ) ).toBe( COLUMNS ) ;
        expect( atRoom( COLUMNS , null ) ).toBe( COLUMNS ) ;
    } ) ;

    test( 'the value of the step, or of the closest below' , () =>
    {
        expect( [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' , 'xxl' ].map( room => atRoom( COLUMNS , room ) ) ).toEqual( [ 1 , 1 , 2 , 2 , 3 , 3 ] ) ;
        expect( atRoom( { sm : 2 } , 'xs' ) ).toBeUndefined() ;
        expect( atRoom( { xs : true , md : false } , 'lg' ) ).toBe( false ) ;
    } ) ;

    test( 'nothing but a responsive object is read' , () =>
    {
        const style = { width : 3 } ;
        const mixed = { xs : 1 , color : 'red' } ;

        for ( const value of [ 3 , 'row' , null , undefined , style , mixed , {} , [ 1 , 2 ] ] )
        {
            expect( atRoom( value , 'md' ) ).toBe( value ) ;
            expect( isByRoom( value ) ).toBe( false ) ;
        }
    } ) ;

    test( 'all the props of a layout' , () =>
    {
        const style = { width : 3 } ;
        const props = { cols : COLUMNS , direction : { xs : 'col' , md : 'row' } , gap : 4 , style } ;

        expect( propsAtRoom( props ) ).toBe( props ) ;
        expect( propsAtRoom( props , 'sm' ) ).toEqual( { cols : 1 , direction : 'col' , gap : 4 , style } ) ;
    } ) ;

    test( 'a component of two shapes' , () =>
    {
        expect( fitsRoom( null , 'sm' ) ).toBeUndefined() ;
        expect( fitsRoom( 'xs' , 'sm' ) ).toBe( false ) ;
        expect( fitsRoom( 'sm' , 'sm' ) ).toBe( true ) ;
        expect( fitsRoom( 'xxl' , 'sm' ) ).toBe( true ) ;
    } ) ;
} ) ;
