'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdLocalShipping , MdOutlineReportProblem , MdReceiptLong } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import Alert            from '@/components/Alert' ;
import Badge            from '@/components/Badge' ;
import Button           from '@/components/Button' ;
import CopyBadge        from '@/components/CopyBadge' ;
import FormModal        from '@/components/modals/FormModal' ;
import InputDatePicker  from '@/components/inputs/InputDatePicker' ;
import LinkButton       from '@/components/links/LinkButton' ;
import MapMarker        from '@/components/maps/MapMarker' ;
import MapRoute         from '@/components/maps/MapRoute' ;
import MapView          from '@/components/maps/Map' ;
import PhotoCapture     from '@/components/media/PhotoCapture' ;
import PickerOption     from '@/components/pickers/PickerOption' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import Steps            from '@/components/steps/Steps' ;
import FieldTable       from '@/components/tables/FieldTable' ;
import TextArea         from '@/components/inputs/TextArea' ;
import Timeline         from '@/components/timeline/Timeline' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;
import useUndo         from '@/hooks/useUndo' ;

import useI18n from '@/contexts/locale/useI18n' ;

import config from '@/@configs' ;

import { Panel , UsedComponents , useToday } from '@/demo/scenarios/shared' ;

import { isWorked , toDate , toDay , workedDay } from '@/demo/scenarios/workedDays' ;

const NUMBER = 'CMD-2026-0042' ;

const STEPS = [ 'ordered' , 'prepared' , 'shipped' , 'delivered' ] ;

/** What happens to a parcel : how many worked days after the order, and when. */
const EVENTS =
[
    { day : 1 , key : 'prepared'  , time : [ 15 , 40 ] } ,
    { day : 1 , key : 'shipped'   , time : [ 18 , 5  ] } ,
    { day : 2 , key : 'hub'       , time : [ 7  , 20 ] } ,
    { day : 3 , key : 'out'       , time : [ 8  , 10 ] } ,
    { day : 3 , key : 'delivered' , time : [ 11 , 36 ] } ,
] ;

const DELIVERED = EVENTS.length - 1 ;

const PARCELS =
[
    { id : 'EX-731-204' , items : [ [ 'armchair' , 1 ] ] } ,
    { id : 'EX-731-205' , items : [ [ 'lamp' , 2 ] , [ 'throw' , 1 ] ] } ,
] ;

/**
 * The same order at four moments : how many worked days ago it was made, how far
 * each parcel is in `EVENTS`, and the day it is expected.
 */
const MOMENTS =
{
    preparing : { ago : 1 , due : [ 3 , 3 ] , reached : [ 0 , 0 ] } ,
    moving    : { ago : 3 , due : [ 3 , 4 ] , reached : [ 3 , 2 ] } ,
    late      : { ago : 3 , due : [ 5 , 3 ] , late : 0 , reached : [ 2 , DELIVERED ] } ,
    delivered : { ago : 4 , due : [ 3 , 3 ] , reached : [ DELIVERED , DELIVERED ] } ,
} ;

const STOPS =
[
    { id : 'warehouse' , latitude : 47.9029 , longitude : 1.9093 , position : 1 } ,
    { id : 'hub'       , latitude : 48.7551 , longitude : 2.3520 , position : 2 } ,
    { id : 'home'      , latitude : 48.8610 , longitude : 2.3790 , position : 3 } ,
] ;

/** On the road, a parcel is drawn half way between two stops. */
const ROADS = { out : [ 1 , 2 ] , shipped : [ 0 , 1 ] } ;

const REASONS = [ 'damaged' , 'missing' , 'wrong' , 'late' ] ;

/**
 * The components the screen is built of, and the page that shows each one.
 */
const USED =
[
    { href : '/components/steps'                   , name : 'Steps' } ,
    { href : '/components/timeline'                , name : 'Timeline' } ,
    { href : '/modules/mapsRoutes'                 , name : 'MapRoute' } ,
    { href : '/components/dates'                   , name : 'InputDatePicker' } ,
    { href : '/components/toasts'                  , name : 'useUndo' } ,
    { href : '/components/modals'                  , name : 'FormModal' } ,
    { href : '/components/photo'                   , name : 'PhotoCapture' } ,
    { href : '/components/pickers'                 , name : 'PickerOption' } ,
] ;

/**
 * Something went wrong : what, a word, and photos.
 */
const ProblemModal = ( { first , onClose , onSent , t } ) =>
{
    const [ reason , setReason ] = useState( first ) ;
    const [ note   , setNote   ] = useState( '' ) ;
    const [ photos , setPhotos ] = useState( [] ) ;

    return (
        <FormModal
            dirty     = { note !== '' || photos.length > 0 }
            icon      = { <MdOutlineReportProblem size={ 20 } /> }
            onClose   = { onClose }
            onSave    = { () => { onSent( reason ) ; return true ; } }
            saveLabel = { t.send }
            title     = { t.title }
        >
            <div className="flex flex-col gap-4">
                <fieldset className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <legend className="mb-2 text-sm font-medium">{ t.reason }</legend>
                    { REASONS.map( key => (
                        <PickerOption checked={ reason === key } key={ key } name="tracking-reason" onSelect={ () => setReason( key ) } title={ t.reasons?.[ key ] } />
                    ) ) }
                </fieldset>
                <TextArea label={ t.note } onChange={ setNote } rows={ 3 } value={ note } />
                <PhotoCapture allowGallery helper={ t.photoHelp } label={ t.photo } max={ 3 } onChange={ setPhotos } value={ photos } />
            </div>
        </FormModal>
    ) ;
} ;

