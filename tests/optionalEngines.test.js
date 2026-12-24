import { describe , expect , test } from 'bun:test' ;

import { readFileSync } from 'node:fs' ;

/**
 * The engines a component of everyday reaches — the viewer of any file, the field that
 * scans, the one that cuts a sound — and the optional package each one loads.
 */
const ENGINES =
[
    { file : 'components/barcodes/engine/index.js'  , name : 'zxing-wasm' } ,
    { file : 'components/documents/engine/index.js' , name : 'react-pdf'  } ,
    { file : 'helpers/audio/trim/loadTrimEngine.js' , name : 'mediabunny' } ,
] ;

const COMMENTS = /\/\*(?!\s*turbopackOptional)[\s\S]*?\*\/|\/\/.*$/gm ;

describe( 'an application without an optional package still builds' , () =>
{
    for ( const { file , name } of ENGINES )
    {
        test( name , () =>
        {
            const code = readFileSync( new URL( `../src/${ file }` , import.meta.url ) , 'utf8' ).replace( COMMENTS , '' ) ;

            const named    = code.match( new RegExp( `'${ name }[/']` , 'g' ) ) ?? [] ;
            const optional = code.match( new RegExp( `import\\( /\\* turbopackOptional: true \\*/ '${ name }[/']` , 'g' ) ) ?? [] ;

            expect( optional.length ).toBeGreaterThan( 0 ) ;
            expect( optional ).toHaveLength( named.length ) ;
        } ) ;
    }
} ) ;
