'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdBeachAccess , MdCheck , MdClose , MdSend } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import Alert                from '@/components/Alert' ;
import Badge                from '@/components/Badge' ;
import Button               from '@/components/Button' ;
import EmptyState           from '@/components/EmptyState' ;
import FormModal            from '@/components/modals/FormModal' ;
import InputDateRangePicker from '@/components/inputs/InputDateRangePicker' ;
import Scheduler            from '@/components/scheduler/Scheduler' ;
import SegmentedControl     from '@/components/SegmentedControl' ;
import Select               from '@/components/selects/Select' ;
import Stats                from '@/components/stats/Stats' ;
import TextArea             from '@/components/inputs/TextArea' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;
import useUndo         from '@/hooks/useUndo' ;

import useI18n from '@/contexts/locale/useI18n' ;

import { DAY , Panel , UsedComponents , useToday } from '@/demo/scenarios/shared' ;

import { toDate , toDay } from '@/demo/scenarios/workedDays' ;

import { ACCEPTED , countDays , firstRequests , ME , overlaps , REFUSED , TEAM , TYPES , WAITING } from './leave' ;

const EMPLOYEE = 'employee' ;
const MANAGER  = 'manager' ;

const STATUS_COLORS = { [ ACCEPTED ] : 'success' , [ REFUSED ] : 'error' , [ WAITING ] : 'warning' } ;

/** With this many people away already, a leave is worth a second look. */
const CROWD = 2 ;

const DATES = { day : 'numeric' , month : 'short' , timeZone : 'UTC' , weekday : 'short' } ;

/**
 * The components the screen is built of, and the page that shows each one.
 */
const USED =
[
    { href : '/components/dates'          , name : 'InputDateRangePicker' } ,
    { href : '/modules/schedulerTimeline' , name : 'SchedulerTimeline' } ,
    { href : '/modules/schedulerMonth'    , name : 'SchedulerMonth' } ,
    { href : '/components/stat'           , name : 'Stats' } ,
    { href : '/components/toasts'         , name : 'useUndo' } ,
    { href : '/components/modals'         , name : 'FormModal' } ,
    { href : '/components/buttons'        , name : 'SegmentedControl' } ,
] ;

const nameOf = id => TEAM.find( person => person.id === id )?.name ;

/** The people of a list of leaves, each once. */
const peopleOf = leaves => [ ...new Set( leaves.map( ( { personId } ) => nameOf( personId ) ) ) ] ;

