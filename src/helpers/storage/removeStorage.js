/**
 * Removes a value from localStorage and its associated cookie.
 *
 * @module helpers/storage/removeStorage
 *
 * @param {string} key - Storage key.
 */

import removeCookie from './removeCookie' ;

const removeStorage = key =>
{
    try
    {
        localStorage.removeItem( key ) ;
    }
    catch
    {
        // Blocked : there is nothing to remove.
    }

    removeCookie( key ) ;

    window.dispatchEvent( new StorageEvent( 'storage' , { key } ) ) ;
} ;

export default removeStorage ;
