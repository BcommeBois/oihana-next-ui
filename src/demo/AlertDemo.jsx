'use client' ;

/**
 * AlertDemo — `Alert` : its levels, colours, styles and options.
 *
 * @module demo/AlertDemo
 */

import { useState } from 'react' ;

import Alert  from '@/components/Alert' ;
import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import { ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING } from '@/themes/colors' ;

import { ALIGN_START , DASH , HORIZONTAL , OUTLINE , SOFT , VERTICAL } from '@/themes/components/alert' ;

/**
 * The levels, in the order they are shown.
 * @type {string[]}
 */
const LEVELS = [ ERROR , INFO , SUCCESS , WARNING ] ;

/**
 * The colours, in the order they are shown.
 * @type {string[]}
 */
const COLORS = [ INFO , SUCCESS , WARNING , ERROR , PRIMARY , SECONDARY , ACCENT , NEUTRAL ] ;

/**
 * Colour and style pairs.
 * @type {Array<string[]>}
 */
const STYLED =
[
    [ INFO    , SOFT ] , [ INFO      , OUTLINE ] , [ INFO   , DASH ] ,
    [ SUCCESS , SOFT ] , [ WARNING   , OUTLINE ] , [ ERROR  , DASH ] ,
    [ PRIMARY , SOFT ] , [ SECONDARY , OUTLINE ] , [ ACCENT , DASH ] ,
] ;

const VIOLET = '#7c3aed' ;
const GREEN  = 'oklch(70% 0.18 150)' ;

const noop = () => {} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.alert'] - Dot notation path to the demo locale.
 */
const AlertDemo = ( { path = 'demo.display.alert' } ) =>
{
    const t = useI18n( path ) ;

    const [ closed , setClosed ] = useState( [] ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ t.levels.text } title={ t.levels.title }>
                { LEVELS.filter( level => !closed.includes( level ) ).map( level => (
                    <Alert key={ level } level={ level } onClose={ () => setClosed( previous => [ ...previous , level ] ) }>
                        { t.levels[ level ] }
                    </Alert>
                ) ) }
                <Button className="w-fit" onClick={ () => setClosed( [] ) } size="xs" style="ghost">
                    { t.levels.reset }
                </Button>
            </ExampleCard>

            <ExampleCard text={ t.colors.text } title={ t.colors.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    { COLORS.map( color => <Alert key={ color } color={ color }>{ color }</Alert> ) }
                </div>
                <Alert color={ PRIMARY } level={ INFO }>
                    <span><RichText>{ t.colors.mixed }</RichText></span>
                </Alert>
            </ExampleCard>

            <ExampleCard title={ t.styles.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    { STYLED.map( ( [ color , style ] ) => (
                        <Alert key={ `${ color }-${ style }` } color={ color } style={ style }>{ color } · { style }</Alert>
                    ) ) }
                </div>
                <Alert level={ WARNING } onClose={ noop } style={ SOFT }>
                    { t.styles.close }
                </Alert>
            </ExampleCard>

            <ExampleCard title={ t.direction.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Alert
                        direction = { VERTICAL }
                        level     = { INFO }
                        option    = { <Button color={ INFO } size="sm">{ t.direction.see }</Button> }
                    >
                        { t.direction.vertical }
                    </Alert>
                    <Alert
                        direction = { HORIZONTAL }
                        level     = { SUCCESS }
                        option    = { <Button color={ SUCCESS } size="sm">{ t.direction.see }</Button> }
                    >
                        { t.direction.horizontal }
                    </Alert>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.align.title }>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Alert level={ WARNING } onClose={ noop }>
                        { t.align.center }
                    </Alert>
                    <Alert align={ ALIGN_START } level={ WARNING } onClose={ noop }>
                        <span><RichText>{ t.align.start }</RichText></span>
                    </Alert>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.free.text } title={ t.free.title }>
                <Alert containerStyle={ { '--alert-color' : VIOLET , color : 'white' } } level={ INFO }>
                    { t.free.solid }
                </Alert>
                <Alert containerStyle={ { '--alert-color' : VIOLET } } level={ INFO } style={ SOFT }>
                    <span><RichText>{ t.free.soft }</RichText></span>
                </Alert>
                <Alert containerStyle={ { '--alert-color' : GREEN } } level={ SUCCESS } style={ OUTLINE }>
                    <span><RichText>{ t.free.outline }</RichText></span>
                </Alert>
            </ExampleCard>

            <ExampleCard title={ t.options.title }>
                <Alert level={ INFO } showCloseButton={ false }>
                    <span><RichText>{ t.options.persistent }</RichText></span>
                </Alert>
                <Alert level={ SUCCESS } showIcon={ false }>
                    <span><RichText>{ t.options.plain }</RichText></span>
                </Alert>
                <Alert html level={ WARNING }>
                    { t.options.html }
                </Alert>
                <Alert
                    level  = { ERROR }
                    option = { <Button color={ ERROR } size="sm">{ t.options.retry }</Button> }
                >
                    <span><RichText>{ t.options.action }</RichText></span>
                </Alert>
            </ExampleCard>

            <ExampleCard title={ t.long.title }>
                <Alert level={ INFO }>
                    { t.long.text }
                </Alert>
                <Alert html level={ SUCCESS }>
                    { t.long.list }
                </Alert>
            </ExampleCard>

        </div>
    ) ;
} ;

AlertDemo.displayName = 'AlertDemo' ;

export default AlertDemo ;
