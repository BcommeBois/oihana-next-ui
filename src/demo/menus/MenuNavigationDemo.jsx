'use client' ;

/**
 * MenuNavigation demo component.
 *
 * @module demo/menus/MenuNavigationDemo
 */

import { usePathname } from 'next/navigation' ;

import {
    MdHome as HomeIcon ,
    MdInfo as AboutIcon ,
    MdContactMail as ContactIcon ,
    MdWork as ServicesIcon ,
    MdSettings as SettingsIcon ,
}
from 'react-icons/md' ;

import MenuNavigation from '@/components/menus/MenuNavigation' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const ITEMS =
[
    { id : 'home'     , icon : <HomeIcon />     , path : '/' } ,
    { id : 'about'    , icon : <AboutIcon />    , path : '/about' } ,
    { id : 'services' , icon : <ServicesIcon /> , path : '/services' } ,
    { id : 'contact'  , icon : <ContactIcon />  , path : '/contact' } ,
] ;

const SETTINGS = { id : 'settings' , icon : <SettingsIcon /> , path : '/settings' } ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.menuNavigation'] - Dot notation path to the demo locale.
 */
const MenuNavigationDemo = ( { path = 'demo.menus.menuNavigation' } ) =>
{
    const t = useI18n( path ) ;

    const pathname = usePathname() ;

    const name = item => ( { ...item , label : t.items[ item.id ] } ) ;

    const items = ITEMS.map( name ) ;

    // The middle item points to the page itself, so that it is lit.
    const activeItems =
    [
        { id : 'dashboard' , icon : <HomeIcon />     , path : '/dashboard' } ,
        { id : 'current'   , icon : <ServicesIcon /> , path : pathname } ,
        { id : 'contact'   , icon : <ContactIcon />  , path : '/contact' } ,
    ]
    .map( name ) ;

    return (
        <>

            <ExampleCard title={ t.active }>
                <MenuNavigation items={ activeItems } orientation="vertical" showIcon showLabel size="md" />
            </ExampleCard>

            <ExampleCard title={ t.horizontal }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon showLabel size="md" />
            </ExampleCard>

            <ExampleCard title={ t.vertical }>
                <MenuNavigation items={ [ ...items , name( SETTINGS ) ] } orientation="vertical" showIcon showLabel size="md" />
            </ExampleCard>

            <ExampleCard title={ t.noIcon }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon={ false } showLabel size="md" />
            </ExampleCard>

            <ExampleCard title={ t.iconOnly }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon showLabel={ false } showTooltip size="md" />
            </ExampleCard>

            <ExampleCard title={ t.small }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon showLabel size="sm" />
            </ExampleCard>

            <ExampleCard title={ t.large }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon showLabel size="lg" />
            </ExampleCard>

            <ExampleCard title={ t.tooltips }>
                <MenuNavigation items={ items } orientation="horizontal" showIcon showLabel showTooltip size="md" tooltipPosition="bottom" />
            </ExampleCard>

            <ExampleCard title={ t.disabled }>
                <MenuNavigation disabled items={ items } orientation="horizontal" showIcon showLabel size="md" />
            </ExampleCard>

        </>
    ) ;
} ;

export default MenuNavigationDemo ;
