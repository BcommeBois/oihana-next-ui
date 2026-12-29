'use client' ;

/**
 * CarouselDemo — cards with a title and a link, small cards, and cards that all fit.
 *
 * @module demo/layouts/CarouselDemo
 */

import Link from 'next/link' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Carousel   from '@/components/layouts/Carousel' ;
import LinkButton from '@/components/links/LinkButton' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useDateFormat   from '@/hooks/useDateFormat' ;
import useNumberFormat from '@/hooks/useNumberFormat' ;

import ExampleCard from '@/demo/ExampleCard' ;

import ArmchairCard , { ARMCHAIRS } from './ArmchairCard' ;

const PRODUCT = '/scenarios/ecommerce/product' ;

const VISITS = [ 128 , 96 , 143 , 151 , 170 , 88 , 74 , 132 , 149 , 138 , 162 , 185 , 91 , 67 ] ;

const DAYS = VISITS.map( ( visits , index ) => ( { date : new Date( 2026 , 5 , index + 1 , 12 ) , visits } ) ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.carousel'] - Dot notation path to the demo locale.
 */
const CarouselDemo = ( { path = 'demo.layouts.carousel' } ) =>
{
    const { cards , days , few } = useI18n( path ) ;

    const { formatDate }   = useDateFormat() ;
    const { formatNumber } = useNumberFormat() ;

    // The link covers its card : one press, and one stop of the Tab key.
    const armchair = ( { id , name , photo , price } ) => (
        <ArmchairCard
            key   = { id }
            name  = { name }
            photo = { photo }
            title = { <Link className="after:absolute after:inset-0 after:rounded-box focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-base-content" href={ PRODUCT }>{ name }</Link> }
        >
            <p className="tabular-nums">{ formatNumber( price , { currency : 'EUR' , style : 'currency' } ) }</p>
        </ArmchairCard>
    ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard text={ cards.text } title={ cards.title }>
                <Carousel action={ <LinkButton href={ PRODUCT } size="sm" style="ghost">{ cards.all }</LinkButton> } title={ cards.name } titleAs="h3">
                    { ARMCHAIRS.map( armchair ) }
                </Carousel>
            </ExampleCard>

            <ExampleCard text={ days.text } title={ days.title }>
                <Carousel gap={ 2 } itemWidth="8rem" label={ days.name }>
                    { DAYS.map( ( { date , visits } ) => (
                        <div className="rounded-box border border-base-300 bg-base-100 p-3" key={ visits }>
                            <p className="text-xs text-base-content/70">{ formatDate( date , { pattern : 'ddd D' } ) }</p>
                            <p className="font-semibold tabular-nums">{ format( days.visits , formatNumber( visits ) ) }</p>
                        </div>
                    ) ) }
                </Carousel>
            </ExampleCard>

            <ExampleCard text={ few.text } title={ few.title }>
                <Carousel title={ few.name } titleAs="h3">
                    { ARMCHAIRS.slice( 0 , 2 ).map( armchair ) }
                </Carousel>
            </ExampleCard>

        </div>
    ) ;
} ;

CarouselDemo.displayName = 'CarouselDemo' ;

export default CarouselDemo ;
