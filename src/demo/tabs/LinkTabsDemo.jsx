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

import { useState } from 'react' ;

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
            { id : 'sales' , value : 'ventes' , right : 'sales' } ,
            { id : 'stock' , value : 'stock'  , right : 'stock' } ,
        ] ,
    } ,
    { id : 'notes' , value : 'notes' , right : 'notes' } ,
] ;

const RIGHT_LABELS = { notes : 'Notes' , record : 'Fiche' , reports : 'Rapports' , sales : 'Ventes' , stock : 'Stock' } ;

const RIGHT_COUNTS = { notes : 3 , sales : 12 } ;

const RIGHTS = [ 'sales' , 'stock' , 'notes' ] ;

const LinkTabsDemo = () =>
{
    const searchParams = useSearchParams() ;

    const [ rights , setRights ] = useState( () => new Set( RIGHTS ) ) ;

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
                    <p className="text-sm text-base-content/70">Les droits d’un lecteur fictif — <code>allow</code>, <code>hideSingle</code>, <code>labels</code>, <code>counts</code> : un groupe vidé disparaît, un groupe à un seul onglet s’aplatit, la barre s’efface quand il ne reste qu’un onglet</p>
                    <div className="flex flex-wrap gap-4">
                        { RIGHTS.map( right => (
                            <label className="flex cursor-pointer items-center gap-2 text-sm" key={ right }>
                                <input checked={ rights.has( right ) } className="checkbox checkbox-sm" onChange={ () => flip( right ) } type="checkbox" />
                                { RIGHT_LABELS[ right ] }
                            </label>
                        ) ) }
                    </div>
                    <LinkTabs
                        hideSingle
                        allow     = { tab => !tab.right || rights.has( tab.right ) }
                        counts    = { RIGHT_COUNTS }
                        labels    = { RIGHT_LABELS }
                        paramName = "onglet"
                        tabs      = { RIGHT_TABS }
                    />
                    { RIGHTS.every( right => !rights.has( right ) ) && <p className="text-xs text-base-content/60">Un seul onglet reste : la barre n’est pas dessinée.</p> }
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
