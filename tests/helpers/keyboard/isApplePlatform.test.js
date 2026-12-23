import { expect , test } from 'bun:test' ;

import isApplePlatform from '../../../src/helpers/keyboard/isApplePlatform' ;

test.each( [ [ 'MacIntel' , true ] , [ 'macOS' , true ] , [ 'iPad' , true ] , [ 'Win32' , false ] , [ 'Linux x86_64' , false ] , [ '' , false ] ] )( 'isApplePlatform : %p, %p' , ( platform , expected ) =>
{
    expect( isApplePlatform( platform ) ).toBe( expected ) ;
} ) ;
