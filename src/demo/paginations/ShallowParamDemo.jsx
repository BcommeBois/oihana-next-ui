'use client' ;

/**
 * Two ways a control writes to the URL.
 *
 * - `useShallowParam` for a parameter the server does not read. Two controls share
 *   it here : choosing in one moves the other.
 * - `BusyNavigationProvider` + `BusySurface` for a navigation that reloads the page.
 *
 * The navigation writes `preview`, which the lab's shell is told not to scroll
 * for (`@configs/ui/dashboard.js`), so the card stays under the pointer.
 *
 * @module demo/paginations/ShallowParamDemo
 */

import { Suspense } from 'react' ;

import { useRouter , useSearchParams } from 'next/navigation' ;

import Button                 from '@/components/Button' ;
import BusySurface            from '@/components/BusySurface' ;
import SegmentedControl       from '@/components/SegmentedControl' ;
import BusyNavigationProvider from '@/contexts/busyNavigation/provider' ;
import useBusyNavigation      from '@/contexts/busyNavigation/useBusyNavigation' ;
import Container              from '@/display/Container' ;
import useShallowParam        from '@/hooks/useShallowParam' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * Rows the shallow sort works on — already in memory, which is the point.
 * @type {Array<{ id : string , date : string }>}
 */
const ROWS =
[
    { id : 'cedar' , date : '2026-03-02' } ,
    { id : 'alder' , date : '2026-01-15' } ,
    { id : 'birch' , date : '2026-02-20' } ,
    { id : 'oak'   , date : '2025-12-01' } ,
] ;

/**
 * The shallow sort : no request, the URL still carries the choice.
 *
 * @returns {React.ReactElement}
 */
const ShallowSort = ( { path } ) =>
{
    const { shallow : t } = useI18n( path ) ;

    const [ sort , setSort ] = useShallowParam( 'sort' , 'name' ) ;

    const rows = ROWS.map( row => ( { ...row , name : t.trees[ row.id ] } ) ).sort( ( a , b ) => a[ sort ]?.localeCompare?.( b[ sort ] ) ?? 0 ) ;

    return (
        <div className="flex flex-col gap-3">
            <SegmentedControl
                ariaLabel = { t.sort }
                items     = { [ { key : 'name' , label : t.name } , { key : 'date' , label : t.date } ] }
                onChange  = { setSort }
                value     = { sort }
            />
            <ul className="list-disc ps-6 text-sm">
                { rows.map( row => <li key={ row.id }>{ row.name } — { row.date }</li> ) }
            </ul>
        </div>
    ) ;
} ;

/**
 * A control that reloads the page through the shared transition.
 *
 * @returns {React.ReactElement}
 */
const PreviewStepper = ( { path } ) =>
{
    const { busy : t } = useI18n( path ) ;

    const { busy , navigate } = useBusyNavigation() ;

    const current = Number( useSearchParams().get( 'preview' ) ?? 0 ) ;

    return (
        <Button
            color   = "neutral"
            loading = { busy }
            onClick = { () => navigate( `?preview=${ current + 1 }` ) }
        >
            { format( t.next , current + 1 ) }
        </Button>
    ) ;
} ;

/**
 * How long the simulated action takes, in milliseconds — long enough for the
 * surface to be seen fading, short enough not to feel like a hang.
 * @type {number}
 */
const SIMULATED_WORK = 800 ;

/**
 * A control that runs work, then reloads, through the same transition : the
 * surface greys out from the click to the end of the refresh.
 *
 * @returns {React.ReactElement}
 */
const RereadButton = ( { path } ) =>
{
    const { busy : t } = useI18n( path ) ;

    const { busy , run } = useBusyNavigation() ;

    const router = useRouter() ;

    const reread = () => run( async () =>
    {
        await new Promise( resolve => setTimeout( resolve , SIMULATED_WORK ) ) ;

        // After an await : inside the transition again.
        run( () => { router.refresh() ; } ) ;
    } ) ;

    return (
        <Button color="neutral" loading={ busy } onClick={ reread } style="outline">
            { t.reread }
        </Button>
    ) ;
} ;

/**
 * What the navigation reloads.
 *
 * @returns {React.ReactElement}
 */
const PreviewValue = ( { path } ) =>
{
    const { busy : t } = useI18n( path ) ;

    const current = useSearchParams().get( 'preview' ) ?? '0' ;

    return <p className="text-sm"><RichText values={ [ current ] }>{ t.value }</RichText></p> ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.paginations.shallowParam'] - Dot notation path to the demo locale.
 */
const ShallowParamDemo = ( { path = 'demo.paginations.shallowParam' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <Container maxWidth="max-w-4xl">
            <div className="card bg-base-200 shadow-xl">
                <div className="card-body gap-6">

                    <h2 className="card-title">{ t.title }</h2>

                    <section className="flex flex-col gap-2">
                        <h3 className="font-semibold"><RichText>{ t.shallow.title }</RichText></h3>
                        <p className="text-sm text-base-content/70"><RichText>{ t.shallow.text }</RichText></p>
                        <p className="text-sm text-base-content/70"><RichText>{ t.shallow.twice }</RichText></p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <ShallowSort path={ path } />
                            <ShallowSort path={ path } />
                        </div>
                    </section>

                    <section className="flex flex-col gap-2">
                        <h3 className="font-semibold"><RichText>{ t.busy.title }</RichText></h3>
                        <p className="text-sm text-base-content/70"><RichText>{ t.busy.text }</RichText></p>
                        <Suspense fallback={ null }>
                            <BusyNavigationProvider>
                                <div className="flex flex-wrap gap-2">
                                    <PreviewStepper path={ path } />
                                    <RereadButton path={ path } />
                                </div>
                                <BusySurface className="rounded-box border border-base-300 p-4">
                                    <PreviewValue path={ path } />
                                </BusySurface>
                            </BusyNavigationProvider>
                        </Suspense>
                    </section>

                </div>
            </div>
        </Container>
    ) ;
} ;

ShallowParamDemo.displayName = 'ShallowParamDemo' ;

export default ShallowParamDemo ;
