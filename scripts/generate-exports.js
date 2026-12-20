import { existsSync, readFileSync, writeFileSync } from 'node:fs' ;
import { join } from 'node:path' ;
import { fileURLToPath } from 'node:url' ;

const __dirname = fileURLToPath( new URL( '.' , import.meta.url ) ) ;

/**
 * The folders of `src/` published under their own name : `oihana-next-ui/<dir>/*`.
 */
export const SRC_DIRS = [
    'components',
    'contexts',
    'core',
    'display',
    'helpers',
    'hooks',
    'motions',
    'offline',
    'themes'
];

/**
 * Folders published under another name than their own : `src/@locale` is
 * imported as `oihana-next-ui/locale/*`.
 */
export const ALIASED_DIRS = {
    locale : '@locale'
};

/**
 * The folders of `src/` that stay out of the exports : the showcase and its settings.
 * Every folder of `src/` is in one of the three lists — a test checks it, so that a
 * new folder cannot be left out of the package by mistake.
 */
export const INTERNAL_DIRS = [
    '@configs',
    'app',
    'demo'
];

/**
 * The `exports` map of the package, for the folders found under `srcRoot`.
 *
 * @param {string} [srcRoot] - The `src/` folder.
 * @returns {Object<string, string>}
 */
export const buildExports = ( srcRoot = join( __dirname , '../src' ) ) =>
{
    const exports = {
        "./package.json": "./package.json",
        "./README.md": "./README.md",
        "./LICENSE": "./LICENSE",
        "./version": "./src/version.js"
    };

    const entries = [
        ...SRC_DIRS.map( dir => [ dir , dir ] ),
        ...Object.entries( ALIASED_DIRS )
    ].sort( ( [ a ] , [ b ] ) => a.localeCompare( b ) );

    for (const [ name , dir ] of entries) {
        if (existsSync(join(srcRoot, dir))) {
            exports[`./${name}/*`] = `./src/${dir}/*`;
        }
    }

    return exports ;
} ;

if ( import.meta.main )
{
    const pkgPath = join(__dirname, '../package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    pkg.exports = buildExports();

    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    console.log(`✓ Exports simplifiés générés.`);
}
