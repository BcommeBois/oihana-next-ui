import { FILE_REFUSALS } from './checkFiles' ;
import compareNames      from './compareNames' ;
import isHiddenPath      from './isHiddenPath' ;
import { FOLDER_FILES }  from './readFolders' ;
import refusedFolder     from './refusedFolder' ;

/**
 * The files of a folder chosen with an `<input type="file" webkitdirectory>`, as
 * {@link module:helpers/files/readFolders} gives those of a folder dropped.
 *
 * @module helpers/files/pickedFolder
 *
 * @param {Iterable<File>} chosen
 * @param {Object} [options]
 * @param {number} [options.limit=1000] - No more files than that.
 * @returns {{ files : Array<{ file : File , path? : string }> , rejected : Array<{ file : Object , reason : string }> }}
 *
 * @example
 * ```js
 * const { files } = pickedFolder( event.target.files ) ;
 * ```
 */
const pickedFolder = ( chosen , { limit = FOLDER_FILES } = {} ) =>
{
    const all   = Array.from( chosen ?? [] ).sort( ( a , b ) => compareNames( a.webkitRelativePath || a.name , b.webkitRelativePath || b.name ) ) ;
    const files = [] ;

    // The folder itself was chosen, whatever its name.
    const [ name = '' ] = ( all[ 0 ]?.webkitRelativePath ?? '' ).split( '/' ) ;

    for ( const file of all )
    {
        const path = file.webkitRelativePath || undefined ;

        if ( isHiddenPath( path ? path.slice( name.length + 1 ) : file.name ) )
        {
            continue ;
        }

        if ( files.length >= limit )
        {
            return { files , rejected : [ refusedFolder( name , FILE_REFUSALS.FOLDER_LIMIT ) ] } ;
        }

        files.push( { file , path } ) ;
    }

    return { files , rejected : all.length > 0 && files.length === 0 ? [ refusedFolder( name , FILE_REFUSALS.EMPTY_FOLDER ) ] : [] } ;
} ;

export default pickedFolder ;
