'use client' ;

import { useEffect , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;

import PageSkin from '@/components/backgrounds/PageSkin' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import resolveSeason from '@/core/seasons/resolveSeason' ;
import todayIsoDay   from '@/core/date/todayIsoDay' ;

import useThemeSeason from '@/hooks/useThemeSeason' ;

import { SEASON_ATTRIBUTE , SEASON_OFF_ATTRIBUTE } from '@/themes/enums/seasons' ;

import autumn  from '@/themes/plugins/background-patterns/patterns/autumn' ;
import bubbles from '@/themes/plugins/background-patterns/patterns/bubbles' ;
import texture from '@/themes/plugins/background-patterns/patterns/texture' ;
import waves   from '@/themes/plugins/background-patterns/patterns/waves' ;

/**
 * The cookie of the demo's switch — not the default one, to leave a real app alone.
 * @type {string}
 */
const DEMO_COOKIE = 'demo__theme-season' ;

/**
 * The sample seasons and their windows.
 * @type {Object<string,{ from : string , to : string }>}
 */
const SEASONS =
{
    autumn : { from : '10-20' , to : '11-05' } ,
    winter : { from : '12-20' , to : '01-02' } ,
    summer : { from : '07-01' , to : '07-15' } ,
} ;

/**
 * The skin of each sample season.
 * @type {Object<string,Object>}
 */
const SKINS =
{
    autumn : { drift : 'y' , duration : 70 , opacity : { dark : 0.55 , light : 0.22 } , pattern : autumn  } ,
    summer : { drift : 'x' , duration : 55 , opacity : { dark : 0.55 , light : 0.22 } , pattern : waves   } ,
    winter : { drift : 'y' , duration : 45 , opacity : { dark : 0.5  , light : 0.2  } , pattern : bubbles } ,
} ;

/**
 * The skin of the rest of the year.
 * @type {Object}
 */
const FALLBACK = { opacity : { dark : 0.9 , light : 0.7 } , pattern : texture } ;

/**
 * The switch, read from `<html>` once mounted — remounted for each season shown.
 *
 * @param {Object} props
 * @param {Object} props.t
 * @returns {React.ReactElement}
 */
const SeasonSwitch = ( { t } ) =>
{
    const { canChoose , refused , toggle } = useThemeSeason( { cookie : DEMO_COOKIE } ) ;

    if ( !canChoose )
    {
        return <p className="text-sm text-base-content/60">{ t.noSwitch }</p> ;
    }

    return (
        <div>
            <Button
                color   = "secondary"
                onClick = { toggle }
                size    = "sm"
                style   = { refused ? undefined : 'outline' }
            >
                { refused ? t.turnOn : t.turnOff }
            </Button>
        </div>
    ) ;
} ;

/**
 * `resolveSeason`, `PageSkin` and `useThemeSeason` : a season picked here
 * dresses the whole page, and the reader's switch swaps it for the texture
 * without a reload.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.backgrounds.seasonSkin'] - Dot notation path to the demo locale.
 */
const SeasonSkinDemo = ( { path = 'demo.backgrounds.seasonSkin' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ season , setSeason ] = useState( null ) ;
    const [ day    , setDay    ] = useState( '' ) ;

    useEffect( () =>
    {
        setDay( todayIsoDay( { timeZone : Intl.DateTimeFormat().resolvedOptions().timeZone } ) ) ;
    }
    , [] ) ;

    useEffect( () =>
    {
        const root = document.documentElement ;

        if ( season )
        {
            root.setAttribute( SEASON_ATTRIBUTE , season ) ;
        }
        else
        {
            root.removeAttribute( SEASON_ATTRIBUTE ) ;
            root.removeAttribute( SEASON_OFF_ATTRIBUTE ) ;
        }

        return () =>
        {
            root.removeAttribute( SEASON_ATTRIBUTE ) ;
            root.removeAttribute( SEASON_OFF_ATTRIBUTE ) ;
        } ;
    }
    , [ season ] ) ;

    const calendar = day ? resolveSeason( { seasons : SEASONS , today : day } ).season : null ;

    const windows = Object.entries( SEASONS )
        .map( ( [ name , { from , to } ] ) => `${ t.seasons?.[ name ] ?? name } ${ from } → ${ to }` )
        .join( ' · ' ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <PageSkin
                fallback = { FALLBACK }
                season   = { season }
                skins    = { SKINS }
            />

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <ul className="list-disc pl-5 text-sm text-base-content/70">
                { ( t.tries ?? [] ).map( line => <li key={ line }>{ line }</li> ) }
            </ul>

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">{ t.season }</span>
                <Button
                    color   = "primary"
                    onClick = { () => setSeason( null ) }
                    size    = "sm"
                    style   = { season ? 'outline' : undefined }
                >
                    { t.none }
                </Button>
                { Object.keys( SEASONS ).map( name => (
                    <Button
                        color   = "primary"
                        key     = { name }
                        onClick = { () => setSeason( name ) }
                        size    = "sm"
                        style   = { name === season ? undefined : 'outline' }
                    >
                        { t.seasons?.[ name ] ?? name }
                    </Button>
                ) ) }
            </div>

            <SeasonSwitch key={ season ?? 'none' } t={ t } />

            <div className="flex flex-col gap-2 text-sm">
                <label className="flex items-center gap-2">
                    <span className="font-semibold">{ t.day }</span>
                    <input
                        className = "input input-sm w-44"
                        onChange  = { event => setDay( event.target.value ) }
                        type      = "date"
                        value     = { day }
                    />
                </label>
                <p>{ format( t.calendar ?? '{0}' , calendar ? ( t.seasons?.[ calendar ] ?? calendar ) : ( t.none ?? '—' ) ) }</p>
                <p className="text-xs text-base-content/60">{ format( t.windows ?? '{0}' , windows ) }</p>
            </div>

        </Container>
    ) ;
} ;

export default SeasonSkinDemo ;
