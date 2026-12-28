import getSidebarScript from '@/display/ui/getSidebarScript' ;

import { SIDEBAR_KEY }    from '@/demo/menus/railSidebar/keys' ;
import RailSidebarPreview from '@/demo/menus/railSidebar/RailSidebarPreview' ;

/**
 * An application puts this script in the `<head>` of its root layout. The preview has none of
 * its own : the script comes before the menu, and stays through the changes of page.
 */
const PreviewLayout = ( { children } ) =>
(
    <>
        <script dangerouslySetInnerHTML={ { __html : getSidebarScript( { storageKey : SIDEBAR_KEY } ) } } />
        <RailSidebarPreview>{ children }</RailSidebarPreview>
    </>
) ;

export default PreviewLayout ;
