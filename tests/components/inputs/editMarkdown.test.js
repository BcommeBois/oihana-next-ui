import { expect , spyOn , test } from 'bun:test' ;

import editMarkdown from '../../../src/components/inputs/markdown/editMarkdown' ;

import * as insertion from '../../../src/helpers/inputs/insertText' ;

test( 'an edit that does not fit takes no word away' , () =>
{
    const insert = spyOn( insertion , 'default' ).mockReturnValue( true ) ;

    const createField = maxLength => ( { matches : () => false , maxLength , readOnly : false , selectionEnd : 11 , selectionStart : 6 , setSelectionRange : () => {} , value : 'Hello world' } ) ;

    expect( editMarkdown( createField( 12 ) , 'bold' ) ).toBe( false ) ;
    expect( insert ).not.toHaveBeenCalled() ;

    expect( editMarkdown( createField( 15 ) , 'bold' ) ).toBe( true ) ;
    expect( insert.mock.calls[ 0 ][ 1 ] ).toBe( '**world**' ) ;

    insert.mockRestore() ;
} ) ;
