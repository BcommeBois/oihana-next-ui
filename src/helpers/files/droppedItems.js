const FILE = 'file' ;

/**
 * What was dropped, the folders apart from the files. In the list a browser gives,
 * nothing tells a folder from a file, and sending one fails.
 *
 * 🚨 Call it in the `drop` event itself : after it, the browser has nothing left to give.
 *
 * @module helpers/files/droppedItems
 *
 * @param {?DataTransfer} dataTransfer
 * @returns {{ files : File[] , folders : Array<{ entry : FileSystemDirectoryEntry , name : string }> }} The folders go to {@link module:helpers/files/readFolders}.
 *
 * @example
 * ```js
 * const { files , folders } = droppedItems( event.dataTransfer ) ;
 * ```
 */
const droppedItems = dataTransfer =>
{
    const items = Array.from( dataTransfer?.items ?? [] ).filter( ( { kind } ) => kind === FILE ) ;

    if ( !items.some( item => typeof item.webkitGetAsEntry === 'function' ) )
    {
        return { files : Array.from( dataTransfer?.files ?? [] ) , folders : [] } ;
    }

    const files   = [] ;
    const folders = [] ;

    for ( const item of items )
    {
        const entry = item.webkitGetAsEntry() ;

        if ( entry?.isDirectory )
        {
            folders.push( { entry , name : entry.name } ) ;
            continue ;
        }

        const file = item.getAsFile() ;

        if ( file )
        {
            files.push( file ) ;
        }
    }

    return { files , folders } ;
} ;

export default droppedItems ;
