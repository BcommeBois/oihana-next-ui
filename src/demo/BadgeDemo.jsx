'use client' ;

/**
 * BadgeDemo — `Badge` : its colours, sizes, styles and a few uses.
 *
 * @module demo/BadgeDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;
import Card   from '@/components/Card' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import { ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING } from '@/themes/colors' ;

import { DASH , GHOST , OUTLINE , SOFT , sizes } from '@/themes/components/badge' ;

const COLORS = [ NEUTRAL , PRIMARY , SECONDARY , ACCENT , INFO , SUCCESS , WARNING , ERROR ] ;

const STYLES = [ OUTLINE , DASH , SOFT , GHOST ] ;

/**
 * Colours out of the palette, by the key of their name.
 * @type {Object<string, string>}
 */
const FREE_COLORS = { violet : '#7C3AED' , amber : '#F59E0B' , sky : '#0EA5E9' , named : 'rebeccapurple' } ;

const TINTS = [ 0.08 , undefined , 0.3 , 0.6 , false ] ;

const DOTS = { online : SUCCESS , away : WARNING , offline : ERROR , inactive : NEUTRAL } ;

const STATES = { published : SUCCESS , draft : WARNING , rejected : ERROR , review : INFO , archived : NEUTRAL } ;

const TAGS = { 'React' : PRIMARY , 'Next.js' : SECONDARY , 'JavaScript' : ACCENT , 'Tailwind CSS' : INFO , 'daisyUI' : SUCCESS } ;

const PRIORITIES = { high : ERROR , medium : WARNING , low : INFO , none : NEUTRAL } ;

const SIGNS =
{
    done     : { color : SUCCESS   , sign : '✓' } ,
    failed   : { color : ERROR     , sign : '✗' } ,
    warning  : { color : WARNING   , sign : '⚠' } ,
    info     : { color : INFO      , sign : 'ℹ' } ,
    featured : { color : PRIMARY   , sign : '⭐' } ,
    hot      : { color : ACCENT    , sign : '🔥' } ,
    new      : { color : SECONDARY , sign : '🎉' } ,
} ;

const SNIPPET = `
<Badge color={ term.color }>{ term.label }</Badge>
<Badge color={ term.color } tint={ false }>{ term.label }</Badge>
` ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.badge'] - Dot notation path to the demo locale.
 */
