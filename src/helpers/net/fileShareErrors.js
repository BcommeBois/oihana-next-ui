/**
 * The file could not be read : the address answered an error, the network
 * failed, or the function giving the file threw.
 * @type {string}
 */
export const READ = 'read' ;

/**
 * The browser refuses to share this file (`navigator.canShare` said no) : its
 * type, or its size, is not one the system's share sheet takes.
 * @type {string}
 */
export const REFUSED = 'refused' ;

/**
 * The share sheet failed for another reason than the reader closing it.
 * @type {string}
 */
export const FAILED = 'failed' ;

/**
 * What `useFileShare` passes to its `onError` — one key per way a share can
 * fail, to pick the message to show.
 *
 * @module helpers/net/fileShareErrors
 *
 * @type {Readonly<{ READ : string , REFUSED : string , FAILED : string }>}
 *
 * @example
 * ```js
 * import fileShareErrors from 'oihana-next-ui/helpers/net/fileShareErrors' ;
 *
 * const onError = kind => toast( messages[ kind ] ?? messages[ fileShareErrors.FAILED ] ) ;
 * ```
 */
const fileShareErrors = Object.freeze( { READ , REFUSED , FAILED } ) ;

export default fileShareErrors ;
