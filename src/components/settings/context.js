'use client' ;

import { createContext } from 'react' ;

/**
 * What a setting may ask of the panel it is in.
 *
 * @type {React.Context<{ onClose ?: () => void }>}
 */
const SettingsContext = createContext( {} ) ;

SettingsContext.displayName = 'SettingsContext' ;

export default SettingsContext ;
