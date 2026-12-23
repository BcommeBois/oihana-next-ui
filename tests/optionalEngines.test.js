import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

/**
 * The engines a component of everyday reaches — the viewer of any file, the field that
 * scans — and the optional package each one loads.
 */
const ENGINES =
[
    { file : 'barcodes'  , name : 'zxing-wasm' } ,
    { file : 'documents' , name : 'react-pdf'  } ,
] ;

const COMMENTS = /\/\*(?!\s*turbopackOptional)[\s\S]*?\*\/|\/\/.*$/gm ;

describe( 'an application without an optional package still builds' , () =>
{
    for ( const { file , name } of ENGINES )
    {
        test( name , () =>
        {
            const code = readFileSync( new URL( `../src/components/${ file }/engine/index.js` , import.meta.url ) , 'utf8' ).replace( COMMENTS , '' ) ;

            const named    = code.match( new RegExp( `'${ name }[/']` , 'g' ) ) ?? [] ;
            const optional = code.match( new RegExp( `import\\( /\\* turbopackOptional: true \\*/ '${ name }[/']` , 'g' ) ) ?? [] ;

            expect( optional.length ).toBeGreaterThan( 0 ) ;
            expect( optional ).toHaveLength( named.length ) ;
        } ) ;
    }
} ) ;
