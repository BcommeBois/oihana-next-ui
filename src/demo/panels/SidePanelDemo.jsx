'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge        from '@/components/Badge' ;
import Button       from '@/components/Button' ;
import ConfirmModal from '@/components/modals/ConfirmModal' ;
import SidePanel    from '@/components/panels/SidePanel' ;
import useModal     from '@/components/modals/hooks/useModal' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import
{
    MdFilterList   as FilterIcon ,
    MdReceiptLong  as InvoiceIcon ,
    MdShoppingCart as CartIcon ,
}
from 'react-icons/md' ;

const WIDTHS =
[
    'w-full sm:w-[22rem]' ,
    'w-full sm:w-[28rem]' ,
    'w-full sm:w-[36rem]' ,
] ;

const CART_ITEMS =
[
    { id : 'coffee'  , price : 24.90 , qty : 2 } ,
    { id : 'grinder' , price : 68.00 , qty : 1 } ,
    { id : 'filters' , price :  6.50 , qty : 3 } ,
    { id : 'scale'   , price : 42.00 , qty : 1 } ,
    { id : 'flask'   , price : 35.90 , qty : 1 } ,
    { id : 'kettle'  , price : 79.00 , qty : 1 } ,
] ;

const price = value => `${ value.toFixed( 2 ) } €` ;

/**
 * Placement + width : the two knobs `SidePanel` adds on top of `Modal`.
 *
 * Opening the same panel at three widths is the quickest way to see whether the
 * `width` class actually wins over daisyUI's `width:auto` on `.modal-box`.
 */
const PlacementSection = ( { path } ) =>
{
    const { close , placement : t } = useI18n( path ) ;

    const [ width , setWidth ] = useState( WIDTHS[ 1 ] ) ;

    const { modalRef : endRef   , open : openEnd   } = useModal() ;
    const { modalRef : startRef , open : openStart } = useModal() ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-col gap-3 p-4 rounded-box bg-base-100">

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold w-24">{ t.width }</span>
                    { WIDTHS.map( value =>
                    (
                        <Button
                            key     = { value }
                            size    = "sm"
                            color   = { width === value ? 'primary' : 'neutral' }
                            style   = { width === value ? undefined : 'outline' }
                            onClick = { () => setWidth( value ) }
                        >
                            { value.replace( 'w-full sm:' , '' ) }
                        </Button>
                    ) ) }
                </div>

            </div>

            <div className="flex flex-wrap gap-2">
                <Button color="primary" onClick={ openEnd }>
                    { t.openEnd }
                </Button>

                <Button color="secondary" onClick={ openStart }>
                    { t.openStart }
                </Button>
            </div>

            <SidePanel
                ref   = { endRef }
                title = { t.endTitle }
                icon  = { <InvoiceIcon size={ 22 } /> }
                width = { width }
                agree = { close }
                showDisagree = { false }
            >
                <p className="py-4"><RichText>{ t.endText }</RichText></p>
            </SidePanel>

            <SidePanel
                ref       = { startRef }
                placement = "start"
                title     = { t.startTitle }
                icon      = { <FilterIcon size={ 22 } /> }
                width     = { width }
                agree     = { close }
                showDisagree = { false }
            >
                <p className="py-4"><RichText>{ t.startText }</RichText></p>
            </SidePanel>

        </Container>
    ) ;
} ;

PlacementSection.displayName = 'PlacementSection' ;

/**
 * A cart with a pinned total, a scrollable list, and a
 * confirmation modal stacked above the panel (the inner one carries `portal`).
 */
