'use client' ;

/**
 * ImageCompareDemo — the same armchair in two colours, compared four ways.
 *
 * @module demo/images/ImageCompareDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;

import ImageCompare , { VERTICAL } from '@/components/images/ImageCompare' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import Container from '@/display/Container' ;

const LINEN      = 'linen' ;
const SAGE       = 'sage' ;
const TERRACOTTA = 'terracotta' ;

const PLACES = [ 0 , 25 , 50 , 100 ] ;

const SIZES = '(min-width: 1024px) 36rem, 100vw' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.images.compare'] - Dot notation path to the demo locale.
 */
const ImageCompareDemo = ( { path = 'demo.images.compare' } ) =>
{
    const { colors , examples , front , names , room , text , title } = useI18n( path ) ;

    const [ place , setPlace ] = useState( 25 ) ;

    const seen = ( view , color , named ) =>
    ({
        alt   : format( view === 'front' ? front : room , colors[ color ] ) ,
        label : named ? names[ color ] : undefined ,
        src   : `/products/armchair-${ color }-${ view }.svg` ,
    }) ;

    return (
        <Container className="flex flex-col gap-4" maxWidth="max-w-6xl">

            <h2 className="text-2xl font-semibold">{ title }</h2>
            <p className="text-sm text-base-content/70"><RichText>{ text }</RichText></p>

            <div className="grid gap-4 lg:grid-cols-2">

                <ExampleCard { ...examples.basic }>
                    <ImageCompare after={ seen( 'room' , TERRACOTTA ) } before={ seen( 'room' , LINEN ) } sizes={ SIZES } />
                </ExampleCard>

                <ExampleCard { ...examples.labels }>
                    <ImageCompare showLabels after={ seen( 'room' , SAGE ) } before={ seen( 'room' , LINEN ) } sizes={ SIZES } />
                </ExampleCard>

                <ExampleCard { ...examples.led }>
                    <ImageCompare
                        showLabels
                        after       = { seen( 'front' , SAGE , true ) }
                        aspectRatio = "1/1"
                        before      = { seen( 'front' , TERRACOTTA , true ) }
                        onChange    = { setPlace }
                        sizes       = { SIZES }
                        value       = { place }
                    />
                    <div className="flex flex-wrap items-center gap-2">
                        { PLACES.map( value => (
                            <Button color="primary" key={ value } onClick={ () => setPlace( value ) } size="sm" style={ value === place ? undefined : 'soft' }>{ value } %</Button>
                        ) ) }
                        <code className="text-xs">value = { place }</code>
                    </div>
                </ExampleCard>

                <ExampleCard { ...examples.vertical }>
                    <ImageCompare showLabels after={ seen( 'room' , TERRACOTTA , true ) } before={ seen( 'room' , SAGE , true ) } orientation={ VERTICAL } sizes={ SIZES } />
                </ExampleCard>

            </div>

        </Container>
    ) ;
} ;

ImageCompareDemo.displayName = 'ImageCompareDemo' ;

export default ImageCompareDemo ;
