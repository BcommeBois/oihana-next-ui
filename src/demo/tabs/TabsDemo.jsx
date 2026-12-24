'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge     from '@/components/Badge' ;
import Button    from '@/components/Button' ;
import SidePanel from '@/components/panels/SidePanel' ;
import Tabs      from '@/components/tabs/Tabs' ;
import useModal  from '@/components/modals/hooks/useModal' ;

import Container from '@/display/Container' ;

import { placements , sizes , styles } from '@/themes/components/tab' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import
{
    MdHistory      as HistoryIcon ,
    MdPayments     as PaymentIcon ,
    MdReceiptLong  as InvoiceIcon ,
}
from 'react-icons/md' ;

/**
 * The tabs of the examples : the three parts of an invoice.
 *
 * @param {Object} invoice - The texts.
 * @returns {Object[]}
 */
const invoiceItems = invoice =>
[
    { id : 'detail'  , label : invoice.detail  , icon : <InvoiceIcon size={ 16 } /> , content : <p className="p-4">{ invoice.detailText }</p>  } ,
    { id : 'history' , label : invoice.history , icon : <HistoryIcon size={ 16 } /> , content : <p className="p-4">{ invoice.historyText }</p> } ,
    { id : 'payment' , label : invoice.payment , icon : <PaymentIcon size={ 16 } /> , content : <p className="p-4">{ invoice.paymentText }</p> } ,
] ;

const ACTIVATIONS = [ 'automatic' , 'manual' ] ;

/**
 * The four visual styles, side by side — `lift` is the one whose panel border has to
 * connect back to the active tab, so it is the one to eyeball.
 */
const StyleSection = ( { path } ) =>
{
    const { invoice , styles : t } = useI18n( path ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-col gap-8">
                { [ undefined , ...styles ].map( value =>
                (
                    <div key={ value ?? 'plain' } className="flex flex-col gap-2">
                        <Badge color="neutral">{ value ? `style="${ value }"` : t.plain }</Badge>
                        <Tabs
                            ariaLabel = { format( t.aria , value ?? t.plain ) }
                            items     = { invoiceItems( invoice ) }
                            style     = { value }
                        />
                    </div>
                ) ) }
            </div>

        </Container>
    ) ;
} ;

StyleSection.displayName = 'StyleSection' ;

/**
 * Sizes and placement. `bottom` is a pure CSS reorder — the DOM order never changes.
 */