const CartSection = ( { path } ) =>
{
    const { cart : t } = useI18n( path ) ;

    const [ items   , setItems   ] = useState( CART_ITEMS ) ;
    const [ pending , setPending ] = useState( null ) ;

    const { modalRef : cartRef    , open : openCart    } = useModal() ;
    const { modalRef : confirmRef , open : openConfirm } = useModal() ;

    const total = items.reduce( ( sum , item ) => sum + item.price * item.qty , 0 ) ;

    const count = format( items.length > 1 ? t.many : t.one , items.length ) ;

    const askRemove = item =>
    {
        setPending( item ) ;
        openConfirm() ;
    } ;

    const removePending = () =>
    {
        setItems( current => current.filter( item => item.id !== pending?.id ) ) ;
        setPending( null ) ;
    } ;

    const footer = (
        <div className="flex flex-col gap-3 px-4 py-4">

            <div className="flex items-baseline justify-between">
                <span className="text-sm text-base-content/70">
                    { count }
                </span>
                <span className="text-xl font-bold">{ price( total ) }</span>
            </div>

            <Button color="primary" disabled={ items.length === 0 }>
                { t.order }
            </Button>

        </div>
    ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-wrap items-center gap-2">
                <Button color="primary" onClick={ openCart }>
                    <CartIcon size={ 18 } />
                    { t.open }
                </Button>

                <Badge color="secondary">{ count }</Badge>
                <Badge color="accent">{ price( total ) }</Badge>

                { items.length < CART_ITEMS.length && (
                    <Button size="sm" style="outline" onClick={ () => setItems( CART_ITEMS ) }>
                        { t.reset }
                    </Button>
                ) }
            </div>

            <SidePanel
                ref        = { cartRef }
                title      = { t.name }
                icon       = { <CartIcon size={ 22 } /> }
                footerNode = { footer }
            >
                <ul className="flex flex-col divide-y divide-base-300/60">
                    { items.map( item =>
                    (
                        <li key={ item.id } className="flex items-center gap-3 py-3">

                            <div className="flex flex-col min-w-0 flex-1">
                                <span className="truncate font-medium">{ t.items[ item.id ] }</span>
                                <span className="text-sm text-base-content/60">
                                    { item.qty } × { price( item.price ) }
                                </span>
                            </div>

                            <span className="font-semibold whitespace-nowrap">
                                { price( item.price * item.qty ) }
                            </span>

                            <Button size="sm" color="error" style="ghost" onClick={ () => askRemove( item ) }>
                                { t.remove }
                            </Button>

                        </li>
                    ) ) }

                    { items.length === 0 && (
                        <li className="py-8 text-center text-base-content/60">
                            { t.empty }
                        </li>
                    ) }
                </ul>

                <ConfirmModal
                    ref     = { confirmRef }
                    portal
                    title   = { t.ask }
                    agree   = { t.remove }
                    onAgree = { removePending }
                >
                    <p className="py-4">
                        { pending && format( t.said , t.items[ pending.id ] ) }
                    </p>
                </ConfirmModal>
            </SidePanel>

        </Container>
    ) ;
} ;

CartSection.displayName = 'CartSection' ;

/**
 * A panel that does not exist before the click : mounting it is the request to
 * open it (`useModal({ openOnMount : true })`), as a panel driven by the URL is.
 */
const MountedPanel = ( { onClosed , path } ) =>
{
    const { close , mounted : t } = useI18n( path ) ;

    const { modalRef } = useModal( { openOnMount : true } ) ;

    return (
        <SidePanel
            ref          = { modalRef }
            title        = { t.after }
            icon         = { <InvoiceIcon size={ 22 } /> }
            agree        = { close }
            showDisagree = { false }
            onClose      = { onClosed }
        >
            <p className="py-4">{ t.afterText }</p>
        </SidePanel>
    ) ;
} ;

MountedPanel.displayName = 'MountedPanel' ;

/**
 * Entry transition : the same slide whether the panel was already mounted or is
 * mounted by the click.
 */
const MountedSection = ( { path } ) =>
{
    const { close , mounted : t } = useI18n( path ) ;

    const [ shown , setShown ] = useState( false ) ;

    const { modalRef , open } = useModal() ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-wrap gap-2">
                <Button color="primary" onClick={ open }>
                    { t.before }
                </Button>

                <Button color="secondary" onClick={ () => setShown( true ) } disabled={ shown }>
                    { t.after }
                </Button>
            </div>

            <SidePanel
                ref          = { modalRef }
                title        = { t.before }
                icon         = { <InvoiceIcon size={ 22 } /> }
                agree        = { close }
                showDisagree = { false }
            >
                <p className="py-4"><RichText>{ t.beforeText }</RichText></p>
            </SidePanel>

            { shown && <MountedPanel onClosed={ () => setShown( false ) } path={ path } /> }

        </Container>
    ) ;
} ;

MountedSection.displayName = 'MountedSection' ;

/**
 * Demo: `SidePanel` — full-height off-canvas panel built on `Modal`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.panels.side'] - Dot notation path to the demo locale.
 */
const SidePanelDemo = ( { path = 'demo.panels.side' } ) =>
{
    return (
        <>
            <PlacementSection path={ path } />
            <MountedSection path={ path } />
            <CartSection path={ path } />
        </>
    ) ;
} ;

SidePanelDemo.displayName = 'SidePanelDemo' ;

export default SidePanelDemo ;
