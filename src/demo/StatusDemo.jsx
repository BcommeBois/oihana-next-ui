'use client' ;

/**
 * StatusDemo — `Status`, a small coloured dot with or without a text.
 *
 * @module demo/StatusDemo
 */

import Status from '@/components/Status' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import { ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING } from '@/themes/colors' ;

import { sizes } from '@/themes/components/status' ;

const COLORS = [ PRIMARY , SECONDARY , ACCENT , NEUTRAL , INFO , SUCCESS , WARNING , ERROR ] ;

/**
 * Colours out of the palette, by the key of their name.
 * @type {Object<string, string>}
 */
const FREE_COLORS = { violet : '#7C3AED' , amber : '#F59E0B' , sky : '#0EA5E9' , named : 'rebeccapurple' } ;

const SIZES = sizes.toReversed() ;

const PEOPLE = { online : SUCCESS , away : WARNING , busy : ERROR , offline : NEUTRAL } ;

/**
 * The lines of a list : the key of the name, that of the state, and its colour.
 * @type {Array<string[]>}
 */
const JOBS =
[
    [ 'build'   , 'passed'   , SUCCESS ] ,
    [ 'tests'   , 'passed'   , SUCCESS ] ,
    [ 'lint'    , 'warnings' , WARNING ] ,
    [ 'deploy'  , 'failed'   , ERROR   ] ,
    [ 'release' , 'pending'  , NEUTRAL ] ,
] ;

const ROW = 'flex flex-wrap items-center gap-x-6 gap-y-3' ;

const SNIPPET = `
<Status
    color={ term.color }
    label={ term.label }
    labelSize="sm"
/>
` ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.status'] - Dot notation path to the demo locale.
 */
const StatusDemo = ( { path = 'demo.display.status' } ) =>
{
    const t = useI18n( path ) ;

    const { free , labelSize , position , uses } = t ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.colors }>
                <div className={ ROW }>
                    { COLORS.map( color => <Status color={ color } key={ color } label={ color } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                <div className={ ROW }>
                    { SIZES.map( size => <Status color={ PRIMARY } key={ size } label={ size } size={ size } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ free.text } title={ free.title }>
                <div className={ ROW }>
                    { Object.entries( FREE_COLORS ).map( ( [ name , color ] ) => (
                        <Status color={ color } key={ name } label={ free[ name ] } labelSize="sm" size="md" />
                    ) ) }
                </div>
                <Code>{ SNIPPET }</Code>
            </ExampleCard>

            <ExampleCard text={ labelSize.text } title={ labelSize.title }>
                <div className={ ROW }>
                    { SIZES.map( size => <Status color={ FREE_COLORS.violet } key={ size } label={ size } labelSize={ size } size={ size } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.plain }>
                <div className={ ROW }>
                    { COLORS.map( color => <Status color={ color } key={ color } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ position.title }>
                <div className={ ROW }>
                    <Status color={ SUCCESS } label={ position.right } labelPosition="right" />
                    <Status color={ SUCCESS } label={ position.left }  labelPosition="left" />
                </div>
            </ExampleCard>

            <ExampleCard title={ t.motion }>
                <div className={ ROW }>
                    <Status color={ SUCCESS } label="ping"   ping />
                    <Status bounce color={ WARNING } label="bounce" />
                    <Status animate="pulse" color={ INFO }  label="pulse" />
                    <Status animate="spin"  color={ ERROR } label="spin" />
                </div>
            </ExampleCard>

            <ExampleCard title={ t.as }>
                <div className={ ROW }>
                    <Status as="span" color={ PRIMARY } label={ `as="span"` } />
                    <Status as="button" className="cursor-pointer" color={ ACCENT } label={ `as="button"` } type="button" />
                </div>
                <ul>
                    <Status as="li" color={ SUCCESS } label={ `as="li"` } />
                </ul>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid gap-6 md:grid-cols-3">

                    <Sample title={ uses.servers }>
                        <div className="flex flex-col gap-2">
                            <Status color={ SUCCESS } label={ uses.api } ping />
                            <Status bounce color={ WARNING } label={ uses.database } />
                            <Status color={ ERROR }   label={ uses.cache } ping />
                            <Status color={ NEUTRAL } label={ uses.backup } />
                        </div>
                    </Sample>

                    <Sample title={ uses.people }>
                        <div className={ ROW }>
                            { Object.entries( PEOPLE ).map( ( [ name , color ] ) => <Status color={ color } key={ name } label={ uses[ name ] } size="sm" /> ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.list }>
                        <div className="flex flex-col gap-2">
                            { JOBS.map( ( [ name , state , color ] ) => (
                                <div className="flex items-center justify-between rounded-box bg-base-100 px-3 py-2" key={ name }>
                                    <span className="text-sm font-medium">{ uses[ name ] }</span>
                                    <Status color={ color } label={ uses[ state ] } size="sm" />
                                </div>
                            ) ) }
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

StatusDemo.displayName = 'StatusDemo' ;

export default StatusDemo ;
