import { FILE_REFUSALS } from './checkFiles' ;
import compareNames      from './compareNames' ;
import isHiddenPath      from './isHiddenPath' ;
import refusedFolder     from './refusedFolder' ;

/**
 * How many files are taken from folders, by default. A folder dropped by mistake
 * may hold a whole disk.
 * @type {number}
 */
export const FOLDER_FILES = 1000 ;

/**
 * What a folder holds, by name. The browser gives it a part at a time, and nothing once all was given.
 *
 * @param {FileSystemDirectoryEntry} folder
 * @returns {Promise<FileSystemEntry[]>}
 */
const entriesOf = async folder =>
{
    const reader  = folder.createReader() ;
    const entries = [] ;

    for ( ; ; )
    {
        const part = await new Promise( ( resolve , reject ) => reader.readEntries( resolve , reject ) ) ;

        if ( part.length === 0 )
        {
            return entries.sort( ( a , b ) => compareNames( a.name , b.name ) ) ;
        }

        entries.push( ...part ) ;
    }
} ;

/**
 * The files of the folders dropped, those of their own folders included. The hidden
 * ones are passed over : {@link module:helpers/files/isHiddenPath}.
 *
 * Nothing is lost in silence : an empty folder, a file the browser could not open and
 * the folder where the limit was reached are in `rejected`, as
 * {@link module:helpers/files/checkFiles} gives its own.
 *
 * @module helpers/files/readFolders
 *
 * @param {Array<{ entry : FileSystemDirectoryEntry , name : string }>} folders - From {@link module:helpers/files/droppedItems}.
 * @param {Object} [options]
 * @param {number} [options.limit=1000] - No more files than that.
 * @param {AbortSignal} [options.signal] - The only thing that rejects.
 * @returns {Promise<{ files : Array<{ file : File , path : string }> , rejected : Array<{ file : Object , reason : string }> }>} `path` starts with the name of the folder.
 *
 * @example
 * ```js
 * const { files } = await readFolders( droppedItems( event.dataTransfer ).folders ) ;
 * // [ { file , path : 'Harbour/2026/boat.jpg' } ]
 * ```
 */
const readFolders = async ( folders , { limit = FOLDER_FILES , signal } = {} ) =>
{
    const files    = [] ;
    const rejected = [] ;

    for ( const { entry : root , name } of folders )
    {
        const before = files.length + rejected.length ;

        const waiting = [ root ] ;

        while ( waiting.length > 0 )
        {
            signal?.throwIfAborted() ;

            const entry = waiting.pop() ;

            if ( entry !== root && isHiddenPath( entry.name ) )
            {
                continue ;
            }

            if ( !entry.isDirectory && files.length >= limit )
            {
                rejected.push( refusedFolder( name , FILE_REFUSALS.FOLDER_LIMIT ) ) ;
                return { files , rejected } ;
            }

            const path = entry.fullPath.replace( /^\// , '' ) ;

            try
            {
                if ( entry.isDirectory )
                {
                    // The last one is read first.
                    waiting.push( ...( await entriesOf( entry ) ).reverse() ) ;
                }
                else
                {
                    files.push( { file : await new Promise( ( resolve , reject ) => entry.file( resolve , reject ) ) , path } ) ;
                }
            }
            catch
            {
                rejected.push( refusedFolder( path , FILE_REFUSALS.UNREADABLE ) ) ;
            }
        }

        if ( files.length + rejected.length === before )
        {
            rejected.push( refusedFolder( name , FILE_REFUSALS.EMPTY_FOLDER ) ) ;
        }
    }

    signal?.throwIfAborted() ;

    return { files , rejected } ;
} ;

export default readFolders ;