/**
 * Following an order : its two parcels, their journal, the map, and what can still
 * be done about it.
 *
 * The moment is chosen by hand, so that each one can be seen. The days are counted
 * from today, in worked days.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.scenarios.ecommerce.tracking'] - Dot notation path to the demo locale.
 */
const TrackingDemo = ( { path = 'demo.scenarios.ecommerce.tracking' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { locale } = useNumberFormat() ;

    const today = useToday() ;

    const undoable = useUndo() ;

    const [ moment    , setMoment    ] = useState( 'moving' ) ;
    const [ chosen    , setChosen    ] = useState( null ) ;
    const [ cancelled , setCancelled ] = useState( false ) ;
    const [ asking    , setAsking    ] = useState( false ) ;
    const [ reported  , setReported  ] = useState( null ) ;

    if ( today === null )
    {
        return (
            <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-6xl">
                <p className="text-sm text-base-content/70">{ t.intro }</p>
            </Container>
        ) ;
    }

    const { ago , due , late , reached } = MOMENTS[ moment ] ;

    // On a day off, the screen tells the worked day before.
    const now     = isWorked( today ) ? today : workedDay( today , -1 ) ;
    const ordered = workedDay( now , -ago ) ;

    const slowest = Math.min( ...reached ) ;
    const step    = slowest === DELIVERED ? 3 : slowest > 0 ? 2 : 1 ;

    const early = moment === 'preparing' ;
    const over  = moment === 'delivered' ;

    const longDay = date => date.toLocaleDateString( locale , { day : 'numeric' , month : 'long' , weekday : 'long' } ) ;

    const choose = next =>
    {
        setMoment( next ) ;
        setCancelled( false ) ;
        setChosen( null ) ;
        setReported( null ) ;
    } ;

    const cancel = () =>
    {
        setCancelled( true ) ;
        undoable( format( t.cancelled ?? '{0}' , NUMBER ) , () => setCancelled( false ) ) ;
    } ;

    const parcels = PARCELS.map( ( parcel , rank ) =>
    {
        const index = reached[ rank ] ;
        const isLate = late === rank ;

        const journal = EVENTS.map( ( { day , key , time } , place ) => (
        {
            color  : isLate && place === index ? 'warning' : 'primary' ,
            id     : key ,
            status : place < index || index === DELIVERED ? 'done' : place === index ? 'current' : 'todo' ,
            time   : place <= index && !( early && place === index ) ? toDate( workedDay( ordered , day ) , ...time ) : undefined ,
            title  : t.events?.[ key ] ,
            ...isLate && place === index && { description : t.lateReason } ,
        } ) ) ;

        const day = chosen ?? toDate( workedDay( ordered , due[ rank ] ) ) ;

        return { ...parcel , day , done : index === DELIVERED , isLate , journal , rank , where : EVENTS[ index ].key } ;
    } ) ;

    const nameOf = rank => format( t.parcel ?? '{0}' , rank + 1 ) ;

    const trucks = early ? [] : parcels.filter( ( { where } ) => ROADS[ where ] ).map( ( { rank , where } ) =>
    {
        const [ from , to ] = ROADS[ where ].map( stop => STOPS[ stop ] ) ;

        return { latitude : ( from.latitude + to.latitude ) / 2 , longitude : ( from.longitude + to.longitude ) / 2 , rank } ;
    } ) ;

    const deliveredAt = toDate( workedDay( ordered , EVENTS[ DELIVERED ].day ) , ...EVENTS[ DELIVERED ].time ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-6xl">

            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium">{ t.moment }</span>
                <SegmentedControl
                    ariaLabel = { t.moment }
                    items     = { Object.keys( MOMENTS ).map( key => ( { key , label : t.moments?.[ key ] } ) ) }
                    onChange  = { choose }
                    value     = { moment }
                />
            </div>

            <section className="flex flex-col gap-5 rounded-box bg-base-100 p-4 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold">{ t.order }</h2>
                    <CopyBadge value={ NUMBER } />
                    <LinkButton className="sm:ml-auto" href="/scenarios/ecommerce/invoice" icon={ MdReceiptLong } size="sm" style="ghost">{ t.invoice }</LinkButton>
                </div>

                { cancelled ? (
                    <Alert level="info" showCloseButton={ false }>{ t.cancelledText }</Alert>
                ) : (
                    <>
                        { late !== undefined && <Alert level="warning" showCloseButton={ false }>{ format( t.late ?? '{0} {1}' , nameOf( late ) , longDay( parcels[ late ].day ) ) }</Alert> }
                        <Steps
                            ariaLabel = { t.steps?.label }
                            className = "w-full"
                            current   = { step }
                            items     = { STEPS.map( id => ( { id , label : t.steps?.[ id ] } ) ) }
                        />
                    </>
                ) }
            </section>

            { !cancelled && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

                    <div className="flex min-w-0 flex-col gap-6">
                        { parcels.map( ( { day , done , id , isLate , items , journal , rank } ) => (
                            <Panel key={ id } title={ nameOf( rank ) }>
                                <div className="flex flex-wrap items-center gap-2 text-sm">
                                    <Badge color={ done ? 'success' : isLate ? 'warning' : 'info' } size="sm" style="soft">
                                        { done ? t.arrived : format( t.expected ?? '{0}' , longDay( day ) ) }
                                    </Badge>
                                    <span className="text-xs text-base-content/70">{ t.carrier } · { id }</span>
                                </div>
                                <ul className="list-inside list-disc text-sm">
                                    { items.map( ( [ key , quantity ] ) => <li key={ key }>{ quantity } × { t.items?.[ key ] }</li> ) }
                                </ul>
                                <Timeline
                                    ariaLabel   = { format( t.journal ?? '{0}' , nameOf( rank ) ) }
                                    box         = { false }
                                    compact
                                    items       = { journal }
                                    timePattern = "ddd D MMM, HH:mm"
                                />
                            </Panel>
                        ) ) }
                    </div>

                    <div className="flex min-w-0 flex-col gap-6">

                        <Panel title={ t.map?.title }>
                            <MapView ariaLabel={ t.map?.label } height={ 320 } latitude={ 48.4 } longitude={ 2.15 } mapStyle={ config?.ui?.map?.style } zoom={ 7 }>
                                <MapRoute markerProps={ stop => ( { title : t.map?.stops?.[ stop.id ] } ) } stops={ STOPS } />
                                { trucks.map( ( { rank , ...point } ) => (
                                    <MapMarker { ...point } color="accent" Icon={ MdLocalShipping } key={ rank } title={ nameOf( rank ) } />
                                ) ) }
                            </MapView>
                            <ol className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                                { STOPS.map( ( { id , position } ) => <li key={ id }><strong>{ position }</strong> { t.map?.stops?.[ id ] }</li> ) }
                            </ol>
                            <p className="text-xs text-base-content/70">{ t.map?.note }</p>
                        </Panel>

                        { early && (
                            <Panel title={ t.change?.title }>
                                <InputDatePicker
                                    disabledDates = { date => !isWorked( toDay( date ) ) }
                                    helper        = { t.change?.help }
                                    label         = { t.change?.day }
                                    min           = { toDate( workedDay( ordered , 3 ) ) }
                                    onDate        = { setChosen }
                                    strict
                                />
                                <div>
                                    <Button color="error" onClick={ cancel } size="sm" style="outline">{ t.change?.cancel }</Button>
                                </div>
                            </Panel>
                        ) }

                        { over && (
                            <Panel title={ t.proof?.title }>
                                <FieldTable
                                    rows={ [
                                        { key : 'by' , label : t.proof?.by , value : 'Camille Martin' } ,
                                        { key : 'at' , label : t.proof?.at , value : deliveredAt.toLocaleString( locale , { day : 'numeric' , hour : '2-digit' , minute : '2-digit' , month : 'long' } ) } ,
                                        { key : 'to' , label : t.proof?.to , value : '12 rue des Lilas, 75011 Paris' } ,
                                    ] }
                                />
                                <svg aria-label={ t.proof?.signature } className="h-20 w-48 rounded-field border border-base-300 text-base-content" fill="none" role="img" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 192 80">
                                    <path d="M22 52c8-26 24-34 26-22s-18 30-10 30 18-22 24-22 0 18 6 18 10-18 16-18 2 16 10 16 14-30 18-30-8 32 2 32 16-16 26-16 8 10 28 4" />
                                </svg>
                            </Panel>
                        ) }

                        { !early && (
                            <Panel title={ t.help?.title }>
                                { reported ? (
                                    <Alert level="success" onClose={ () => setReported( null ) }>{ format( t.help?.sent ?? '{0}' , t.problem?.reasons?.[ reported ] ) }</Alert>
                                ) : (
                                    <>
                                        <p className="text-sm text-base-content/70">{ t.help?.text }</p>
                                        <div>
                                            <Button icon={ MdOutlineReportProblem } onClick={ () => setAsking( true ) } size="sm">{ t.help?.report }</Button>
                                        </div>
                                    </>
                                ) }
                            </Panel>
                        ) }
                    </div>
                </div>
            ) }

            <UsedComponents items={ USED } note={ t.used?.note } title={ t.used?.title } />

            { asking && <ProblemModal first={ late === undefined ? 'damaged' : 'late' } onClose={ () => setAsking( false ) } onSent={ setReported } t={ t.problem ?? {} } /> }

        </Container>
    ) ;
} ;

export default TrackingDemo ;
