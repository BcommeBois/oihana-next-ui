'use client' ;

import { useState } from 'react' ;

import Container from '@/display/Container' ;

import Button   from '@/components/Button' ;
import Modal    from '@/components/modals/Modal' ;
import useModal from '@/components/modals/hooks/useModal' ;

import InputDatePicker     from '@/components/inputs/InputDatePicker' ;
import InputTimePicker     from '@/components/inputs/InputTimePicker' ;
import InputDateTimePicker from '@/components/inputs/InputDateTimePicker' ;

import InputDateTimeRangePicker from '@/components/inputs/InputDateTimeRangePicker' ;

import useI18n from '@/contexts/locale/useI18n' ;

import formatDateTimeForMode from '@/helpers/date/formatDateTimeForMode' ;

import Heading from './Heading' ;

const NONE = '—' ;

/**
 * The pickers inside a Modal.
 *
 * Checklist :
 * 1. Open each picker → the panel is visible ABOVE the modal and clickable.
 * 2. Pick a day / a time → the field updates, the modal stays open.
 * 3. Escape with a picker open → closes the picker only.
 * 4. Escape with every picker closed → closes the modal.
 * 5. Outside-click on the modal → closes the open picker, not the modal.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.dates.pickersInModal'] - Dot notation path to the demo locale.
 */
const PickersInModalDemo = ( { path = 'demo.dates.pickersInModal' } ) =>
{
    const t = useI18n( path ) ;

    const [ date     , setDate     ] = useState( '' ) ;
    const [ time     , setTime     ] = useState( '' ) ;
    const [ dateTime , setDateTime ] = useState( '' ) ;
    const [ slot     , setSlot     ] = useState( { end : null , start : null } ) ;

    const { modalRef , open } = useModal() ;

    return (
        <Container className="flex flex-col gap-8 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <Heading text={ t.text } title={ t.title } />

            <div className="flex flex-col gap-4">
                <div>
                    <Button color="primary" onClick={ open }>{ t.open }</Button>
                </div>

                <p className="text-sm opacity-70">
                    { t.date?.label } : <span className="font-mono">{ date || NONE }</span>
                    {' · '}
                    { t.time?.label } : <span className="font-mono">{ time || NONE }</span>
                    {' · '}
                    { t.dateTime?.label } : <span className="font-mono">{ dateTime || NONE }</span>
                    {' · '}
                    { t.slot?.label } : <span className="font-mono">{ formatDateTimeForMode( slot.start ) || NONE } → { formatDateTimeForMode( slot.end ) || NONE }</span>
                </p>
            </div>

            <Modal ref={ modalRef } { ...t.modal } maxWidth="max-w-md">
                <div className="flex flex-col gap-6 p-2">
                    <InputDatePicker { ...t.date } onChange={ setDate } value={ date } />
                    <InputTimePicker { ...t.time } onChange={ setTime } value={ time } />
                    <InputDateTimePicker { ...t.dateTime } footer onChange={ setDateTime } value={ dateTime } />
                    <InputDateTimeRangePicker { ...t.slot } minuteStep={ 5 } onChange={ setSlot } value={ slot } />
                </div>
            </Modal>

        </Container>
    ) ;
} ;

export default PickersInModalDemo ;
