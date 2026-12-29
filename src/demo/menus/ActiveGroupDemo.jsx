'use client' ;

/**
 * ActiveGroupDemo — two groups whose addresses start alike : only the one of the page is marked.
 *
 * @module demo/menus/ActiveGroupDemo
 */

import {
    MdDescription as PageIcon ,
    MdFolder      as GroupIcon ,
    MdWidgets     as AllIcon ,
} from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import NavigationProvider  from '@/contexts/navigation/provider' ;
import useNavigation       from '@/contexts/navigation/useNavigation' ;
import { COLLAPSE , LINK } from '@/contexts/navigation/types' ;

import ExampleCard from '@/demo/ExampleCard' ;

import Menu from '@/display/ui/navigation/Menu' ;

// `/components/menus` is this page, `/components` the start of its address.
const ITEMS =
[
    { id : 'general'  , type : COLLAPSE , Icon : GroupIcon , items : [ { id : 'all'  , type : LINK , path : '/components'       , Icon : AllIcon  } ] } ,
    { id : 'detailed' , type : COLLAPSE , Icon : GroupIcon , items : [ { id : 'menu' , type : LINK , path : '/components/menus' , Icon : PageIcon } ] } ,
] ;

const DemoMenu = () => (
    <Menu
        className = "menu w-full max-w-xs bg-base-100 rounded-box gap-1 p-2 border border-base-300"
        items     = { useNavigation().navigation }
    />
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.activeGroup'] - Dot notation path to the demo locale.
 */
const ActiveGroupDemo = ( { path = 'demo.menus.activeGroup' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>
            <NavigationProvider defaultNavigation={ ITEMS } i18nPath={ `${ path }.items` }>
                <DemoMenu />
            </NavigationProvider>
        </ExampleCard>
    ) ;
} ;

export default ActiveGroupDemo ;