/** Asking for a leave : its kind, its dates, and what they cost. */
const LeaveForm = ( { left , mine , numbers , onSend , others , t , today } ) =>
{
    const [ type      , setType      ] = useState( 'paid' ) ;
    const [ range     , setRange     ] = useState( null ) ;
    const [ lateStart , setLateStart ] = useState( false ) ;
    const [ earlyEnd  , setEarlyEnd  ] = useState( false ) ;
    const [ note      , setNote      ] = useState( '' ) ;

    const leave = range ? { earlyEnd , from : toDay( range.start ) , lateStart , to : toDay( range.end ) , type } : null ;
    const days  = leave ? countDays( leave ) : 0 ;

    const away  = leave ? peopleOf( others.filter( other => overlaps( leave , other ) ) ) : [] ;
    const taken = leave !== null && mine.some( other => overlaps( leave , other ) ) ;
    const short = left[ type ] !== undefined && days > left[ type ] ;

    return (
        <Panel title={ t.form?.title }>
            <Select label={ t.form?.type } onChange={ event => setType( event.target.value ) } value={ type }>
                { Object.keys( TYPES ).map( key => <option key={ key } value={ key }>{ t.types?.[ key ] }</option> ) }
            </Select>

            <InputDateRangePicker label={ t.form?.dates } min={ toDate( today ) } onDateRange={ setRange } strict />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Select label={ t.form?.first } onChange={ event => setLateStart( event.target.value === 'noon' ) } value={ lateStart ? 'noon' : 'full' }>
                    <option value="full">{ t.form?.fromMorning }</option>
                    <option value="noon">{ t.form?.fromNoon }</option>
                </Select>
                <Select label={ t.form?.last } onChange={ event => setEarlyEnd( event.target.value === 'noon' ) } value={ earlyEnd ? 'noon' : 'full' }>
                    <option value="full">{ t.form?.toEvening }</option>
                    <option value="noon">{ t.form?.toNoon }</option>
                </Select>
            </div>

            <TextArea label={ t.form?.note } onChange={ setNote } rows={ 2 } value={ note } />

            <div aria-live="polite" className="flex flex-col gap-2">
                { leave && <p className="text-sm">{ t.form?.cost } <strong className="tabular-nums">{ numbers( days ) }</strong></p> }
                { leave && days === 0 && <Alert level="info" showCloseButton={ false }>{ t.form?.nothing }</Alert> }
                { taken && <Alert level="error" showCloseButton={ false }>{ t.form?.taken }</Alert> }
                { short && <Alert level="error" showCloseButton={ false }>{ format( t.form?.short ?? '{0}' , numbers( left[ type ] ) ) }</Alert> }
                { away.length > 0 && <Alert level="warning" showCloseButton={ false }>{ format( t.form?.away ?? '{0}' , away.join( ', ' ) ) }</Alert> }
            </div>

            <div>
                <Button color="primary" disabled={ days === 0 || short || taken } icon={ MdSend } onClick={ () => onSend( { ...leave , text : note.trim() } ) }>{ t.form?.send }</Button>
            </div>
        </Panel>
    ) ;
} ;

/** Refusing a leave : the reason is part of the answer. */
const RefusalModal = ( { onClose , onRefuse , t , title } ) =>
{
    const [ reason , setReason ] = useState( '' ) ;

    return (
        <FormModal
            dirty        = { reason !== '' }
            onClose      = { onClose }
            onSave       = { () => { onRefuse( reason.trim() ) ; return true ; } }
            saveDisabled = { reason.trim() === '' }
            saveLabel    = { t.refuse }
            title        = { title }
        >
            <TextArea helper={ t.reasonHelp } label={ t.reason } onChange={ setReason } rows={ 3 } value={ reason } />
        </FormModal>
    ) ;
} ;

/**
 * The leave of a team, from both sides : an employee asks, a manager answers, and
 * everybody reads the same planning.
 *
 * A leave is counted in worked days : Monday to Friday, without the public holidays
 * of France, and by halves at both ends.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.scenarios.hr.leave'] - Dot notation path to the demo locale.
 */
