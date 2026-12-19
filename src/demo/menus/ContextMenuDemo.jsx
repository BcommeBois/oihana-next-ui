'use client' ;

/**
 * ContextMenuDemo — a right click, or the keyboard, opens a menu where it is asked.
 *
 * - each card opens the menu of ITS city (one menu, a `payload` per target) ;
 * - the area around the cards opens its own menu : the nearest target wins ;
 * - a card near the right edge shows the menu opening backwards ;
 * - `Shift` + right click keeps the browser's menu ;
 * - a card without entries keeps the browser's menu too : it stops the event,
 *   or the area's menu would open in its place ;
 * - a modal holds a target : the menu opens inside it, above it.
 *
 * @module demo/menus/ContextMenuDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import {
    MdAdd           as AddIcon ,
    MdContentCopy   as CopyIcon ,
    MdDelete        as DeleteIcon ,
    MdDownload      as DownloadIcon ,
    MdEdit          as EditIcon ,
    MdOpenInNew     as NewTabIcon ,
    MdPublic        as CityIcon ,
    MdShare         as ShareIcon ,
    MdStar          as StarIcon ,
} from 'react-icons/md' ;

import Button      from '@/components/Button' ;
import ContextMenu from '@/components/menus/ContextMenu' ;
import Modal       from '@/components/modals/Modal' ;

import useModal       from '@/components/modals/hooks/useModal' ;
import useI18n        from '@/contexts/locale/useI18n' ;
import useContextMenu from '@/hooks/useContextMenu' ;

/**
 * The cities of the demo, named by the locale. `locked` has no entry : the
 * browser's menu stays.
 * @type {Array<{ id : string , locked ?: boolean }>}
 */
const CITIES =
[
    { id : 'lisbon' } ,
    { id : 'kyoto' } ,
    { id : 'quebec' } ,
    { id : 'nairobi' , locked : true } ,
] ;

const ICON = { size : 18 } ;

/**
 * @param {Object} [props]
 * @param {string} [props.path='demo.menus.contextMenu'] - Dot notation path to the demo locale.
 */
const ContextMenuDemo = ( { path = 'demo.menus.contextMenu' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const words = t.items ?? {} ;
    const said  = t.said ?? {} ;

    const named = city => ( { ...city , name : t.cities?.[ city.id ]?.name ?? city.id , country : t.cities?.[ city.id ]?.country ?? '' } ) ;

    const cities = CITIES.map( named ) ;
    const [ last      , setLast      ] = useState( '—' ) ;
    const [ favorites , setFavorites ] = useState( () => new Set() ) ;

    const menu = useContextMenu() ;

    const { modalRef , open : openModal } = useModal() ;

    const say = ( pattern , value ) => () => setLast( format( pattern ?? '' , value ) ) ;

    const cityItems = city =>
    {
        if ( !city || city.locked )
        {
            return [] ;
        }

        const favorite = favorites.has( city.id ) ;

        return [
            { id : 'title' , type : 'title' , label : `${ city.name }, ${ city.country }` } ,
            { id : 'open'  , icon : <CityIcon { ...ICON } />     , label : words.open     , onClick : say( said.open , city.name ) } ,
            { id : 'tab'   , icon : <NewTabIcon { ...ICON } />   , label : words.openTab  , href : `/components/menus?city=${ city.id }` , target : '_blank' } ,
            { id : 'get'   , icon : <DownloadIcon { ...ICON } /> , label : words.download , href : `data:text/plain,${ encodeURIComponent( city.name ) }` , download : `${ city.id }.txt` } ,
            {
                id    : 'share' ,
                type  : 'submenu' ,
                icon  : <ShareIcon { ...ICON } /> ,
                label : words.share ,
                items :
                [
                    { id : 'copy' , icon : <CopyIcon { ...ICON } /> , label : words.copy , onClick : ( _event , target ) => setLast( format( said.copied ?? '' , target.name ) ) } ,
                    { id : 'mail' , label : words.mail , disabled : true } ,
                ] ,
            } ,
            { id : 'sep1' , type : 'divider' } ,
            { id : 'star' , icon : <StarIcon { ...ICON } /> , label : favorite ? words.favoriteRemove : words.favoriteAdd , onClick : () => setFavorites( previous =>
            {
                const next = new Set( previous ) ;

                if ( favorite )
                {
                    next.delete( city.id ) ;
                }
                else
                {
                    next.add( city.id ) ;
                }

                return next ;
            } ) } ,
            { id : 'edit' , icon : <EditIcon { ...ICON } /> , label : words.rename , onClick : say( said.rename , city.name ) } ,
            { id : 'sep2' , type : 'divider' } ,
            { id : 'sep3' , type : 'divider' } ,
            { id : 'del'  , icon : <DeleteIcon { ...ICON } /> , label : words.delete , className : 'text-error' , onClick : say( said.delete , city.name ) } ,
        ] ;
    } ;

    const areaItems =
    [
        { id : 'add' , icon : <AddIcon { ...ICON } /> , label : words.add , onClick : say( said.add ) } ,
    ] ;

    const items = menu.payload === 'area' ? areaItems : cityItems( menu.payload ) ;

    const card = city => (
        <button
            key           = { city.id }
            className     = "card card-border bg-base-100 p-4 text-left focus-visible:outline-2 focus-visible:outline-primary"
            onClick       = { say( said.click , city.name ) }
            onContextMenu = { event => cityItems( city ).length > 0 ? menu.open( event , city ) : event.stopPropagation() }
            onKeyDown     = { menu.bind( city ).onKeyDown }
            type          = "button"
        >
            <span className="flex items-center gap-2 font-semibold">
                { city.name }
                { favorites.has( city.id ) && <StarIcon className="text-warning" size={ 16 } /> }
            </span>
            <span className="text-sm opacity-70">{ city.locked ? t.noEntry : city.country }</span>
        </button>
    ) ;

    return (
        <div className="flex flex-col gap-4">

            <p className="text-sm opacity-70">{ t.intro }</p>

            <div
                className = "grid grid-cols-2 gap-4 rounded-box border border-dashed border-base-300 p-4 md:grid-cols-4"
                ref       = { menu.groundRef( { payload : 'area' , skip : 'button' } ) }
            >
                { cities.map( card ) }
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm">{ t.last } <strong>{ last }</strong></p>
                <Button onClick={ openModal } size="sm" style="soft">{ t.modal?.button }</Button>
            </div>

            <Modal ref={ modalRef } maxWidth="max-w-md" title={ t.modal?.title }>
                <p className="mb-4 text-sm opacity-70">{ t.modal?.note }</p>
                <div className="grid grid-cols-2 gap-4">
                    { cities.slice( 0 , 2 ).map( card ) }
                </div>
            </Modal>

            <ContextMenu { ...menu.props } items={ items } label={ t.label } />

        </div>
    ) ;
} ;

export default ContextMenuDemo ;
