'use client' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;
import Divider   from '@/components/Divider' ;
import Page      from '@/display/Page' ;

import DateDemo           from '@/demo/dates/DateDemo' ;
import DateFormatDemo     from '@/demo/dates/DateFormatDemo' ;
import DateLabelDemo      from '@/demo/dates/DateLabelDemo' ;
import DateTimeRangeDemo  from '@/demo/dates/DateTimeRangeDemo' ;
import MonthYearDemo      from '@/demo/dates/MonthYearDemo' ;
import PickersInModalDemo from '@/demo/dates/PickersInModalDemo' ;
import PickersInPopoverDemo from '@/demo/dates/PickersInPopoverDemo' ;

/**
 * Date components showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.dates'] - Dot notation path to the page locale.
 */
const Dates = ( { path = 'app.lab.dates' } ) =>
{
    const { description , title } = useI18n( path ) ;

    return (
        <Page className="gap-8" maxWidth="max-w-7xl">

            <I18nMetas path={ path } />

            <Container className="flex flex-col gap-4 text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>
                <p className="text-base-content/70 text-lg max-w-2xl mx-auto">
                    { description }
                </p>
            </Container>

            <Divider />

            <DateDemo />

            <Divider />

            <DateTimeRangeDemo />

            <Divider />

            <DateLabelDemo />

            <Divider />

            {/* Beside the three field pickers it guards — above the window, and clickable */}
            <PickersInModalDemo />

            <Divider />

            {/* Pickers nested in a Popover — the calendar's clicks count as inside */}
            <PickersInPopoverDemo />

            <Divider />

            <MonthYearDemo />

            <Divider />

            <DateFormatDemo />

        </Page>
    ) ;
} ;

export default Dates ;
