'use client' ;

import { createContext } from 'react' ;

/**
 * The size and the contrast of the block around, `null` out of a `DisplayScope`.
 *
 * @type {React.Context<?import('./useBlockDisplay').BlockDisplay>}
 */
const DisplayScopeContext = createContext( null ) ;

DisplayScopeContext.displayName = 'DisplayScopeContext' ;

export default DisplayScopeContext ;
