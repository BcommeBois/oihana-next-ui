'use client' ;

import { createContext } from 'react' ;

/**
 * What a setting may ask of the panel it is in, and a panel of the sheet it is in.
 *
 * @type {React.Context<{ onClose ?: () => void , title ?: React.ReactNode }>}
 */
const SettingsContext = createContext( {} ) ;

SettingsContext.displayName = 'SettingsContext' ;

export default SettingsContext ;
