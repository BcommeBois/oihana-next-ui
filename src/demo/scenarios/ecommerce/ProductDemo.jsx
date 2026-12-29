'use client' ;

import { useMemo , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdAddShoppingCart , MdShoppingCart } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import Button         from '@/components/Button' ;
import ColorIndicator from '@/components/colors/ColorIndicator' ;
import InputCounter   from '@/components/inputs/InputCounter' ;
import Carousel       from '@/components/layouts/Carousel' ;
import LinkButton     from '@/components/links/LinkButton' ;
import MediaGallery   from '@/components/media/MediaGallery' ;
import PickerOption   from '@/components/pickers/PickerOption' ;
import FieldTable     from '@/components/tables/FieldTable' ;

import useToast from '@/contexts/toasts/useToast' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ArmchairCard , { ARMCHAIRS } from '@/demo/layouts/ArmchairCard' ;

import { Panel , UsedComponents } from '@/demo/scenarios/shared' ;

/** The finishes of the armchair : the colour of the swatch, and the price. */
const FINISHES = Object.freeze(
{
    linen      : { color : '#d6c7ad' , price : 189 } ,
    sage       : { color : '#94a98c' , price : 209 } ,
    terracotta : { color : '#cf7f5f' , price : 209 } ,
} ) ;

const VIEWS = Object.freeze( [ 'front' , 'side' , 'fabric' , 'room' ] ) ;

const MOST = 9 ;

const LOAD = 120 ;

const WEIGHT = 18.5 ;

const KILOGRAMS = Object.freeze( { style : 'unit' , unit : 'kilogram' } ) ;

/**
 * The components the screen is built of, and the page that shows each one.
 */
const USED =
[
    { href : '/components/mediaGallery'          , name : 'MediaGallery' } ,
    { href : '/components/mediaViewer'           , name : 'MediaViewerModal' } ,
    { href : '/components/pickers'               , name : 'PickerOption' } ,
    { href : '/components/inputs?filter=counter' , name : 'InputCounter' } ,
    { href : '/components/carousel'              , name : 'Carousel' } ,
    { href : '/components/toasts'                , name : 'useToast' } ,
] ;

/**
 * A product page : its photos, three finishes, a quantity, the cart, and others close to it.
 *
 * Each photo has the name of its view for `id` : another finish changes the
 * photos, and the gallery stays on the same view.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.scenarios.ecommerce.product'] - Dot notation path to the demo locale.
 */
const ProductDemo = ( { path = 'demo.scenarios.ecommerce.product' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { formatNumber } = useNumberFormat() ;

    const { toast } = useToast() ;

    const [ finish   , setFinish   ] = useState( 'linen' ) ;
    const [ quantity , setQuantity ] = useState( 1 ) ;
    const [ cart     , setCart     ] = useState( 0 ) ;

    const { finishes , name , views } = t ;

    const photos = useMemo( () => VIEWS.map( view => (
    {
        id    : view ,
        src   : `/products/armchair-${ finish }-${ view }.svg` ,
        title : [ name , finishes?.[ finish ] , views?.[ view ] ].filter( Boolean ).join( ', ' ) ,
        type  : 'image/svg+xml' ,
    } ) ) , [ finish , finishes , name , views ] ) ;

    const euros = value => formatNumber( value , { currency : 'EUR' , style : 'currency' } ) ;

    const add = () =>
    {
        setCart( cart + quantity ) ;
        toast( format( t.added ?? '{0} × {1}, {2}' , quantity , name , finishes?.[ finish ] ) , 'success' ) ;
    } ;

    const addOther = other =>
    {
        setCart( cart + 1 ) ;
        toast( format( t.nearAdded ?? '{0}' , other ) , 'success' ) ;
    } ;

    const facts =
    [
        { key : 'material' , value : t.materials?.[ finish ] } ,
        { key : 'size'     , value : t.size } ,
        { key : 'weight'   , value : formatNumber( WEIGHT , KILOGRAMS ) } ,
        { key : 'load'     , value : formatNumber( LOAD , KILOGRAMS ) } ,
        { key : 'care'     , value : t.care } ,
    ] ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-6xl">

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">

                <MediaGallery items={ photos } priority sizes="(min-width: 72rem) 34rem, (min-width: 64rem) 50vw, 100vw" title={ name } />

                <div className="flex min-w-0 flex-col gap-6">

                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-bold">{ name }</h2>
                        <p className="text-base-content/70">{ t.summary }</p>
                        <p>
                            <span className="text-2xl font-bold tabular-nums">{ euros( FINISHES[ finish ].price ) }</span>
                            { ' ' }
                            <span className="text-sm text-base-content/70">{ t.price }</span>
                        </p>
                    </div>

                    <fieldset className="flex flex-col gap-2">
                        <legend className="mb-2 text-sm font-medium">{ t.finish }</legend>
                        { Object.entries( FINISHES ).map( ( [ key , { color , price } ] ) => (
                            <PickerOption
                                checked  = { finish === key }
                                key      = { key }
                                name     = "product-finish"
                                note     = { euros( price ) }
                                onSelect = { () => setFinish( key ) }
                                title    = { <span className="flex items-center gap-2"><ColorIndicator color={ color } shape="circle" size="sm" />{ finishes?.[ key ] }</span> }
                            />
                        ) ) }
                    </fieldset>

                    <div className="flex flex-wrap items-end gap-3">
                        <InputCounter
                            className = "w-36"
                            label     = { t.quantity }
                            max       = { MOST }
                            min       = { 1 }
                            onChange  = { value => setQuantity( Number( value ) || 1 ) }
                            precision = { 0 }
                            repeat
                            showIcon  = { false }
                            value     = { quantity }
                        />
                        <Button color="primary" icon={ MdAddShoppingCart } onClick={ add }>{ t.add }</Button>
                        { cart > 0 && (
                            <LinkButton href="/scenarios/ecommerce/checkout" icon={ MdShoppingCart }>{ format( t.cart ?? '{0}' , cart ) }</LinkButton>
                        ) }
                    </div>

                    <Panel title={ t.description }>
                        <p className="text-sm">{ t.text }</p>
                    </Panel>

                    <Panel title={ t.facts }>
                        <FieldTable rows={ facts.map( ( { key , value } ) => ( { key , label : t.fields?.[ key ] , value } ) ) } />
                    </Panel>
                </div>
            </div>

            <Carousel title={ t.near }>
                { ARMCHAIRS.map( ( { id , name : other , photo , price } ) => (
                    <ArmchairCard key={ id } name={ other } photo={ photo }>
                        <div className="flex items-center justify-between gap-2">
                            <span className="tabular-nums">{ euros( price ) }</span>
                            <Button icon={ MdAddShoppingCart } onClick={ () => addOther( other ) } title={ format( t.nearName ?? '{0}' , other ) }>{ t.nearAdd }</Button>
                        </div>
                    </ArmchairCard>
                ) ) }
            </Carousel>

            <UsedComponents items={ USED } note={ t.used?.note } title={ t.used?.title } />
        </Container>
    ) ;
} ;

export default ProductDemo ;
