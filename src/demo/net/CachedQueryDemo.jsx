'use client' ;

import { useState } from 'react' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import Container from '@/display/Container' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import createQueryCache from '@/helpers/queries/createQueryCache' ;
import useCachedQuery   from '@/hooks/useCachedQuery' ;

/**
 * The countries of each region, by ISO code — named in the reader's language
 * by `Intl.DisplayNames`.
 * @type {Object<string, string[]>}
 */
const REGIONS =
{
    africa   : [ 'EG' , 'KE' , 'MA' , 'NG' , 'SN' , 'ZA' ] ,
    americas : [ 'AR' , 'BR' , 'CA' , 'CL' , 'MX' , 'US' ] ,
    asia     : [ 'CN' , 'IN' , 'JP' , 'KR' , 'TH' , 'VN' ] ,
    europe   : [ 'DE' , 'ES' , 'FR' , 'IT' , 'PL' , 'SE' ] ,
    oceania  : [ 'AU' , 'FJ' , 'NZ' , 'PG' , 'WS' , 'TO' ] ,
} ;

/**
 * How long the simulated server takes to answer.
 * @type {{ fast : number , slow : number }}
 */
const DELAYS = { fast : 300 , slow : 2_000 } ;

/**
 * The cache of the demo : three regions at most, read again after ten seconds.
 * Made once, at the top of the module — never in a render.
 */
const COUNTRIES = createQueryCache( { max : 3 , staleTime : 10_000 } ) ;

/**
 * Waits.
 * @param {number} ms
 * @returns {Promise<void>}
 */
const wait = ms => new Promise( resolve => setTimeout( resolve , ms ) ) ;

/**
 * One reader of the current region : its state, and the countries it shows.
 *
 * @param {Object}   props
 * @param {string}   props.label  - The name of the reader.
 * @param {string}   props.lang   - The reader's language, for the country names.
 * @param {Function} props.loader - The simulated request.
 * @param {string}   props.region - The key read.
 * @param {Object}   props.t      - The labels of the demo.
 */
const Reader = ( { label , lang , loader , region , t } ) =>
{
    const { data , error , loading , reload } = useCachedQuery( COUNTRIES , region , loader ) ;

    const names = new Intl.DisplayNames( [ lang ] , { type : 'region' } ) ;

    return (
        <div className="card bg-base-100 p-4 shadow flex flex-col gap-3">

            <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{ label }</span>
                { loading && <Badge style="soft">{ t.loading }</Badge> }
                { error   && <Badge color="error" style="soft">{ t.error }</Badge> }
                <Button className="ml-auto" onClick={ reload } size="xs" style="outline">{ t.reload }</Button>
            </div>

            <ul className="flex flex-wrap gap-2 min-h-8">
                { ( data?.codes ?? [] ).map( code => (
                    <li className="badge badge-ghost" key={ code }>{ names.of( code ) }</li>
                ) ) }
            </ul>

            { data && (
                <p className="text-xs text-base-content/60">
                    { ( t.answeredAt ?? '' ).replace( '{0}' , new Date( data.at ).toLocaleTimeString( lang ) ) }
                </p>
            ) }

        </div>
    ) ;
} ;

/**
 * `createQueryCache` + `useCachedQuery` against a simulated server : an answer
 * served at once when the cache holds it, read again underneath once stale,
 * one request for two readers, a late answer never shown in place of another,
 * a failure keeping the answer before it.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.network.cachedQuery'] - Dot notation path to the demo locale.
 */
const CachedQueryDemo = ( { path = 'demo.network.cachedQuery' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { lang } = useLang() ;

    const [ region  , setRegion  ] = useState( 'europe' ) ;
    const [ speed   , setSpeed   ] = useState( 'fast' ) ;
    const [ twice   , setTwice   ] = useState( false ) ;
    const [ failing , setFailing ] = useState( false ) ;
    const [ sent    , setSent    ] = useState( 0 ) ;

    const loader = async () =>
    {
        setSent( count => count + 1 ) ;

        const asked = region ;
        const fails = failing ;

        await wait( DELAYS[ speed ] ) ;

        if ( fails )
        {
            return null ;
        }

        return { at : Date.now() , codes : REGIONS[ asked ] } ;
    } ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <ul className="list-disc pl-6 text-xs text-base-content/60 flex flex-col gap-1">
                { ( t.tries ?? [] ).map( line => <li key={ line }>{ line }</li> ) }
            </ul>

            <div className="flex flex-wrap items-center gap-2">
                { Object.keys( REGIONS ).map( name => (
                    <Button
                        color   = "primary"
                        key     = { name }
                        onClick = { () => setRegion( name ) }
                        size    = "sm"
                        style   = { name === region ? undefined : 'outline' }
                    >
                        { t.regions?.[ name ] ?? name }
                    </Button>
                ) ) }
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm">

                <label className="flex items-center gap-2">
                    <input
                        checked   = { speed === 'slow' }
                        className = "toggle toggle-sm"
                        onChange  = { event => setSpeed( event.target.checked ? 'slow' : 'fast' ) }
                        type      = "checkbox"
                    />
                    { t.slow }
                </label>

                <label className="flex items-center gap-2">
                    <input
                        checked   = { failing }
                        className = "toggle toggle-sm toggle-error"
                        onChange  = { event => setFailing( event.target.checked ) }
                        type      = "checkbox"
                    />
                    { t.fail }
                </label>

                <label className="flex items-center gap-2">
                    <input
                        checked   = { twice }
                        className = "toggle toggle-sm"
                        onChange  = { event => setTwice( event.target.checked ) }
                        type      = "checkbox"
                    />
                    { t.twice }
                </label>

                <Badge style="soft">{ ( t.sent ?? '' ).replace( '{0}' , String( sent ) ) }</Badge>

                <Button onClick={ () => COUNTRIES.invalidate( region ) } size="sm" style="ghost">{ t.invalidate }</Button>
                <Button onClick={ () => COUNTRIES.clear() } size="sm" style="ghost">{ t.clear }</Button>

            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Reader label={ t.first } lang={ lang } loader={ loader } region={ region } t={ t } />
                { twice && <Reader label={ t.second } lang={ lang } loader={ loader } region={ region } t={ t } /> }
            </div>

        </Container>
    ) ;
} ;

export default CachedQueryDemo ;
