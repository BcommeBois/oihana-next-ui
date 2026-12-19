'use client' ;

/**
 * LinkTabsDemo — `LinkTabs`, the tabs that navigate.
 *
 *  - **By path** : the tabs link to pages of this lab. « Onglets » is lit here,
 *    `exact`. « Formulaire » is a group : its menu lists two pages, then a
 *    section « Dates » with two more — heading and rows together. The group
 *    lights up when one of its pages is the current one : open « Champs »
 *    from it, the bar is not on that page, come back.
 *  - **By query parameter** : `?statut=` on this very page, counts included,
 *    « Tous » removing the parameter and `page` dropped on every switch. The
 *    underline slides from one tab to the next, and the page does not scroll.
 *
 * @module demo/tabs/LinkTabsDemo
 */

import { MdCalendarMonth , MdEditNote , MdMenu , MdTab , MdTimer , MdTune } from 'react-icons/md' ;

import { useSearchParams } from 'next/navigation' ;

import LinkTabs from '@/components/tabs/LinkTabs' ;
import MenuLink from '@/components/menus/MenuLink' ;

/**
 * The bar read by path : pages of the lab.
 * @type {Object[]}
 */
const PATH_TABS =
[
    { id : 'tabs'  , href : '/components/tabs'  , label : 'Onglets' , exact : true , Icon : MdTab } ,
    { id : 'menus' , href : '/components/menus' , label : 'Menus'   , Icon : MdMenu } ,
    {
        id       : 'form' ,
        label    : 'Formulaire' ,
        Icon     : MdEditNote ,
        children :
        [
            { id : 'inputs'  , href : '/components/inputs'  , label : 'Champs'     , Icon : MdEditNote , count : 14 } ,
            { id : 'selects' , href : '/components/selects' , label : 'Sélecteurs' , Icon : MdTune     , count : 6 } ,
            {
                id       : 'datesSection' ,
                label    : 'Dates' ,
                children :
                [
                    { id : 'dates' , href : '/components/dates' , label : 'Calendrier' , Icon : MdCalendarMonth } ,
                    { id : 'times' , href : '/components/times' , label : 'Heure'      , Icon : MdTimer , count : 0 } ,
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
    { id : 'open'    , value : 'ouvert'  , label : 'Ouverts'  , count : 1284 } ,
    { id : 'pending' , value : 'attente' , label : 'En attente' , count : 37 } ,
    { id : 'closed'  , value : 'ferme'   , label : 'Fermés'   , count : 0 } ,
    { id : 'all'     , value : null      , label : 'Tous' } ,
] ;

/**
 * Query tabs, each with the color of its underline.
 * @type {Object[]}
 */
const COLOR_TABS =
[
    { id : 'sky'     , value : null      , label : 'Ciel'    , color : '#0ea5e9' } ,
    { id : 'amber'   , value : 'ambre'   , label : 'Ambre'   , color : '#f59e0b' } ,
    { id : 'emerald' , value : 'emeraude' , label : 'Émeraude' , color : '#10b981' } ,
    { id : 'theme'   , value : 'theme'   , label : 'Sans couleur' } ,
] ;

const LinkTabsDemo = () =>
{
    const searchParams = useSearchParams() ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <h2 className="card-title">LinkTabs</h2>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70">Par chemin — avec <code>pendingIndicator</code> : l’icône de l’onglet cliqué tourne jusqu’au premier rendu de sa page</p>
                    <LinkTabs pendingIndicator tabs={ PATH_TABS } />
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70">Par paramètre d’URL</p>
                    <LinkTabs paramName="statut" resetParams={ [ 'page' ] } tabs={ QUERY_TABS } />
                    <code className="rounded-box bg-base-100 p-2 text-xs">
                        { `?${ searchParams.toString() }` }
                    </code>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70">Une <code>color</code> par onglet : le trait prend la couleur de l’onglet actif — celle du thème sans elle</p>
                    <LinkTabs paramName="teinte" tabs={ COLOR_TABS } />
                </div>

                <div className="flex flex-col gap-2">
                    <p className="text-sm text-base-content/70">MenuLink avec <code>{ "pendingIndicator={ { animation : 'dots' } }" }</code> : même geste dans un menu, une autre animation</p>
                    <ul className="menu menu-horizontal rounded-box bg-base-100">
                        { PATH_TABS.filter( tab => tab.href ).map( tab => (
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
