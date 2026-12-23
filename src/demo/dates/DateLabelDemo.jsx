'use client' ;

/**
 * A date written for a reader : in full, in a sentence the screen owns, or
 * against the clock.
 *
 * 🚨 **The demo reads no clock during a render.** Its records carry fixed
 * instants, because a `Date.now()` called while rendering is called twice —
 * once on the server, once again at hydration — and the two differ by the
 * time between them. That is the very mismatch `DateLabel` exists to close,
 * and a demo that fell into it would report the component as broken.
 *
 * The one example that must move takes its instant AFTER mount, from an
 * effect : it renders nothing on the server, so there is nothing to disagree
 * with.
 *
 * @module demo/dates/DateLabelDemo
 */

import { useEffect , useState } from 'react' ;

import { MdOutlineFlag , MdOutlineInventory2 } from 'react-icons/md' ;

import Divider   from '@/components/Divider' ;
import DateLabel from '@/components/labels/DateLabel' ;
import MetaDates from '@/components/labels/MetaDates' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

import Container from '@/display/Container' ;

import Heading from './Heading' ;

/** The demo ticks faster than a real screen would, so the move can be watched. */
const DEMO_TICK = 5000 ;

/**
 * Fixed instants — the same on the server and in the browser, whatever the
 * second the page is rendered on.
 */
const RECORD =
{
    created  : '2026-09-16T10:32:05.000Z' ,
    modified : '2026-09-22T08:15:00.000Z' ,
    openedAt : '2026-09-23T17:45:00.000Z' ,
} ;

/**
 * A day served alone — no hour, no zone — as some APIs send a date that only
 * ever was a day.
 * @type {string}
 */
const DAY_ALONE = '2017-05-31' ;

/**
 * A date taken after mount, so it starts at « a few seconds ago » and moves
 * while it is watched.
 *
 * `now` is `null` on the server AND through the hydration pass — the two
 * renders that must agree — so the label writes nothing but its icon until
 * the effect has run.
 */
const LiveExample = ( { label } ) =>
{
    const [ since , setSince ] = useState( null ) ;

    useEffect( () => { setSince( Date.now() ) ; } , [] ) ;

    return <DateLabel label={ label } relative tick={ DEMO_TICK } value={ since } /> ;
} ;

/** A paragraph under a divider. */
const Note = ( { children , values } ) =>
(
    <p className="text-sm text-base-content/70 max-w-2xl"><RichText values={ values }>{ children }</RichText></p>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.dates.dateLabel'] - Dot notation path to the demo locale.
 */
const DateLabelDemo = ( { path = 'demo.dates.dateLabel' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <Heading title={ t.title } />

            <Divider>{ t.full }</Divider>

            <div className="flex flex-col gap-2">
                <DateLabel value={ RECORD.created } />
                <DateLabel pattern="L" value={ RECORD.created } />
                <DateLabel pattern="LLL" value={ RECORD.created } />
                <DateLabel pattern="L" showIcon={ false } value={ RECORD.created } />
            </div>

            <Divider>{ t.sentence?.title }</Divider>

            <div className="flex flex-col gap-2">
                <DateLabel Icon={ MdOutlineFlag } label={ t.opened } value={ RECORD.openedAt } />
                <DateLabel Icon={ MdOutlineInventory2 } label={ t.sentence?.counted } pattern="L" value={ RECORD.modified } />
            </div>

            <Divider>{ t.day?.title }</Divider>

            <Note values={ [ DAY_ALONE ] }>{ t.day?.text }</Note>

            <div className="flex flex-col gap-2">
                <DateLabel label={ t.day?.created } pattern="L LTS" value={ DAY_ALONE } />
                <DateLabel datePattern="L" label={ t.day?.created } pattern="L LTS" value={ DAY_ALONE } />
                <MetaDates datePattern="L" value={ { created : DAY_ALONE , modified : RECORD.modified } } />
            </div>

            <Divider>{ t.relative?.title }</Divider>

            <Note>{ t.relative?.text }</Note>

            <div className="flex flex-col gap-2">
                <DateLabel relative value={ RECORD.modified } />
                <DateLabel relative value={ RECORD.created } />
            </div>

            <Divider>{ t.live?.title }</Divider>

            <Note values={ [ DEMO_TICK / 1000 ] }>{ t.live?.text }</Note>

            <LiveExample label={ t.opened } />

            <Divider>{ t.empty?.title }</Divider>

            <div className="flex flex-col gap-2">
                <Note>{ t.empty?.alone }</Note>
                <DateLabel value={ null } />
                <Note>{ t.empty?.standIn }</Note>
                <DateLabel empty={ t.empty?.never } value={ null } />
                <Note>{ t.empty?.unreadable }</Note>
                <DateLabel empty={ t.empty?.unknown } value="not-a-date" />
            </div>

            <Heading title={ t.meta?.title } />

            <Divider>{ t.meta?.pair }</Divider>

            <div className="flex flex-col gap-3">
                <MetaDates value={ RECORD } />
                <MetaDates relative value={ RECORD } />
            </div>

            <Divider>{ t.meta?.one }</Divider>

            <div className="flex flex-col gap-3">
                <MetaDates showModified={ false } value={ RECORD } />
                <MetaDates createdMember="openedAt" showModified={ false } value={ RECORD } />
                <MetaDates showCreated={ false } showIcon={ false } value={ RECORD } />
            </div>

            <Divider>{ t.meta?.narrow }</Divider>

            <Note>{ t.meta?.wraps }</Note>

            <div className="w-[260px] rounded-box border border-base-300 p-3">
                <MetaDates value={ RECORD } />
            </div>

            <Divider>{ t.meta?.none }</Divider>

            <Note>{ t.meta?.nothing }</Note>

            <MetaDates value={ {} } />

        </Container>
    ) ;
} ;

DateLabelDemo.displayName = 'DateLabelDemo' ;

export default DateLabelDemo ;
