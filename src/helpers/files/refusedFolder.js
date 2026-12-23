/**
 * A folder refused, or something in it, as {@link module:helpers/files/checkFiles}
 * gives a file : there is no `File` for it, only its name.
 *
 * @module helpers/files/refusedFolder
 *
 * @param {string} name
 * @param {string} reason - One of `FILE_REFUSALS`.
 * @returns {{ file : { name : string , size : number , type : string } , reason : string }}
 *
 * @example
 * ```js
 * refusedFolder( 'Harbour' , FILE_REFUSALS.FOLDER ) ;
 * ```
 */
const refusedFolder = ( name , reason ) => ( { file : { name , size : 0 , type : '' } , reason } ) ;

export default refusedFolder ;