const SizeSection = ( { path } ) =>
{
    const { invoice , sizes : t } = useI18n( path ) ;

    const [ size      , setSize      ] = useState( 'md' ) ;
    const [ placement , setPlacement ] = useState( 'top' ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <div className="flex flex-col gap-3 p-4 rounded-box bg-base-100">

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold w-24">{ t.size }</span>
                    { sizes.map( value =>
                    (
                        <Button
                            key     = { value }
                            size    = "sm"
                            color   = { size === value ? 'primary' : 'neutral' }
                            style   = { size === value ? undefined : 'outline' }
                            onClick = { () => setSize( value ) }
                        >
                            { value }
                        </Button>
                    ) ) }
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold w-24">{ t.placement }</span>
                    { placements.map( value =>
                    (
                        <Button
                            key     = { value }
                            size    = "sm"
                            color   = { placement === value ? 'primary' : 'neutral' }
                            style   = { placement === value ? undefined : 'outline' }
                            onClick = { () => setPlacement( value ) }
                        >
                            { value }
                        </Button>
                    ) ) }
                </div>

            </div>

            <Tabs
                ariaLabel = { t.aria }
                items     = { invoiceItems( invoice ) }
                placement = { placement }
                size      = { size }
                style     = "lift"
            />

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

SizeSection.displayName = 'SizeSection' ;

/**
 * Keyboard behaviour and the disabled state — the part that cannot be checked by
 * looking at the page, only by using it.
 */
const KeyboardSection = ( { path } ) =>
{
    const { keyboard : t } = useI18n( path ) ;

    const [ activation , setActivation ] = useState( 'automatic' ) ;

    const items =
    [
        { id : 'one'     , label : t.one     , content : <p className="p-4">{ t.oneText }</p> } ,
        { id : 'two'     , label : t.two     , content : <p className="p-4">{ t.twoText }</p> } ,
        { id : 'blocked' , label : t.blocked , content : <p className="p-4">{ t.blockedText }</p> , disabled : true } ,
        { id : 'three'   , label : t.three   , content : <p className="p-4">{ t.threeText }</p> } ,
    ] ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-wrap items-center gap-2 p-4 rounded-box bg-base-100">
                <span className="text-sm font-semibold w-24">{ t.activation }</span>
                { ACTIVATIONS.map( value =>
                (
                    <Button
                        key     = { value }
                        size    = "sm"
                        color   = { activation === value ? 'primary' : 'neutral' }
                        style   = { activation === value ? undefined : 'outline' }
                        onClick = { () => setActivation( value ) }
                    >
                        { value }
                    </Button>
                ) ) }
            </div>

            <Tabs
                activation = { activation }
                ariaLabel  = { t.aria }
                items      = { items }
                style      = "border"
            />

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

KeyboardSection.displayName = 'KeyboardSection' ;

const PANELS = [ 'A' , 'B' , 'C' ] ;

let mountSequence = 0 ;

/**
 * Shows in which order its panel was first drawn : the only way to see `lazy` work.
 *
 * The number is taken in an effect, never in the render : the server and the browser
 * would not count the same. The ref keeps the first number when the effect runs twice.
 */
const MountStamp = ( { name , text } ) =>
{
    const [ order , setOrder ] = useState( null ) ;

    const taken = useRef( null ) ;

    useEffect( () =>
    {
        if ( taken.current === null ) { taken.current = ++mountSequence ; }
        setOrder( taken.current ) ;
    } , [] ) ;

    return (
        <div className="p-4">
            <Badge color="accent">{ format( text , name , order ?? '—' ) }</Badge>
        </div>
    ) ;
} ;

MountStamp.displayName = 'MountStamp' ;

/**
 * `lazy` defers a panel's children until its tab has been selected once.
 */
const LazySection = ( { path } ) =>
{
    const { lazy : t } = useI18n( path ) ;

    const [ lazy  , setLazy  ] = useState( false ) ;
    const [ nonce , setNonce ] = useState( 0 ) ;

    const items = PANELS.map( name => ( { content : <MountStamp name={ name } text={ t.stamp } /> , id : name , label : format( t.tab , name ) } ) ) ;

    const reset = () =>
    {
        mountSequence = 0 ;
        setNonce( n => n + 1 ) ;
    } ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <div className="flex flex-wrap items-center gap-2 p-4 rounded-box bg-base-100">
                <Button
                    size    = "sm"
                    color   = { lazy ? 'primary' : 'neutral' }
                    style   = { lazy ? undefined : 'outline' }
                    onClick = { () => { setLazy( !lazy ) ; reset() ; } }
                >
                    lazy = { String( lazy ) }
                </Button>

                <Button size="sm" style="outline" onClick={ reset }>
                    { t.reset }
                </Button>
            </div>

            <Tabs
                ariaLabel = { t.aria }
                items     = { items }
                key       = { `${ lazy }-${ nonce }` }
                lazy      = { lazy }
                style     = "box"
            />

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

LazySection.displayName = 'LazySection' ;

/**
 * Tabs inside an overlay panel.
 */
const InPanelSection = ( { path } ) =>
{
    const { invoice , panel : t } = useI18n( path ) ;

    const { modalRef , open } = useModal() ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

            <Button color="primary" onClick={ open }>
                <InvoiceIcon size={ 18 } />
                { t.open }
            </Button>

            <SidePanel
                ref          = { modalRef }
                title        = { invoice.title }
                icon         = { <InvoiceIcon size={ 22 } /> }
                agree        = { t.close }
                showDisagree = { false }
            >
                <Tabs
                    ariaLabel = { t.aria }
                    items     = { invoiceItems( invoice ) }
                    size      = "sm"
                    style     = "border"
                />
            </SidePanel>

        </Container>
    ) ;
} ;

InPanelSection.displayName = 'InPanelSection' ;

/**
 * Demo of `Tabs` : the tabs of a page, on daisyUI's `tabs`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.tabs.tabs'] - Dot notation path to the demo locale.
 */
const TabsDemo = ( { path = 'demo.tabs.tabs' } ) =>
{
    return (
        <>
            <StyleSection path={ path } />
            <SizeSection path={ path } />
            <KeyboardSection path={ path } />
            <LazySection path={ path } />
            <InPanelSection path={ path } />
        </>
    ) ;
} ;

TabsDemo.displayName = 'TabsDemo' ;

export default TabsDemo ;
