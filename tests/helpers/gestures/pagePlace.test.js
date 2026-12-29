import { describe , expect , test } from 'bun:test' ;

import pagePlace from '../../../src/helpers/gestures/pagePlace' ;

/** Cards of 90 with 10 between them. */
const items = Array.from( { length : 10 } , ( _ , rank ) => ( { size : 90 , start : rank * 100 } ) ) ;

describe( 'pagePlace' , () =>
{
    test.each
    ( [
        [ 'the first card that was cut comes first'       , { place : 0   , width : 250 } , 200 ] ,
        [ 'cards that fit exactly are not seen twice'     , { place : 0   , width : 290 } , 300 ] ,
        [ 'half a pixel does not cut a card'              , { place : 0   , width : 289.5 } , 300 ] ,
        [ 'a frame with one card goes on by one'          , { place : 100 , width : 120 } , 200 ] ,
        [ 'a card wider than the frame is not kept'       , { place : 100 , width : 50 }  , 200 ] ,
        [ 'a card under the fade is not whole'            , { pad : 20 , place : 80 , width : 330 } , 380 ] ,
        [ 'nothing after : as far as what is seen'        , { place : 800 , width : 290 } , 1090 ] ,
    ] )( 'the next page : %s' , ( _ , row , place ) => expect( pagePlace( { items , ...row } ) ).toBe( place ) ) ;

    test.each
    ( [
        [ 'as many whole cards as are seen'           , { place : 500 , width : 290 } , 200 ] ,
        [ 'no farther than the first'                 , { place : 100 , width : 290 } , 0 ] ,
        [ 'a card cut at the start comes whole'       , { place : 550 , width : 290 } , 300 ] ,
        [ 'a card wider than the frame comes alone'   , { place : 500 , width : 50 }  , 400 ] ,
        [ 'clear of the fade'                         , { pad : 20 , place : 580 , width : 330 } , 280 ] ,
        [ 'already at the start'                      , { place : 0 , width : 290 }   , 0 ] ,
    ] )( 'the page before : %s' , ( _ , row , place ) => expect( pagePlace( { back : true , items , ...row } ) ).toBe( place ) ) ;

    test( 'on and back, no card is skipped, at any width' , () =>
    {
        for ( let width = 95 ; width < 600 ; width += 7 )
        {
            for ( const pad of [ 0 , 20 ] )
            {
                if ( width - 2 * pad < 90 ) { continue ; }

                let place = 0 ;

                while ( place + width < 990 )
                {
                    const next = pagePlace( { items , pad , place , width } ) ;

                    expect( next ).toBeGreaterThan( place ) ;

                    // The first card of the new page follows the last one that was whole.
                    const whole = items.filter( ( { size , start } ) => start + size <= place + width - pad + 1 ).length ;

                    expect( items.findIndex( ( { start } ) => start - pad >= next - 1 ) ).toBeLessThanOrEqual( whole ) ;

                    place = next ;
                }
            }
        }
    } ) ;

    test( 'a row without a card' , () =>
    {
        expect( pagePlace( { items : [] , place : 0 , width : 200 } ) ).toBe( 200 ) ;
        expect( pagePlace( { back : true , items : [] , place : 0 , width : 200 } ) ).toBe( 0 ) ;
    } ) ;
} ) ;
