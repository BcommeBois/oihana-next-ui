'use client' ;

/**
 * RailSidebarPreview — a small application with the folding side menu, seen in the frame of
 * {@link module:demo/menus/RailSidebarDemo}. In a layout : the menu stays when the page changes.
 *
 * @module demo/menus/railSidebar/RailSidebarPreview
 */

import ConfigProvider     from '@/contexts/config/provider' ;
import NavigationProvider from '@/contexts/navigation/provider' ;

import useI18n  from '@/contexts/locale/useI18n' ;
import useToast from '@/contexts/toasts/useToast' ;

import Dashboard from '@/display/ui/Dashboard' ;

import useStoredValue from '@/hooks/useStoredValue' ;

import PreviewLogo from './PreviewLogo' ;

import { NAVIGATION_KEY , SETTINGS_KEY , SIDEBAR_KEY } from './keys' ;
import { DEFAULTS , NAVIGATION , PREVIEW_PATH }        from './settings' ;

const CONFIG =
{
    ui :
    {
        logo    : { href : `${ PREVIEW_PATH }/home` } ,
        navbar  : { className : 'top-0 z-40 bg-base-200' , hideTitleFrom : 'md' , position : 'sticky' } ,
        sidebar : { className : 'bg-base-200 pattern-lines-diagonal-right after:text-base-content/10' , navigation : { show : true } } ,
        version : { version : '1.2.0' } ,
    } ,
} ;

const NAVBAR = { controls : { fullscreen : false , lang : false , theme : false } } ;

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children - The page.
 * @param {string} [props.path='demo.menus.railSidebar'] - Dot notation path to the demo locale.
 */
const RailSidebarPreview = ( { children , path = 'demo.menus.railSidebar' } ) =>
{
    const t = useI18n( path ) ;

    const { toast } = useToast() ;

    const [ stored ] = useStoredValue( SETTINGS_KEY , DEFAULTS ) ;

    const { active , exclusive , toggle , version } = { ...DEFAULTS , ...stored } ;

    const rail =
    {
        active ,
        Logo       : PreviewLogo ,
        onVersion  : version ? () => toast( t.about , 'info' ) : undefined ,
        storageKey : SIDEBAR_KEY ,
        toggle ,
    } ;

    return (
        <ConfigProvider init={ CONFIG }>
            <NavigationProvider defaultMode="auto" defaultNavigation={ NAVIGATION } exclusive={ exclusive } i18nPath={ `${ path }.items` } storageKey={ NAVIGATION_KEY }>
                <Dashboard navbarProps={ NAVBAR } rail={ rail } search={ { menu : true } }>
                    { children }
                </Dashboard>
            </NavigationProvider>
        </ConfigProvider>
    ) ;
} ;

export default RailSidebarPreview ;
