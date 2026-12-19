'use client' ;

import { useEffect } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button    from '@/components/Button' ;
import InputCopy from '@/components/inputs/InputCopy' ;
import Link      from '@/components/links/Link' ;
import SidePanel from '@/components/panels/SidePanel' ;
import useModal  from '@/components/modals/hooks/useModal' ;

import Container from '@/display/Container' ;

import createPanelEntry from '@/helpers/routes/createPanelEntry' ;

import useShallowParam from '@/hooks/useShallowParam' ;

import useI18n from '@/contexts/locale/useI18n' ;

/**
 * The query parameter of the demo's panel.
 *
 * @type {string}
 */
const ITEM_PARAM = 'item' ;

/**
 * The panel's history entry : made once, outside the render.
 */
const itemPanel = createPanelEntry( ITEM_PARAM ) ;

/**
 * The made-up items of the demo.
 */
const ITEMS = Object.freeze( [ 'mercury' , 'venus' , 'earth' , 'mars' ] ) ;

/**
 * Whether the address still carries the panel's parameter.
 *
 * @returns {boolean}
 */
const carriesItem = () => typeof window !== 'undefined' && !!new URLSearchParams( window.location.search ).get( ITEM_PARAM ) ;

/**
 * createPanelEntry demo : a list whose rows open a side panel by `?item=`,
 * Back to close it, next / previous that do not stack entries, the address to
 * copy, and a link out that leaves no panel behind.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.panels.panelEntry'] - The demo's locale.
 */
const PanelEntryDemo = ( { path = 'demo.panels.panelEntry' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ item , setItem ] = useShallowParam( ITEM_PARAM ) ;

    const { modalRef , open , close } = useModal() ;

    const index = ITEMS.indexOf( item ) ;
    const words = t.items?.[ item ] ?? {} ;

    useEffect( () =>
    {
        if ( index >= 0 )
        {
            open() ;
        }
        else
        {
            close() ;
        }
    } , [ index , open , close ] ) ;

    const step = offset => itemPanel.follow( ITEMS[ ( index + offset + ITEMS.length ) % ITEMS.length ] ) ;

    return (
        <Container className="flex flex-col gap-4 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm opacity-70">{ t.description }</p>

            <ul className="flex flex-col divide-y divide-base-300 rounded-box bg-base-100">
                { ITEMS.map( id => (
                    <li className="flex items-center justify-between gap-3 px-4 py-2" key={ id }>
                        <span>{ t.items?.[ id ]?.name ?? id }</span>
                        <Button onClick={ () => itemPanel.open( id ) } size="sm" style="soft">{ t.open }</Button>
                    </li>
                ) ) }
            </ul>

            <p className="text-xs text-base-content/60">{ format( t.current ?? '{0}' , item || t.none ) }</p>

            <SidePanel
                agree        = { t.close }
                onClose      = { () => carriesItem() && itemPanel.close( setItem ) }
                ref          = { modalRef }
                showDisagree = { false }
                title        = { words.name }
            >
                <div className="flex flex-col gap-4 py-4">
                    <p>{ words.text }</p>
                    <div className="flex gap-2">
                        <Button onClick={ () => step( -1 ) } size="sm" style="soft">{ t.previous }</Button>
                        <Button onClick={ () => step( 1 ) } size="sm" style="soft">{ t.next }</Button>
                    </div>
                    <InputCopy label={ t.address } value={ index >= 0 ? itemPanel.link( item ) : '' } />
                    <div className="flex flex-col gap-1">
                        <Link className="link link-primary w-fit" href="/components/tabs" onClick={ () => itemPanel.leave() }>{ t.leave }</Link>
                        <span className="text-xs text-base-content/60">{ t.leaveHelp }</span>
                    </div>
                </div>
            </SidePanel>

        </Container>
    ) ;
} ;

PanelEntryDemo.displayName = 'PanelEntryDemo' ;

export default PanelEntryDemo ;
