'use client' ;

/**
 * SegmentedControlDemo — two or three joined buttons that choose how the same
 * content is read.
 *
 * @module demo/buttons/SegmentedControlDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdCalendarViewDay , MdCalendarViewMonth , MdCalendarViewWeek } from 'react-icons/md' ;

import SegmentedControl from '@/components/SegmentedControl' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const READINGS = [ 'cumulative' , 'monthly' ] ;
const SCOPES   = [ 'all' , 'mine' , 'archived' ] ;
const SIZES    = [ 'xs' , 'sm' , 'md' , 'lg' ] ;

/** The scope shown, but not offered. */
const ARCHIVED = 'archived' ;

/** The colours of the choice ; `null` keeps the plain look of daisyUI. */
const ACTIVE_COLORS = [ 'secondary' , 'accent' , null ] ;

/**
 * The icon of each scale.
 * @type {Object<string, React.ElementType>}
 */
const SCALES = { day : MdCalendarViewDay , week : MdCalendarViewWeek , month : MdCalendarViewMonth } ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.buttons.segmented'] - Dot notation path to the demo locale.
 */
const SegmentedControlDemo = ( { path = 'demo.buttons.segmented' } ) =>
{
    const t = useI18n( path ) ;

    const { disabled , empty , icons , scales : names , two } = t ;

    const [ icon    , setIcon    ] = useState( 'week' ) ;
    const [ reading , setReading ] = useState( 'cumulative' ) ;
    const [ scale   , setScale   ] = useState( 'week' ) ;
    const [ scope   , setScope   ] = useState( 'all' ) ;

    const scales = Object.keys( SCALES ).map( key => ( { key , label : names[ key ] } ) ) ;

    const iconScales = Object.entries( SCALES ).map( ( [ key , Icon ] ) => ( { key , label : <Icon className="size-4" /> , title : names[ key ] } ) ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:col-span-2" text={ t.text } title={ t.title } />

            <ExampleCard title={ two.title }>
                <div className="flex flex-wrap items-center gap-4">
                    <SegmentedControl
                        ariaLabel = { two.label }
                        items     = { READINGS.map( key => ( { key , label : two[ key ] } ) ) }
                        onChange  = { setReading }
                        value     = { reading }
                    />
                    <span className="text-sm text-base-content/70">{ format( t.chosen , two[ reading ] ) }</span>
                </div>
            </ExampleCard>

            <ExampleCard title={ disabled.title }>
                <div className="flex flex-wrap items-center gap-4">
                    <SegmentedControl items={ SCOPES.map( key => ( { disabled : key === ARCHIVED , key , label : disabled[ key ] } ) ) } onChange={ setScope } value={ scope } />
                    <span className="text-sm text-base-content/70">{ format( t.chosen , disabled[ scope ] ) }</span>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( size => <SegmentedControl items={ scales } key={ size } onChange={ setScale } size={ size } value={ scale } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { ACTIVE_COLORS.map( color => <SegmentedControl activeColor={ color } items={ scales } key={ color ?? 'plain' } onChange={ setScale } value={ scale } /> ) }
            </ExampleCard>

            <ExampleCard text={ icons.text } title={ icons.title }>
                <SegmentedControl items={ iconScales } onChange={ setIcon } value={ icon } />
            </ExampleCard>

            <ExampleCard text={ empty.text } title={ empty.title }>
                <SegmentedControl items={ [] } />
            </ExampleCard>

        </div>
    ) ;
} ;

SegmentedControlDemo.displayName = 'SegmentedControlDemo' ;

export default SegmentedControlDemo ;