const BadgeDemo = ( { path = 'demo.display.badge' } ) =>
{
    const t = useI18n( path ) ;

    const [ clicks , setClicks ] = useState( 0 ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.colors }>
                <div className="flex flex-wrap gap-2">
                    <Badge>{ t.usual }</Badge>
                    { COLORS.map( color => <Badge key={ color } color={ color }>{ color }</Badge> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                <div className="flex flex-wrap items-center gap-2">
                    { sizes.map( size => <Badge key={ size } color={ PRIMARY } size={ size }>{ size }</Badge> ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ t.styles }>
                <div className="grid gap-6 md:grid-cols-2">
                    { STYLES.map( style => (
                        <Sample key={ style } title={ `\`style="${ style }"\`` }>
                            <div className="flex flex-wrap gap-2">
                                { COLORS.map( color => <Badge key={ color } color={ color } style={ style }>{ color }</Badge> ) }
                            </div>
                        </Sample>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ t.free.text } title={ t.free.title }>
                <div className="flex flex-wrap items-center gap-2">
                    { Object.entries( FREE_COLORS ).map( ( [ name , color ] ) => (
                        <Badge key={ name } color={ color } size="sm">{ t.free[ name ] }</Badge>
                    ) ) }
                </div>
                <p className="text-xs text-base-content/70"><RichText>{ t.free.tint }</RichText></p>
                <div className="flex flex-wrap items-center gap-2">
                    { TINTS.map( tint => (
                        <Badge key={ String( tint ) } color={ FREE_COLORS.sky } size="sm" tint={ tint }>
                            { tint === undefined ? t.usual : `tint={ ${ tint } }` }
                        </Badge>
                    ) ) }
                </div>
                <Code>{ SNIPPET }</Code>
            </ExampleCard>

            <ExampleCard title={ t.mixed.title }>
                <div className="flex flex-wrap items-center gap-2">
                    <Badge color={ ERROR }   size="sm" style={ SOFT }>{ t.mixed.errors }</Badge>
                    <Badge color={ WARNING } size="md" style={ OUTLINE }>{ t.mixed.warnings }</Badge>
                    <Badge color={ SUCCESS } size="lg" style={ DASH }>✓ { t.mixed.active }</Badge>
                    <Badge color={ INFO }    size="xl" style={ GHOST }>ℹ { t.mixed.info }</Badge>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.icons.title }>
                <div className="flex flex-wrap gap-2">
                    { Object.entries( SIGNS ).map( ( [ name , { color , sign } ] ) => (
                        <Badge key={ name } color={ color }>{ sign } { t.icons[ name ] }</Badge>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.dots.title }>
                <div className="flex flex-wrap items-center gap-4">
                    { Object.entries( DOTS ).map( ( [ name , color ] ) => (
                        <div className="flex items-center gap-2" key={ name }>
                            <Badge color={ color } size="xs" />
                            <span>{ t.dots[ name ] }</span>
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.as.title }>
                <div className="flex flex-wrap gap-2">
                    <Badge as="a" color={ INFO }    href="#news" style={ OUTLINE }>{ t.as.news }</Badge>
                    <Badge as="a" color={ PRIMARY } href="#docs" style={ SOFT }>{ t.as.docs }</Badge>
                    <Badge as="button" className="cursor-pointer" color={ ACCENT } onClick={ () => setClicks( count => count + 1 ) } type="button">
                        { format( t.as.clicks , clicks ) }
                    </Badge>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ t.uses.title }>
                <div className="grid gap-6 md:grid-cols-2">

                    <Sample title={ t.uses.status }>
                        <div className="flex flex-wrap gap-2">
                            { Object.entries( STATES ).map( ( [ name , color ] ) => <Badge key={ name } color={ color }>{ t.uses[ name ] }</Badge> ) }
                        </div>
                    </Sample>

                    <Sample title={ t.uses.counts }>
                        <div className="flex flex-wrap gap-4">
                            <Button className="relative">
                                { t.uses.messages }
                                <Badge className="absolute -top-2 -right-2" color={ ERROR } size="sm">5</Badge>
                            </Button>
                            <Button className="relative">
                                { t.uses.inbox }
                                <Badge className="absolute -top-2 -right-2" color={ PRIMARY } size="sm">12</Badge>
                            </Button>
                        </div>
                    </Sample>

                    <Sample title={ t.uses.tags }>
                        <div className="flex flex-wrap gap-2">
                            { Object.entries( TAGS ).map( ( [ name , color ] ) => <Badge key={ name } color={ color } style={ SOFT }>{ name }</Badge> ) }
                        </div>
                    </Sample>

                    <Sample title={ t.uses.versions }>
                        <div className="flex flex-wrap gap-2">
                            <Badge color={ SUCCESS } style={ OUTLINE }>v2.0.0</Badge>
                            <Badge color={ WARNING } style={ OUTLINE }>beta</Badge>
                            <Badge color={ INFO }    style={ OUTLINE }>alpha</Badge>
                            <Badge color={ ERROR }   style={ OUTLINE }>{ t.uses.obsolete }</Badge>
                        </div>
                    </Sample>

                    <Sample title={ t.uses.priorities }>
                        <div className="flex flex-wrap gap-2">
                            { Object.entries( PRIORITIES ).map( ( [ name , color ] ) => <Badge key={ name } color={ color } size="sm">{ t.uses[ name ] }</Badge> ) }
                        </div>
                    </Sample>

                    <Sample title={ t.card.title }>
                        <Card
                            actions   = { <><Badge color={ ACCENT } size="sm" style={ OUTLINE }>React</Badge><Badge color={ SECONDARY } size="sm" style={ OUTLINE }>Next.js</Badge></> }
                            className = "bg-base-100 shadow-sm"
                            title     = { <>{ t.card.name } <Badge color={ SUCCESS } size="sm">{ t.mixed.active }</Badge></> }
                            titleAs   = "h4"
                            titleEnd  = { <Badge color={ PRIMARY } style={ SOFT }>{ t.card.premium }</Badge> }
                        >
                            <p>{ t.card.text }</p>
                        </Card>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

BadgeDemo.displayName = 'BadgeDemo' ;

export default BadgeDemo ;
