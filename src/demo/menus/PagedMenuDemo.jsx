'use client' ;

/**
 * PagedMenuDemo — a multi-level drill-down menu using `PagedMenu`
 * (DaisyUI `menu-paged`). Click a group to descend one level; the open
 * group's header becomes a Back button. The level is kept after a reload.
 *
 * @module demo/menus/PagedMenuDemo
 */

import {
    MdHome        as HomeIcon ,
    MdStorefront  as ShopIcon ,
    MdDevices     as ElectronicsIcon ,
    MdCheckroom   as ClothingIcon ,
    MdPhoneIphone as PhoneIcon ,
    MdLaptop      as LaptopIcon ,
    MdInfo        as AboutIcon ,
    MdSupportAgent as SupportIcon ,
} from 'react-icons/md' ;

import { COLLAPSE , DIVIDER , LINK , TITLE } from '@/contexts/navigation/types' ;

import mapI18nItem from '@/contexts/navigation/helpers/mapI18nItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import PagedMenu from '@/components/menus/PagedMenu' ;

import ExampleCard from '@/demo/ExampleCard' ;

const ITEMS =
[
    { id : 'shop' , type : TITLE } ,
    { id : 'home' , type : LINK , path : '/' , Icon : HomeIcon } ,
    {
        id    : 'products' ,
        type  : COLLAPSE ,
        Icon  : ShopIcon ,
        items :
        [
            { id : 'all' , type : LINK , path : '/products' , Icon : ShopIcon } ,
            {
                id    : 'electronics' ,
                type  : COLLAPSE ,
                Icon  : ElectronicsIcon ,
                items :
                [
                    { id : 'phones' , type : LINK , path : '/products/phones' , Icon : PhoneIcon } ,
                    { id : 'laptops' , type : LINK , path : '/products/laptops' , Icon : LaptopIcon } ,
                ] ,
            } ,
            { id : 'clothing' , type : LINK , path : '/products/clothing' , Icon : ClothingIcon } ,
        ] ,
    } ,

    { id : 'div-1' , type : DIVIDER } ,

    { id : 'about' , type : LINK , path : '/about' , Icon : AboutIcon } ,
    { id : 'support' , type : LINK , path : '/support' , Icon : SupportIcon } ,
] ;

const LOOK = 'w-64 bg-base-100 rounded-box border border-base-300' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.pagedMenu'] - Dot notation path to the demo locale.
 */
const PagedMenuDemo = ( { path = 'demo.menus.pagedMenu' } ) =>
{
    const t = useI18n( path ) ;

    const items = ITEMS.map( item => mapI18nItem( item , t.items ) ) ;

    return (
        <>
            <ExampleCard text={ t.text } title={ t.title }>
                <PagedMenu className={ LOOK } items={ items } storageKey="oihana-next-ui:demo:paged-menu" />
            </ExampleCard>

            <ExampleCard text={ t.sameHeight.text } title={ t.sameHeight.title }>
                <PagedMenu className={ LOOK } items={ items } sameHeight />
            </ExampleCard>
        </>
    ) ;
} ;

export default PagedMenuDemo ;
