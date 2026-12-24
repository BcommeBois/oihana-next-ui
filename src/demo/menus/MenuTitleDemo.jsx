'use client' ;

/**
 * MenuTitleDemo — a menu in labelled parts, drawn by the recursive `Menu` without a
 * `NavigationProvider`.
 *
 * @module demo/menus/MenuTitleDemo
 */

import {
    MdDashboard   as DashboardIcon ,
    MdInsertChart as StatsIcon ,
    MdPerson      as ProfileIcon ,
    MdSettings    as SettingsIcon ,
    MdShield      as SecurityIcon ,
    MdLogout      as LogoutIcon ,
    MdInsertLink  as LinkIcon ,
} from 'react-icons/md' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '@/contexts/navigation/types' ;

import mapI18nItem from '@/contexts/navigation/helpers/mapI18nItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Menu from '@/display/ui/navigation/Menu' ;

import ExampleCard from '@/demo/ExampleCard' ;

const ITEMS =
[
    { id : 'general' , type : TITLE } ,
    { id : 'dashboard' , type : LINK , path : '/dashboard' , Icon : DashboardIcon } ,
    { id : 'stats' , type : LINK , path : '/stats' , Icon : StatsIcon } ,

    { id : 'div-1' , type : DIVIDER } ,

    { id : 'account' , type : TITLE , Icon : ProfileIcon } ,
    { id : 'profile' , type : LINK , path : '/profile' , Icon : ProfileIcon } ,
    {
        id    : 'settings' ,
        type  : COLLAPSE ,
        Icon  : SettingsIcon ,
        items :
        [
            { id : 'security' , type : LINK , path : '/settings/security' , Icon : SecurityIcon } ,
            { id : 'links' , type : LINK , path : '/settings/links' , Icon : LinkIcon } ,
        ] ,
    } ,

    { id : 'div-2' , type : DIVIDER } ,

    { id : 'session' , type : TITLE } ,
    { id : 'logout' , type : LINK , path : '/logout' , Icon : LogoutIcon } ,
] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.menuTitle'] - Dot notation path to the demo locale.
 */
const MenuTitleDemo = ( { path = 'demo.menus.menuTitle' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ExampleCard title={ t.title }>
            <Menu
                className = "menu w-full max-w-xs bg-base-100 rounded-box gap-1 p-2 border border-base-300"
                items     = { ITEMS.map( item => mapI18nItem( item , t.items ) ) }
            />
        </ExampleCard>
    ) ;
} ;

export default MenuTitleDemo ;
