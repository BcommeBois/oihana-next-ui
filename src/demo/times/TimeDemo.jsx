'use client' ;

/**
 * TimeDemo — `TimeColumns`, a time chosen in columns, and `InputTimePicker`,
 * the field that opens them.
 *
 * @module demo/times/TimeDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import InputTimePicker from '@/components/inputs/InputTimePicker' ;
import TimeColumns     from '@/components/times/TimeColumns' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

const EMPTY = '—' ;

const MIN = '09:00' ;
const MAX = '17:30' ;

const FRAME = 'w-fit rounded-box border border-base-300 bg-base-100 p-3 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.time'] - Dot notation path to the demo locale.
 */
const TimeDemo = ( { path = 'demo.forms.time' } ) =>
{
    const { columns , field } = useI18n( path ) ;

    const [ day    , setDay    ] = useState( '09:30' ) ;
    const [ half   , setHalf   ] = useState( '02:15' ) ;
    const [ picked , setPicked ] = useState( '' ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ columns.text } title={ columns.title }>
                <div className="flex flex-wrap items-start gap-8">

                    <Sample title={ columns.day }>
                        <div className={ FRAME }>
                            <TimeColumns minuteStep={ 5 } onChange={ setDay } value={ day } />
                        </div>
                        <span className="font-mono text-sm">{ day || EMPTY }</span>
                    </Sample>

                    <Sample title={ columns.half }>
                        <div className={ FRAME }>
                            <TimeColumns ampm defaultMeridiem="PM" onChange={ setHalf } useSeconds value={ half } />
                        </div>
                        <span className="font-mono text-sm">{ half || EMPTY }</span>
                    </Sample>

                    <Sample title={ format( columns.bounds , MIN , MAX ) }>
                        <div className={ FRAME }>
                            <TimeColumns defaultValue="10:00" max={ MAX } min={ MIN } minuteStep={ 15 } />
                        </div>
                        <span className="text-xs text-base-content/70">{ columns.boundsText }</span>
                    </Sample>

                </div>
            </ExampleCard>

            <ExampleCard text={ field.text } title={ field.title }>
                <div className="grid gap-6 md:grid-cols-2">
                    <InputTimePicker helper={ field.autoHelp } label={ field.auto } minuteStep={ 5 } onChange={ setPicked } value={ picked } />
                    <InputTimePicker ampm defaultMeridiem="PM" label={ field.half } />
                    <InputTimePicker display="dropdown" label={ field.dropdown } />
                    <InputTimePicker display="modal" label={ field.modal } />
                    <InputTimePicker label={ field.seconds } useSeconds />
                    <InputTimePicker footer="always" helper={ field.footerHelp } label={ field.footer } minuteStep={ 15 } />
                </div>
                <p className="text-sm text-base-content/70">
                    { field.chosen } <span className="font-mono">{ picked || EMPTY }</span>
                </p>
            </ExampleCard>

        </div>
    ) ;
} ;

TimeDemo.displayName = 'TimeDemo' ;

export default TimeDemo ;
