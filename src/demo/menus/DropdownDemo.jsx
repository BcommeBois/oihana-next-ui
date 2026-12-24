'use client' ;

/**
 * DropdownDemo — variants of the generic `Dropdown` (menu-in-a-dropdown).
 *
 * @module demo/menus/DropdownDemo
 */

import { useState } from 'react' ;

import {
    MdFolderOpen  as OpenIcon ,
    MdEdit        as EditIcon ,
    MdContentCopy as CopyIcon ,
    MdDelete      as DeleteIcon ,
    MdPerson      as ProfileIcon ,
    MdSettings    as SettingsIcon ,
    MdLogout      as LogoutIcon ,
    MdExpandMore  as ChevronIcon ,
} from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import Button   from '@/components/Button' ;
import Dropdown from '@/components/dropDowns/Dropdown' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.dropdown'] - Dot notation path to the demo locale.
 */
const DropdownDemo = ( { path = 'demo.menus.dropdown' } ) =>
{
    const t = useI18n( path ) ;

    const [ last , setLast ] = useState( '—' ) ;

    const [ controlledOpen , setControlledOpen ] = useState( false ) ;

    const actionItems =
    [
        { id : 'file' , type : 'title' , label : t.items.file } ,
        { id : 'open' , label : t.items.open , icon : <OpenIcon />  , onClick : () => setLast( t.items.open ) } ,
        { id : 'edit' , label : t.items.edit , icon : <EditIcon />  , onClick : () => setLast( t.items.edit ) } ,
        { id : 'copy' , label : t.items.copy , icon : <CopyIcon /> , onClick : () => setLast( t.items.copy ) } ,
        { id : 'sep'  , type : 'divider' } ,
        { id : 'del'  , label : t.items.delete , icon : <DeleteIcon /> , onClick : () => setLast( t.items.delete ) , disabled : true } ,
    ] ;

    const accountItems =
    [
        { id : 'profile' , label : t.items.profile , icon : <ProfileIcon /> , href : '/profile' , active : true } ,
        { id : 'settings' , label : t.items.settings , icon : <SettingsIcon /> , href : '/settings' } ,
        { id : 'sep' , type : 'divider' } ,
        { id : 'logout' , label : t.items.logout , icon : <LogoutIcon /> , onClick : () => setLast( t.items.logout ) } ,
    ] ;

    // `native` : a full page load and no prefetch — the reload is what shows it
    // here, the lab going through its splash screen again.
    const nativeItems =
    [
        { id : 'next'   , label : t.native.client , href : '/components/buttons' } ,
        { id : 'native' , label : t.native.reload , href : '/components/buttons' , native : true , icon : <LogoutIcon /> } ,
    ] ;

    return (
        <>

            <ExampleCard title={ t.controlled.title }>
                <div className="flex flex-wrap items-center gap-3">
                    <Button
                        onClick = { () => setControlledOpen( value => !value ) }
                        size    = "sm"
                        style   = "outline"
                    >
                        { controlledOpen ? t.controlled.closeIt : t.controlled.openIt }
                    </Button>
                    <Dropdown
                        items        = { actionItems }
                        label        = { t.controlled.label }
                        onOpenChange = { setControlledOpen }
                        open         = { controlledOpen }
                        placement    = "start"
                    />
                </div>
                <p className="text-xs opacity-70"><span className="font-mono">{ `open = ${ controlledOpen }` }</span></p>
            </ExampleCard>

            <ExampleCard title={ t.free.title }>
                <Dropdown label={ t.free.label } placement="start">
                    { ( { close } ) => (
                        <>
                            <li className="menu-title">{ t.free.label }</li>
                            <li>
                                <button
                                    onClick = { () => { setLast( t.free.label ) ; close() ; } }
                                    type    = "button"
                                >
                                    { t.free.act }
                                </button>
                            </li>
                        </>
                    ) }
                </Dropdown>
                <p className="text-xs opacity-70">{ t.last } <span className="font-mono">{ last }</span></p>
            </ExampleCard>

            <ExampleCard text={ t.native.text } title={ t.native.title }>
                <Dropdown label={ t.native.label } items={ nativeItems } placement="start" />
            </ExampleCard>

            <ExampleCard text={ t.actions.text } title={ t.actions.title }>
                <Dropdown
                    label       = { t.actions.label }
                    triggerIcon = { <ChevronIcon className="size-4" /> }
                    triggerClassName = "btn btn-primary"
                    items       = { actionItems }
                    placement   = "start"
                />
                <p className="text-xs opacity-70">{ t.last } <span className="font-mono">{ last }</span></p>
            </ExampleCard>

            <ExampleCard text={ t.links.text } title={ t.links.title }>
                <Dropdown
                    label     = { t.links.label }
                    items     = { accountItems }
                    placement = "start"
                />
            </ExampleCard>

            <ExampleCard text={ t.trigger.text } title={ t.trigger.title }>
                <Dropdown
                    autoPosition
                    items   = { accountItems }
                    trigger = {
                        <div className="btn btn-circle btn-ghost">
                            <div className="avatar avatar-placeholder">
                                <div className="bg-neutral text-neutral-content w-8 rounded-full">
                                    <span className="text-xs">MA</span>
                                </div>
                            </div>
                        </div>
                    }
                />
            </ExampleCard>

        </>
    ) ;
} ;

export default DropdownDemo ;