const LeaveDemo = ( { path = 'demo.scenarios.hr.leave' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { formatNumber , locale } = useNumberFormat() ;

    const today = useToday() ;

    const undoable = useUndo() ;

    const sent = useRef( 0 ) ;

    const [ requests , setRequests ] = useState( null ) ;
    const [ side     , setSide     ] = useState( EMPLOYEE ) ;
    const [ refusing , setRefusing ] = useState( null ) ;

    useEffect( () =>
    {
        if ( today !== null )
        {
            setRequests( firstRequests( today ) ) ;
        }
    } , [ today ] ) ;

    if ( !requests )
    {
        return (
            <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-6xl">
                <p className="text-sm text-base-content/70">{ t.intro }</p>
            </Container>
        ) ;
    }

    const plural  = new Intl.PluralRules( locale ) ;
    const numbers = days => format( ( plural.select( days ) === 'one' ? t.day : t.days ) ?? '{0}' , formatNumber( days ) ) ;

    const span = ( { from , to } ) => new Intl.DateTimeFormat( locale , DATES ).formatRange( from * DAY , to * DAY ) ;

    const patch = ( id , change ) => setRequests( before => before.map( request => ( request.id === id ? { ...request , ...change } : request ) ) ) ;

    const live = requests.filter( ( { status } ) => status !== REFUSED ) ;
    const mine = requests.filter( ( { personId } ) => personId === ME ).sort( ( a , b ) => a.from - b.from ) ;

    const sum = ( type , status ) => mine.filter( request => request.type === type && request.status === status ).reduce( ( total , request ) => total + countDays( request ) , 0 ) ;

    const counted = Object.entries( TYPES ).filter( ( [ , { left } ] ) => left !== undefined ).map( ( [ key , { color , left } ] ) =>
    {
        const waiting = sum( key , WAITING ) ;

        return { color , key , left : left - sum( key , ACCEPTED ) - waiting , waiting } ;
    } ) ;

    const waiting = requests.filter( ( { status } ) => status === WAITING ).sort( ( a , b ) => a.from - b.from ) ;

    const send = leave =>
    {
        const id = `leave-new-${ ++sent.current }` ;

        setRequests( [ ...requests , { ...leave , id , personId : ME , status : WAITING } ] ) ;
        undoable( format( t.sent ?? '{0}' , span( leave ) ) , () => setRequests( before => before.filter( request => request.id !== id ) ) , { level : 'success' } ) ;
    } ;

    const answer = ( request , change ) =>
    {
        patch( request.id , change ) ;
        undoable
        (
            format( ( change.status === ACCEPTED ? t.accepted : t.refused ) ?? '{0}' , nameOf( request.personId ) ) ,
            () => patch( request.id , { reason : undefined , reasonText : undefined , status : WAITING } ) ,
        ) ;
    } ;

    // The month has no row for each person : the first name goes with the kind.
    const titleOf = ( { personId , status , type } ) =>
    {
        const kind = status === WAITING ? format( t.pending ?? '{0}' , t.types?.[ type ] ) : t.types?.[ type ] ;

        return `${ nameOf( personId ).split( ' ' )[ 0 ] } · ${ kind }` ;
    } ;

    const events = live.map( request => (
    {
        color    : request.status === WAITING ? 'neutral' : TYPES[ request.type ].color ,
        end      : request.earlyEnd ? toDate( request.to , 12 ) : new Date( request.to * DAY ).toISOString().slice( 0 , 10 ) ,
        id       : request.id ,
        personId : request.personId ,
        start    : request.lateStart ? toDate( request.from , 12 ) : new Date( request.from * DAY ).toISOString().slice( 0 , 10 ) ,
        title    : titleOf( request ) ,
    } ) ) ;

    const asked = requests.find( ( { id } ) => id === refusing ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-6xl">

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium">{ t.side }</span>
                <SegmentedControl
                    ariaLabel = { t.side }
                    items     = { [ { key : EMPLOYEE , label : t.employee } , { key : MANAGER , label : format( t.manager ?? '{0}' , waiting.length ) } ] }
                    onChange  = { setSide }
                    value     = { side }
                />
            </div>

            { side === EMPLOYEE && (
                <>
                    <Stats
                        className = "bg-base-100 shadow-sm"
                        columns   = { { sm : 2 , xs : 1 } }
                        items     = { counted.map( ( { color , key , left , waiting : asks } ) => (
                        {
                            color ,
                            description : asks > 0 ? format( t.asks ?? '{0}' , numbers( asks ) ) : t.none ,
                            id          : key ,
                            title       : format( t.left ?? '{0}' , t.types?.[ key ] ) ,
                            value       : numbers( left ) ,
                        } ) ) }
                    />

                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

                        <LeaveForm
                            key     = { requests.length }
                            left    = { Object.fromEntries( counted.map( ( { key , left } ) => [ key , left ] ) ) }
                            mine    = { mine.filter( ( { status } ) => status !== REFUSED ) }
                            numbers = { numbers }
                            onSend  = { send }
                            others  = { live.filter( ( { personId } ) => personId !== ME ) }
                            t       = { t }
                            today   = { today }
                        />

                        <Panel title={ t.mine }>
                            <ul className="flex flex-col divide-y divide-base-content/10">
                                { mine.map( request => (
                                    <li className="flex flex-col gap-1 py-3 first:pt-0" key={ request.id }>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-sm font-medium">{ span( request ) }</span>
                                            <Badge className="ml-auto" color={ STATUS_COLORS[ request.status ] } size="sm" style="soft">{ t.statuses?.[ request.status ] }</Badge>
                                        </div>
                                        <span className="text-xs text-base-content/70">{ t.types?.[ request.type ] } · { numbers( countDays( request ) ) }</span>
                                        { request.status === REFUSED && <span className="text-xs">{ request.reasonText ?? t.reasons?.[ request.reason ] }</span> }
                                    </li>
                                ) ) }
                            </ul>
                        </Panel>
                    </div>
                </>
            ) }

            { side === MANAGER && (
                <Panel title={ t.waiting }>
                    { waiting.length === 0 && <EmptyState icon={ <MdBeachAccess /> } size="sm" title={ t.nothing } /> }
                    <ul className="flex flex-col divide-y divide-base-content/10">
                        { waiting.map( request =>
                        {
                            const away = peopleOf( live.filter( other => other.status === ACCEPTED && other.personId !== request.personId && overlaps( request , other ) ) ) ;
                            const note = request.text || t.notes?.[ request.note ] ;

                            return (
                                <li className="flex flex-col gap-3 py-4 first:pt-0 md:flex-row md:items-center" key={ request.id }>
                                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-medium">{ nameOf( request.personId ) }</span>
                                            <Badge color={ TYPES[ request.type ].color } size="sm" style="soft">{ t.types?.[ request.type ] }</Badge>
                                        </div>
                                        <span className="text-sm">{ span( request ) } · { numbers( countDays( request ) ) }</span>
                                        { note && <span className="text-sm text-base-content/70">{ format( t.quote ?? '{0}' , note ) }</span> }
                                        <span className={ away.length >= CROWD ? 'text-xs font-medium text-error' : 'text-xs text-base-content/70' }>
                                            { away.length > 0 ? format( t.away ?? '{0}' , away.join( ', ' ) ) : t.nobody }
                                        </span>
                                    </div>
                                    <div className="flex shrink-0 gap-2">
                                        <Button color="success" icon={ MdCheck } onClick={ () => answer( request , { status : ACCEPTED } ) } size="sm">{ t.accept }</Button>
                                        <Button icon={ MdClose } onClick={ () => setRefusing( request.id ) } size="sm" style="outline">{ t.refuse }</Button>
                                    </div>
                                </li>
                            ) ;
                        } ) }
                    </ul>
                </Panel>
            ) }

            <Panel title={ t.planning }>
                <div className="flex flex-wrap items-center gap-2">
                    { Object.entries( TYPES ).map( ( [ key , { color } ] ) => <Badge color={ color } key={ key } size="sm" style="soft">{ t.types?.[ key ] }</Badge> ) }
                    <Badge color="neutral" size="sm" style="soft">{ t.statuses?.[ WAITING ] }</Badge>
                </div>
                <Scheduler
                    creatable     = { false }
                    defaultView   = { { md : 'timeline' , xs : 'month' } }
                    events        = { events }
                    getResourceId = { event => event.personId }
                    pixelsPerDay  = { 64 }
                    resources     = { TEAM }
                    timelineDays  = { 14 }
                    views         = { [ 'timeline' , 'month' ] }
                />
                <p className="text-xs text-base-content/70">{ t.rule }</p>
            </Panel>

            <UsedComponents items={ USED } note={ t.used?.note } title={ t.used?.title } />

            { asked && (
                <RefusalModal
                    onClose  = { () => setRefusing( null ) }
                    onRefuse = { reasonText => answer( asked , { reasonText , status : REFUSED } ) }
                    t        = { t }
                    title    = { format( t.refusal ?? '{0}' , nameOf( asked.personId ) ) }
                />
            ) }

        </Container>
    ) ;
} ;

export default LeaveDemo ;
