'use client' ;

/**
 * IndicatorDemo — `Indicator`, a badge on the corner of an element.
 *
 * @module demo/IndicatorDemo
 */

import { useState } from 'react' ;

import { MdShoppingCart as CartIcon } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import Indicator , { IndicatorItem } from '@/components/Indicator' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import { alignments , positions } from '@/themes/components/indicator' ;

/**
 * The counter of a basket : at zero, there is no badge.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const CartExample = ( { t } ) =>
{
    const [ count , setCount ] = useState( 3 ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-wrap items-center gap-6">

                <div className="flex items-center gap-2">
                    <Button aria-label={ t.less } onClick={ () => setCount( value => Math.max( 0 , value - 1 ) ) } size="sm" style="outline">−</Button>
                    <Badge color="neutral">{ count }</Badge>
                    <Button aria-label={ t.more } onClick={ () => setCount( value => value + 1 ) } size="sm" style="outline">+</Button>
                </div>

                <Indicator item={ count > 0 && <Badge aria-hidden color="secondary">{ count }</Badge> }>
                    <Button aria-label={ format( t.label , count ) } color="primary">
                        <CartIcon size={ 18 } />
                        { t.cart }
                    </Button>
                </Indicator>

            </div>

            <p className="text-xs text-base-content/70"><RichText>{ t.note }</RichText></p>

        </ExampleCard>
    ) ;
} ;

CartExample.displayName = 'CartExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.indicator'] - Dot notation path to the demo locale.
 */
const IndicatorDemo = ( { path = 'demo.display.indicator' } ) =>
{
    const { cart , places , several , width } = useI18n( path ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:col-span-2" text={ places.text } title={ places.title }>
                <div className="flex flex-col gap-6 pt-2">
                    { positions.map( position => (
                        <div className="flex flex-wrap items-center gap-8" key={ position }>
                            <span className="w-20 font-mono text-sm">{ position }</span>
                            { alignments.map( align => (
                                <div className="flex flex-col items-center gap-2" key={ align }>
                                    <Indicator align={ align } item={ <Badge color="secondary">8</Badge> } position={ position }>
                                        <div className="grid h-20 w-28 place-items-center rounded-box bg-base-300 text-sm">{ places.content }</div>
                                    </Indicator>
                                    <span className="font-mono text-xs text-base-content/70">{ align }</span>
                                </div>
                            ) ) }
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <CartExample t={ cart } />

            <ExampleCard text={ several.text } title={ several.title }>
                <Indicator className="mt-2">
                    <IndicatorItem align="start">
                        <Badge color="error">!</Badge>
                    </IndicatorItem>
                    <IndicatorItem align="end">
                        <Badge color="info">12</Badge>
                    </IndicatorItem>
                    <IndicatorItem align="center" position="bottom">
                        <Badge color="success">{ several.fresh }</Badge>
                    </IndicatorItem>
                    <div className="grid h-32 w-52 place-items-center rounded-box bg-base-300 text-sm">{ several.content }</div>
                </Indicator>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ width.text } title={ width.title }>
                <Sample title={ width.without }>
                    <Indicator item={ <Badge color="secondary">3</Badge> }>
                        <Button className="w-full" color="primary">{ width.submit }</Button>
                    </Indicator>
                </Sample>
                <Sample title={ width.with }>
                    <Indicator className="w-full" item={ <Badge color="secondary">3</Badge> }>
                        <Button className="w-full" color="primary">{ width.submit }</Button>
                    </Indicator>
                </Sample>
            </ExampleCard>

        </div>
    ) ;
} ;

IndicatorDemo.displayName = 'IndicatorDemo' ;

export default IndicatorDemo ;
