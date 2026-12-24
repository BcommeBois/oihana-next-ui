'use client' ;

/**
 * StepDemo — `Steps` and `Step` : an order step by step, the content of the
 * circle, the direction and the colours.
 *
 * @module demo/StepDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;
import Step   from '@/components/steps/Step' ;
import Steps  from '@/components/steps/Steps' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ChoiceRow   from '@/demo/ChoiceRow' ;
import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import { HORIZONTAL , VERTICAL , colors , directions } from '@/themes/components/step' ;

import
{
    MdCheck         as CheckIcon ,
    MdCreditCard    as PaymentIcon ,
    MdLocalShipping as ShippingIcon ,
    MdShoppingCart  as CartIcon ,
}
from 'react-icons/md' ;

/**
 * The steps of an order, by the key of their name.
 * @type {string[]}
 */
const ORDER = [ 'cart' , 'address' , 'payment' , 'review' ] ;

const LAST = ORDER.length - 1 ;

const SIGNS = { question : '?' , alert : '!' , valid : '✓' , empty : '' , favourite : '★' } ;

const RESPONSIVE = { xs : VERTICAL , lg : HORIZONTAL } ;

/**
 * `current` colours the steps, and a past step can be clicked to go back.
 *
 * @param {Object}   props
 * @param {Object[]} props.items - The steps of the order.
 * @param {string}   props.none - The name of the empty colour.
 * @param {Object}   props.t - The texts of the example.
 */
const FunnelExample = ( { items , none , t } ) =>
{
    const [ color         , setColor         ] = useState( 'success' ) ;
    const [ current       , setCurrent       ] = useState( 1 ) ;
    const [ currentColor  , setCurrentColor  ] = useState( 'primary' ) ;
    const [ upcomingColor , setUpcomingColor ] = useState( undefined ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <Steps
                ariaLabel     = { t.label }
                className     = "w-full"
                color         = { color }
                current       = { current }
                currentColor  = { currentColor }
                direction     = { { xs : VERTICAL , md : HORIZONTAL } }
                items         = { items.map( ( item , index ) => ( { ...item , onClick : index <= current ? () => setCurrent( index ) : undefined } ) ) }
                upcomingColor = { upcomingColor }
            />

            <div className="flex flex-wrap items-center gap-2">
                <Button disabled={ current === 0 } onClick={ () => setCurrent( index => index - 1 ) } size="sm" style="outline">{ t.previous }</Button>
                <Button color="primary" disabled={ current === LAST } onClick={ () => setCurrent( index => index + 1 ) } size="sm">{ t.next }</Button>
                <Badge color="accent">{ format( t.current , items[ current ].label ) }</Badge>
            </div>

            <div className="flex flex-col gap-3 rounded-box bg-base-100 p-4">
                <ChoiceRow label="color"         onChange={ setColor }         options={ colors } value={ color } />
                <ChoiceRow label="currentColor"  onChange={ setCurrentColor }  options={ colors } value={ currentColor } />
                <ChoiceRow label="upcomingColor" none={ none } onChange={ setUpcomingColor } options={ colors } value={ upcomingColor } />
            </div>

            <p className="text-xs text-base-content/70"><RichText>{ t.note }</RichText></p>

        </ExampleCard>
    ) ;
} ;

FunnelExample.displayName = 'FunnelExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.steps'] - Dot notation path to the demo locale.
 */
const StepDemo = ( { path = 'demo.display.steps' } ) =>
{
    const { bubble , direction : way , free , funnel , none , steps } = useI18n( path ) ;

    const [ direction , setDirection ] = useState( HORIZONTAL ) ;

    const items = ORDER.map( id => ( { id , label : steps[ id ] } ) ) ;

    return (
        <div className="flex flex-col gap-6">

            <FunnelExample items={ items } none={ none } t={ funnel } />

            <ExampleCard text={ bubble.text } title={ bubble.title }>

                <Sample title={ bubble.numbers }>
                    <Steps className="w-full" color="neutral" current={ LAST } items={ items } />
                </Sample>

                <Sample title={ bubble.signs }>
                    <Steps className="w-full">
                        { Object.entries( SIGNS ).map( ( [ name , sign ] ) => <Step color="neutral" content={ sign } key={ name } label={ bubble[ name ] } /> ) }
                    </Steps>
                </Sample>

                <Sample title={ bubble.icons }>
                    <Steps className="w-full">
                        <Step color="success" icon={ <CartIcon /> }     label={ steps.cart } />
                        <Step color="success" icon={ <PaymentIcon /> }  label={ steps.payment } />
                        <Step color="primary" icon={ <ShippingIcon /> } label={ bubble.sent } />
                        <Step icon={ <CheckIcon /> } label={ steps.review } />
                    </Steps>
                </Sample>

            </ExampleCard>

            <ExampleCard title={ way.title }>
                <ChoiceRow label="direction" onChange={ setDirection } options={ directions } value={ direction } />
                <Steps className="w-full" current={ 1 } direction={ direction } items={ items } />
                <Sample title={ way.responsive }>
                    <Steps className="w-full" current={ 1 } direction={ RESPONSIVE } items={ items } />
                </Sample>
            </ExampleCard>

            <ExampleCard text={ free.text } title={ free.title }>
                <Steps
                    className = "w-full"
                    items     = {
                    [
                        { color : 'info'  , id : 'read'   , label : free.read } ,
                        { color : 'info'  , id : 'check'  , label : free.check } ,
                        { color : 'info'  , id : 'copy'   , label : free.copy } ,
                        { color : 'error' , id : 'failed' , label : free.failed , content : '?' } ,
                    ] }
                />
            </ExampleCard>

        </div>
    ) ;
} ;

StepDemo.displayName = 'StepDemo' ;

export default StepDemo ;
