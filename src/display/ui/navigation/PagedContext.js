import { createContext } from 'react' ;

/**
 * Tells a navigation subtree that it is inside a **paged** (`menu-paged`) menu.
 *
 * `PagedMenu` gives its own open groups and the name of its Back button :
 * `Collapse` then reads them here, and leaves the `NavigationProvider` to the
 * other menus of the page. With `true` alone, each `<details>` is left to the
 * browser and starts closed.
 *
 * Defaults to `false`, for every menu that is not paged.
 *
 * @type {React.Context<boolean | { getBackLabel : (label: string) => string , opened : Object<string, boolean> , setOpen : (id: string, open: boolean) => void }>}
 */
const PagedContext = createContext( false ) ;

PagedContext.displayName = 'PagedContext' ;

export default PagedContext ;
