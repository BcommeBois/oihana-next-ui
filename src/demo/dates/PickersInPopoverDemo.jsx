'use client' ;

import { useState } from 'react' ;

import { MdDateRange as PeriodIcon } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import PopoverButton from '@/components/PopoverButton' ;

import InputDatePicker from '@/components/inputs/InputDatePicker' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import Heading from './Heading' ;

const NONE = '—' ;

/**
 * Two date pickers inside a Popover.
 *
 * A picker's calendar is itself a Popover, portalled to `document.body` : in
 * the DOM it sits beside the outer panel, not inside it. The outer Popover
 * still treats a click in it as a click from inside — the event comes up the
 * React tree through the portal — so picking a day keeps the panel open.
 *
 * Checklist :
 * 1. Open « Period », open a calendar, pick a day → the panel stays open,
 *    the field is filled.
 * 2. Click anywhere else in the page → the panel closes.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.dates.pickersInPopover'] - Dot notation path to the demo locale.
 */
const PickersInPopoverDemo = ( { path = 'demo.dates.pickersInPopover' } ) =>
{
    const t = useI18n( path ) ;

    const [ from , setFrom ] = useState( '' ) ;
    const [ to   , setTo   ] = useState( '' ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <Heading text={ t.text } title={ t.title } />

            <div className="flex flex-wrap items-center gap-4">
                <PopoverButton
                    ariaLabel = { t.period }
                    display   = "dropdown"
                    icon      = { PeriodIcon }
                    panel     = { () => (
                        <div className="flex w-72 flex-col gap-3">
                            <InputDatePicker label={ t.from } value={ from } onChange={ setFrom } />
                            <InputDatePicker label={ t.to } value={ to } onChange={ setTo } />
                        </div>
                    ) }
                >
                    { t.period }
                </PopoverButton>

                <p className="text-sm opacity-70">
                    <RichText values={ [ from || NONE , to || NONE ] }>{ t.result }</RichText>
                </p>
            </div>

        </Container>
    ) ;
} ;

export default PickersInPopoverDemo ;
