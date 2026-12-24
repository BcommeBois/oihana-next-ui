'use client' ;

/**
 * RadioDemo — `Radio` and `RadioGroup`, to choose a single answer.
 *
 * @module demo/radios/RadioDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import Radio      from '@/components/radios/Radio' ;
import RadioGroup from '@/components/radios/RadioGroup' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

const OPTIONS = [ 1 , 2 , 3 ] ;

const GARMENT_SIZES = [ 'S' , 'M' , 'L' , 'XL' ].map( value => ( { label : value , value } ) ) ;

const DELIVERIES = [ 'standard' , 'express' , 'overnight' , 'pickup' ] ;

const PRICES = { free : 0 , monthly : 29 , yearly : 290 } ;

const CARD_BRANDS = 'Visa, Mastercard, Amex' ;

const FRAME = 'flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.radios.radio'] - Dot notation path to the demo locale.
 */
const RadioDemo = ( { path = 'demo.radios.radio' } ) =>
{
    const t = useI18n( path ) ;

    const { delivery , disabled , garment , helper , plans , position , simple , uses } = t ;
    const { payment , subscription , survey } = uses ;

    const { formatNumber } = useNumberFormat() ;

    const [ plan     , setPlan     ] = useState( 'pro' ) ;
    const [ size     , setSize     ] = useState( 'M' ) ;
    const [ shipping , setShipping ] = useState( 'standard' ) ;

    const euros = value => formatNumber( value , { currency : 'EUR' , maximumFractionDigits : 0 , style : 'currency' } ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ simple.title }>
                { OPTIONS.map( ( option , index ) => (
                    <Radio defaultChecked={ index === 0 } key={ option } label={ format( simple.option , option ) } name="radio-simple" value={ String( option ) } />
                ) ) }
            </ExampleCard>

            <ExampleCard title={ position.title }>
                <Radio defaultChecked label={ position.right } labelPosition="right" name="radio-right" />
                <Radio defaultChecked label={ position.left }  labelPosition="left"  name="radio-left" />
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( name => <Radio defaultChecked key={ name } label={ name } name={ `radio-${ name }` } size={ name } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { COLORS.map( color => <Radio color={ color } defaultChecked key={ color } label={ color } name={ `radio-${ color }` } /> ) }
            </ExampleCard>

            <ExampleCard title={ helper.title }>
                <Radio defaultChecked helper={ helper.freeHelp } label={ helper.free } name="radio-helper" value="free" />
                <Radio helper={ helper.proHelp } label={ helper.pro } name="radio-helper" value="pro" />
            </ExampleCard>

            <ExampleCard title={ disabled.title }>
                <Radio disabled label={ disabled.off } name="radio-disabled-off" />
                <Radio defaultChecked disabled label={ disabled.on } name="radio-disabled-on" />
            </ExampleCard>

            <ExampleCard title={ plans.title }>
                <RadioGroup
                    color    = "primary"
                    label    = { plans.label }
                    name     = "plan-group"
                    onChange = { setPlan }
                    options  =
                    { [
                        { helper : format( plans.freeHelp , euros( PRICES.free ) )   , label : plans.free , value : 'free' } ,
                        { helper : format( plans.proHelp , euros( PRICES.monthly ) ) , label : plans.pro  , value : 'pro'  } ,
                        { helper : plans.enterpriseHelp , label : plans.enterprise , value : 'enterprise' } ,
                    ] }
                    value    = { plan }
                />
                <div className="flex items-center gap-2 text-sm">
                    <span>{ plans.chosen }</span>
                    <Badge color="primary">{ plans[ plan ] }</Badge>
                </div>
            </ExampleCard>

            <ExampleCard title={ garment.title }>
                <RadioGroup color="secondary" label={ garment.label } layout="horizontal" name="size-group" onChange={ setSize } options={ GARMENT_SIZES } value={ size } />
                <div className="flex items-center gap-2 text-sm">
                    <span>{ garment.chosen }</span>
                    <Badge color="secondary">{ size }</Badge>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ delivery.title }>
                <RadioGroup
                    color    = "accent"
                    layout   = "grid"
                    legend   = { delivery.legend }
                    name     = "delivery-group"
                    onChange = { setShipping }
                    options  = { DELIVERIES.map( value => ( { helper : delivery[ `${ value }Help` ] , label : delivery[ value ] , value } ) ) }
                    useFieldset
                    value    = { shipping }
                />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-3">

                    <Sample title={ payment.title }>
                        <div className={ FRAME }>
                            <RadioGroup
                                color        = "primary"
                                defaultValue = "card"
                                name         = "payment"
                                options      =
                                { [
                                    { helper : CARD_BRANDS        , label : payment.card   , value : 'card'   } ,
                                    { helper : payment.paypalHelp , label : payment.paypal , value : 'paypal' } ,
                                    { helper : payment.bankHelp   , label : payment.bank   , value : 'bank'   } ,
                                ] }
                            />
                            <Button color="primary">{ payment.next }</Button>
                        </div>
                    </Sample>

                    <Sample title={ subscription.title }>
                        <div className={ FRAME }>
                            <div className="flex flex-col gap-2 rounded-box bg-base-200 p-4">
                                <Radio color="primary" defaultChecked label={ subscription.monthly } name="subscription" value="monthly" />
                                <p className="text-2xl font-bold">{ euros( PRICES.monthly ) } <span className="text-sm font-normal">{ subscription.perMonth }</span></p>
                                <p className="text-sm text-base-content/70">{ subscription.monthlyText }</p>
                            </div>
                            <div className="flex flex-col gap-2 rounded-box bg-base-200 p-4">
                                <Radio color="primary" label={ subscription.yearly } name="subscription" value="yearly" />
                                <p className="text-2xl font-bold">{ euros( PRICES.yearly ) } <span className="text-sm font-normal">{ subscription.perYear }</span></p>
                                <p className="text-sm text-base-content/70">{ subscription.yearlyText }</p>
                                <Badge color="success" size="sm">{ subscription.best }</Badge>
                            </div>
                            <Button color="primary">{ subscription.submit }</Button>
                        </div>
                    </Sample>

                    <Sample title={ survey.title }>
                        <div className={ FRAME }>
                            <RadioGroup
                                color   = "success"
                                label   = { survey.question }
                                name    = "satisfaction"
                                options = { survey.answers.map( ( label , index ) => ( { label , value : String( survey.answers.length - index ) } ) ) }
                            />
                            <RadioGroup
                                color   = "primary"
                                label   = { survey.recommend }
                                layout  = "horizontal"
                                name    = "recommend"
                                options =
                                { [
                                    { label : survey.yes   , value : 'yes'   } ,
                                    { label : survey.no    , value : 'no'    } ,
                                    { label : survey.maybe , value : 'maybe' } ,
                                ] }
                            />
                            <Button color="primary">{ survey.submit }</Button>
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

RadioDemo.displayName = 'RadioDemo' ;

export default RadioDemo ;
