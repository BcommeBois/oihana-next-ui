'use server'

import { revalidatePath } from 'next/cache'

/**
 * Revalidate and clear the server cache of the specific path.
 *
 * `async` : a function exported from a `'use server'` file is a Server
 * Function, and Next refuses one that is not asynchronous.
 *
 * @param {string} [path='/']
 * @returns {Promise<void>}
 */
const clearCache = async ( path = '/' ) =>
{
    revalidatePath( path );
}

export default clearCache ;