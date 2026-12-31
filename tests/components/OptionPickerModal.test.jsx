import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import InputSearch       from '../../src/components/inputs/InputSearch' ;
import OptionPickerModal from '../../src/components/pickers/OptionPickerModal' ;

import { findElement , runHook } from '../support/hook' ;

const before = globalThis.window ;

let mounted ;

afterEach( () =>
{
    mounted?.unmount() ;
    mounted = null ;

    if ( before === undefined )
    {
        delete globalThis.window ;
    }
    else
    {
        globalThis.window = before ;
    }
} ) ;

/** Opens the window, and tells how many times its search was given the focus. */
const countFocus = ( { count = 10 , mouse } ) =>
{
    globalThis.window = { matchMedia : () => ( { addEventListener : () => {} , addListener : () => {} , matches : mouse , removeEventListener : () => {} , removeListener : () => {} } ) } ;

    let times = 0 ;

    const options = Array.from( { length : count } , ( _ , index ) => ( { title : `City ${ index }` , value : String( index ) } ) ) ;

    mounted = runHook( () =>
    {
        const tree   = OptionPickerModal( { name : 'city' , options } ) ;
        const search = findElement( tree , ( { type } ) => type === InputSearch ) ;

        if ( search )
        {
            search.props.ref.current = { focus : () => times++ } ;
        }

        return tree ;
    } ) ;

    return times ;
} ;

describe( 'OptionPickerModal' , () =>
{
    test( 'opens on its search with a mouse' , () => expect( countFocus( { mouse : true } ) ).toBe( 1 ) ) ;

    test( 'leaves the keyboard of a touch screen closed' , () => expect( countFocus( { mouse : false } ) ).toBe( 0 ) ) ;

    test( 'has no search to go to in a short list' , () => expect( countFocus( { count : 3 , mouse : true } ) ).toBe( 0 ) ) ;
} ) ;
