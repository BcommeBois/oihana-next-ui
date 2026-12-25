#!/usr/bin/env node

/**
 * Copies the map engine's worker into `public/maplibre/`, for an application
 * that serves it itself.
 *
 * ### Optional
 *
 * `Map` lets Next serve the worker, so most applications have no use for this.
 * It is for the ones that name their own url, through `workerUrl` :
 *
 *     <Map workerUrl="/maplibre/maplibre-gl-worker.mjs" />
 *
 * The file keeps the same name in every version : add the version to the url,
 * or a browser may keep the worker of an older one.
 *
 * ### Why at build time rather than at install time
 *
 * The file is read from `node_modules`, so it always matches the installed
 * version and a lockfile bump cannot leave a stale worker behind. `postinstall`
 * would not do : package managers skip lifecycle scripts when an install has no
 * work to do, and `--ignore-scripts` skips them outright.
 *
 * ### Why it never fails a build
 *
 * `maplibre-gl` is an OPTIONAL peer — most applications consuming this library
 * never mount a map. Finding it absent is therefore an ordinary outcome, not an
 * error : the script says so in one line and exits `0`.
 *
 * @see {@link https://maplibre.org/maplibre-gl-js/docs/#installation}
 */

import { copyFileSync , mkdirSync , readFileSync } from 'fs' ;
import { createRequire }             from 'module' ;
import { dirname , join , resolve }  from 'path' ;

/** @type {string} */
const FILE = 'maplibre-gl-worker.mjs' ;

/** Where the file lands, relative to the application's root. */
const DESTINATION = join( 'public' , 'maplibre' ) ;

/** The first version whose worker is a single file, and the floor of the peer range. */
const FIRST_VERSION = '6.13.0' ;

/** Whether a version comes before another, by its major then its minor. */
const isBefore = ( version , other ) =>
{
    const [ major  , minor  ] = version.split( '.' ).map( Number ) ;
    const [ major2 , minor2 ] = other.split( '.' ).map( Number ) ;

    return major < major2 || ( major === major2 && minor < minor2 ) ;
} ;

/**
 * Locates the installed engine.
 *
 * Resolution starts from the application being built rather than from this
 * file : run as an installed binary, the script sits under
 * `node_modules/oihana-next-ui/scripts`, and a resolution from there would
 * find a copy nested under the library before the one the application
 * installed — the version the bundle will actually load.
 *
 * @returns {{ dist : string , version : string }|null} The engine, or `null` when it is absent.
 */
const findEngine = () =>
{
    const require = createRequire( resolve( process.cwd() , 'package.json' ) ) ;

    try
    {
        const manifest = require.resolve( 'maplibre-gl/package.json' ) ;

        return {
            dist    : join( dirname( manifest ) , 'dist' ) ,
            version : JSON.parse( readFileSync( manifest , 'utf-8' ) ).version ,
        } ;
    }
    catch
    {
        return null ;
    }
} ;

const engine = findEngine() ;

if ( !engine )
{
    console.log( 'maplibre-gl is not installed — no map worker to serve.' ) ;
    process.exit( 0 ) ;
}

const { dist , version } = engine ;

if ( isBefore( version , FIRST_VERSION ) )
{
    console.error( `\n  ✗ maplibre-gl ${ version } is installed, and ${ FIRST_VERSION } or above is required.\n` ) ;
    process.exit( 1 ) ;
}

const destination = resolve( process.cwd() , DESTINATION ) ;

try
{
    mkdirSync( destination , { recursive : true } ) ;

    copyFileSync( join( dist , FILE ) , join( destination , FILE ) ) ;
}
catch ( error )
{
    console.error( `\n  Could not serve the map worker from ${ DESTINATION } :\n` ) ;
    console.error( `  ✗ ${ error.message }\n` ) ;
    console.error( '  A map will mount and never request a tile until this is fixed.\n' ) ;
    process.exit( 1 ) ;
}

console.log( `✓ ${ DESTINATION } — maplibre-gl ${ version } : ${ FILE }` ) ;
