import { describe , expect , test } from 'bun:test' ;

import getLangScript    from '../../src/contexts/lang/getLangScript' ;
import getThemeScript   from '../../src/contexts/themes/getThemeScript' ;
import toScriptLiteral  from '../../src/helpers/toScriptLiteral' ;

describe( 'toScriptLiteral' , () =>
{
    test( 'gives the value back, and never closes the script' , () =>
    {
        for ( const value of [ 'day' , "it's" , '</script><b>' , [ 'fr' , '<!--' ] , 3 , null ] )
        {
            const literal = toScriptLiteral( value ) ;

            expect( literal ).not.toContain( '<' ) ;
            expect( new Function( `return ${ literal }` )() ).toEqual( value ) ;
        }

        expect( toScriptLiteral( undefined ) ).toBe( 'null' ) ;
    } ) ;

    test( 'writes the options of the startup scripts' , () =>
    {
        expect( getThemeScript( { dark : '</script>' , light : "it's" } ) ).not.toContain( '</script>' ) ;
        expect( getLangScript( { lang : '</script>' , languages : [ '</script>' ] , storageKey : '</script>' } ) ).not.toContain( '</script>' ) ;
    } ) ;
} ) ;
