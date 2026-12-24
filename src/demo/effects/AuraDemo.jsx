'use client' ;

/**
 * AuraDemo — `Aura`, a light that turns around an element.
 *
 * @module demo/effects/AuraDemo
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import Aura   from '@/components/Aura' ;
import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import { HOVER , RAINBOW , sizes , variants } from '@/themes/effects/aura' ;

const DURATIONS = [ 2000 , 10000 ] ;

const ROW = 'flex flex-wrap items-center gap-8 p-2' ;

/** A plain card to put a light around. */
const Block = ( { children } ) =>
(
    <div className="card bg-base-100 text-base-content">
        <div className="card-body"><p>{ children }</p></div>
    </div>
) ;

Block.displayName = 'Block' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.aura'] - Dot notation path to the demo locale.
 */
const AuraDemo = ( { path = 'demo.display.aura' } ) =>
{
    const { color , duration , hover , sizes : scale , usual , variants : effects } = useI18n( path ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ usual.title }>
                <div className={ ROW }>
                    <Aura><Block>{ usual.card }</Block></Aura>
                    <Aura><Button>{ usual.button }</Button></Aura>
                </div>
            </ExampleCard>

            <ExampleCard title={ color.title }>
                <div className={ ROW }>
                    <Aura color="warning"><Block>{ color.color }</Block></Aura>
                    <Aura background="primary" color="primary"><Block>{ color.both }</Block></Aura>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ effects }>
                <div className={ ROW }>
                    { variants.map( variant => <Aura key={ variant } variant={ variant }><Block>{ variant }</Block></Aura> ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ hover.text } title={ hover.title }>
                <div className={ ROW }>
                    <Aura trigger={ HOVER } variant={ RAINBOW }><Block>{ hover.over }</Block></Aura>
                    <Aura color="primary" trigger={ HOVER }><Button>{ hover.over }</Button></Aura>
                </div>
            </ExampleCard>

            <ExampleCard title={ scale }>
                <div className={ ROW }>
                    { sizes.map( size => <Aura key={ size } size={ size }><Button>{ size }</Button></Aura> ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ duration.title }>
                <div className={ ROW }>
                    { DURATIONS.map( value => (
                        <Aura duration={ value } key={ value } variant={ RAINBOW }><Block>{ format( duration.text , value ) }</Block></Aura>
                    ) ) }
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

AuraDemo.displayName = 'AuraDemo' ;

export default AuraDemo ;
