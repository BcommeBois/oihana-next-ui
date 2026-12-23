import { describe , expect , test } from 'bun:test' ;

import fileKey  from '../../../src/helpers/media/fileKey' ;
import keptRank from '../../../src/helpers/media/keptRank' ;

describe( 'keptRank' , () =>
{
    test( 'the file is followed, else the first one' , () =>
    {
        expect( keptRank( [ 'a' , 'b' ] , { key : 'b' , rank : 4 } ) ).toBe( 1 ) ;
        expect( keptRank( [ 'c' , 'd' ] , { key : 'b' , rank : 1 } ) ).toBe( 0 ) ;
    } ) ;

    test( 'a file given twice keeps its place' , () =>
    {
        expect( keptRank( [ 'a' , 'b' , 'a' ] , { key : 'a' , rank : 2 } ) ).toBe( 2 ) ;
    } ) ;

    test( 'without a key, a place within the list' , () =>
    {
        expect( keptRank( [ 'a' , 'b' ] , { rank : 1 } ) ).toBe( 1 ) ;
        expect( keptRank( [ 'a' , 'b' ] , { rank : 9 } ) ).toBe( 1 ) ;
        expect( keptRank( [ 'a' , 'b' ] , { rank : -2 } ) ).toBe( 0 ) ;
        expect( keptRank( [] , { rank : 3 } ) ).toBe( 0 ) ;
        expect( keptRank( [] , { key : 'a' , rank : 0 } ) ).toBe( 0 ) ;
    } ) ;
} ) ;

describe( 'fileKey' , () =>
{
    test( 'the id, the address, the place' , () =>
    {
        expect( fileKey( { id : 0 , src : '/a.jpg' } , 3 ) ).toBe( '0' ) ;
        expect( fileKey( { src : '/a.jpg' } , 3 ) ).toBe( '/a.jpg' ) ;
        expect( fileKey( { src : [ { src : '/a.webm' } ] } , 3 ) ).toBe( '/a.webm' ) ;
        expect( fileKey( { url : 'https://youtu.be/a' } , 3 ) ).toBe( 'https://youtu.be/a' ) ;
        expect( fileKey( {} , 3 ) ).toBe( '3' ) ;
    } ) ;
} ) ;
