'use client' ;

import { createContext } from 'react' ;

const ThemesContext = createContext
({
    isDark       : false ,
    setTheme     : () => {} ,
    theme        : 'system' ,
    toggleIsDark : () => {}
} );

ThemesContext.displayName = 'ThemeContext' ;

export default ThemesContext ;