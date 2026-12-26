'use client' ;

/**
 * LinkTabsDemo — `LinkTabs`, the tabs that navigate : by path, then by query
 * parameter on this very page.
 *
 * @module demo/tabs/LinkTabsDemo
 */

import { MdCalendarMonth , MdEditNote , MdMenu , MdTab , MdTimer , MdTune } from 'react-icons/md' ;

import { useState } from 'react' ;

import { useSearchParams } from 'next/navigation' ;

import LinkTabs from '@/components/tabs/LinkTabs' ;
import MenuLink from '@/components/menus/MenuLink' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * Tabs with their names, those of a group included.
 *
 * @param {Object[]} tabs
 * @param {Object} names - The name of each tab, by `id`.
 * @returns {Object[]}
 */
const nameTabs = ( tabs , names ) => tabs.map( tab =>
({
    ...tab ,
    ...tab.children && { children : nameTabs( tab.children , names ) } ,
    label : names[ tab.id ] ,
}) ) ;

/**
 * The bar read by path : pages of the lab.
 * @type {Object[]}
 */
const PATH_TABS =
[
    { id : 'tabs'  , href : '/components/tabs' , exact : true , Icon : MdTab } ,
    { id : 'menus' , href : '/components/menus'   , Icon : MdMenu } ,
    {
        id       : 'form' ,
        Icon     : MdEditNote ,
        children :
        [
            { id : 'inputs'  , href : '/components/inputs'     , Icon : MdEditNote , count : 14 } ,
            { id : 'selects' , href : '/components/selects' , Icon : MdTune     , count : 6 } ,
            {
                id       : 'datesSection' ,
                children :
                [
                    { id : 'dates' , href : '/components/dates' , Icon : MdCalendarMonth } ,
                    { id : 'times' , href : '/components/times'      , Icon : MdTimer , count : 0 } ,
                ] ,
            } ,
        ] ,
    } ,
] ;

/**
 * The bar read by query parameter.
 * @type {Object[]}
 */
const QUERY_TABS =
[
    { id : 'open'    , value : 'open' , count : 1284 } ,
    { id : 'pending' , value : 'pending' , count : 37 } ,
    { id : 'closed'  , value : 'closed' , count : 0 } ,
    { id : 'all'     , value : null } ,
] ;

/**
 * Query tabs, each with the color of its underline.
 * @type {Object[]}
 */
const COLOR_TABS =
[
    { id : 'sky'     , value : null    , color : '#0ea5e9' } ,
    { id : 'amber'   , value : 'amber' , color : '#f59e0b' } ,
    { id : 'emerald' , value : 'emerald' , color : '#10b981' } ,
    { id : 'theme'   , value : 'theme' } ,
] ;

/**
 * A bar read from a shared configuration : ids and rights only, the words and
 * figures given by the bar (`labels`, `counts`).
 */
const RIGHT_TABS =
[
    { id : 'record' , value : null } ,
    {
        id       : 'reports' ,
        children :
        [
            { id : 'sales' , value : 'sales' , right : 'sales' } ,
            { id : 'stock' , value : 'stock'  , right : 'stock' } ,
        ] ,
    } ,
    { id : 'notes' , value : 'notes' , right : 'notes' } ,
] ;

const RIGHT_COUNTS = { notes : 3 , sales : 12 } ;

const RIGHTS = [ 'sales' , 'stock' , 'notes' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.tabs.linkTabs'] - Dot notation path to the demo locale.
 */
const LinkTabsDemo = ( { path = 'demo.tabs.linkTabs' } ) =>
{
    const t = useI18n( path ) ;

    const searchParams = useSearchParams() ;

    const [ rights , setRights ] = useState( () => new Set( RIGHTS ) ) ;

    const pathTabs = nameTabs( PATH_TABS , t.path ) ;

    const flip = right => setRights( previous =>
    {
        const next = new Set( previous ) ;

        if ( next.has( right ) )
        {
            next.delete( right ) ;
        }
        else
        {
            next.add( right ) ;
        }

        return next ;
    } ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.path.text }</RichText></p>
                    <LinkTabs pendingIndicator tabs={ pathTabs } />
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.query.text }</RichText></p>
                    <LinkTabs paramName="status" resetParams={ [ 'page' ] } tabs={ nameTabs( QUERY_TABS , t.query ) } />
                    <code className="rounded-box bg-base-100 p-2 text-xs">
                        { `?${ searchParams.toString() }` }
                    </code>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.rights.text }</RichText></p>
                    <div className="flex flex-wrap gap-4">
                        { RIGHTS.map( right => (
                            <label className="flex cursor-pointer items-center gap-2 text-sm" key={ right }>
                                <input checked={ rights.has( right ) } className="checkbox checkbox-sm" onChange={ () => flip( right ) } type="checkbox" />
                                { t.rights[ right ] }
                            </label>
                        ) ) }
                    </div>
                    <LinkTabs
                        hideSingle
                        allow     = { tab => !tab.right || rights.has( tab.right ) }
                        counts    = { RIGHT_COUNTS }
                        labels    = { t.rights }
                        paramName = "tab"
                        tabs      = { RIGHT_TABS }
                    />
                    { RIGHTS.every( right => !rights.has( right ) ) && <p className="text-xs text-base-content/60">{ t.rights.single }</p> }
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.color.text }</RichText></p>
                    <LinkTabs paramName="tint" tabs={ nameTabs( COLOR_TABS , t.color ) } />
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70"><RichText>{ t.menu.text }</RichText></p>
                    <ul className="menu menu-horizontal rounded-box bg-base-100">
                        { pathTabs.filter( tab => tab.href ).map( tab => (
                            <MenuLink href={ tab.href } icon={ <tab.Icon className="size-4" aria-hidden="true" /> } key={ tab.id } label={ tab.label } pendingIndicator={ { animation : 'dots' } } />
                        ) ) }
                    </ul>
                </div>

            </div>
        </div>
    ) ;
} ;

LinkTabsDemo.displayName = 'LinkTabsDemo' ;

export default LinkTabsDemo ;
