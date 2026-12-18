import { describe , expect , test } from 'bun:test' ;

import intrinsicWidth from '../../../src/helpers/images/intrinsicWidth' ;

const BASE = 'https://app.test/gallery/' ;

describe( 'intrinsicWidth' , () =>
{
    test( 'without a srcset, the natural width' , () =>
    {
        expect( intrinsicWidth( { currentSrc : 'https://app.test/a.jpg' , naturalWidth : 1024 } ) ).toBe( 1024 ) ;
    } ) ;

    test( 'the w descriptor of the copy shown' , () =>
    {
        const srcSet = 'https://cdn.test/a-800.jpg 800w, https://cdn.test/a-1600.jpg 1600w' ;

        expect( intrinsicWidth( { currentSrc : 'https://cdn.test/a-1600.jpg' , naturalWidth : 2372 } , srcSet , BASE ) ).toBe( 1600 ) ;
        expect( intrinsicWidth( { currentSrc : 'https://cdn.test/a-800.jpg' , naturalWidth : 400 } , srcSet , BASE ) ).toBe( 800 ) ;
    } ) ;

    test( 'a relative address is read against the base' , () =>
    {
        expect( intrinsicWidth( { currentSrc : 'https://app.test/gallery/a-1600.jpg' , naturalWidth : 800 } , 'a-800.jpg 800w, a-1600.jpg 1600w' , BASE ) ).toBe( 1600 ) ;
    } ) ;

    test( 'an x descriptor multiplies the natural width' , () =>
    {
        const srcSet = 'https://cdn.test/a.jpg 1x, https://cdn.test/a@2x.jpg 2x' ;

        expect( intrinsicWidth( { currentSrc : 'https://cdn.test/a@2x.jpg' , naturalWidth : 600 } , srcSet , BASE ) ).toBe( 1200 ) ;
    } ) ;

    test( 'a copy not in the srcset, the natural width' , () =>
    {
        expect( intrinsicWidth( { currentSrc : 'https://cdn.test/other.jpg' , naturalWidth : 640 } , 'https://cdn.test/a.jpg 1600w' , BASE ) ).toBe( 640 ) ;
    } ) ;
} ) ;
