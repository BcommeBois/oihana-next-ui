/**
 * Renders a tree at an address, as the router of Next would.
 */
import React from 'react' ;

import { PathnameContext , SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

/**
 * @param {string} address - A path, with its parameters.
 * @param {React.ReactNode} children
 * @returns {React.ReactElement}
 */
export const withRoute = ( address , children ) =>
{
    const { pathname , searchParams } = new URL( address , 'http://localhost' ) ;

    return React.createElement
    (
        PathnameContext.Provider ,
        { value : pathname } ,
        React.createElement( SearchParamsContext.Provider , { value : searchParams } , children ) ,
    ) ;
} ;
