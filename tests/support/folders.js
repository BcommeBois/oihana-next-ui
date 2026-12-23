/**
 * Folders as a browser gives them when they are dropped : a hundred entries at a time.
 */
const PART = 100 ;

export const file = name => new File( [ 'x' ] , name , { type : 'text/plain' } ) ;

/**
 * A file whose name starts with « ! » cannot be opened.
 */
export const fileEntry = ( name , parent = '' ) => (
{
    file        : ( resolve , reject ) => name.startsWith( '!' ) ? reject( new Error( 'locked' ) ) : resolve( file( name ) ) ,
    fullPath    : `${ parent }/${ name }` ,
    isDirectory : false ,
    name ,
} ) ;

/**
 * @param {string} name
 * @param {Array<string|[ string , Array ]>} content - The names of the files, and the folders as `[ name , content ]`.
 * @param {string} [parent]
 */
export const directory = ( name , content , parent = '' ) =>
{
    const path = `${ parent }/${ name }` ;

    return {
        createReader : () =>
        {
            const left = content.map( entry => Array.isArray( entry ) ? directory( ...entry , path ) : fileEntry( entry , path ) ) ;
            return { readEntries : resolve => resolve( left.splice( 0 , PART ) ) } ;
        } ,
        fullPath    : path ,
        isDirectory : true ,
        name ,
    } ;
} ;
