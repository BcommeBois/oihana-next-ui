'use client' ;

import { useState } from 'react' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import RecentChipsBar from '@/components/recent/RecentChipsBar' ;
import RecentRecorder from '@/components/recent/RecentRecorder' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useRecentList from '@/hooks/useRecentList' ;

/**
 * The storage key of the demo's store.
 * @type {string}
 */
const STORAGE_KEY = 'demo__recent-list' ;

/**
 * Two accounts sharing the device.
 * @type {Array<string>}
 */
const ACCOUNTS = [ 'demo-a' , 'demo-b' ] ;

/**
 * Two lists of one store, and the places of each.
 * @type {Object<string, Array<{ key : string , name : string , id : string }>>}
 */
const PLACES =
{
    north :
    [
        { key : 'lille'      , name : 'Lille'      , id : '59' } ,
        { key : 'amiens'     , name : 'Amiens'     , id : '80' } ,
        { key : 'rouen'      , name : 'Rouen'      , id : '76' } ,
        { key : 'reims'      , name : 'Reims'      , id : '51' } ,
        { key : 'strasbourg' , name : 'Strasbourg' , id : '67' } ,
    ] ,
    south :
    [
        { key : 'marseille'   , name : 'Marseille'   , id : '13' } ,
        { key : 'nice'        , name : 'Nice'        , id : '06' } ,
        { key : 'montpellier' , name : 'Montpellier' , id : '34' } ,
        { key : 'toulouse'    , name : 'Toulouse'    , id : '31' } ,
        { key : 'bayonne'     , name : 'Bayonne'     , id : '64' } ,
    ] ,
} ;

/**
 * How many lists the store keeps.
 * @type {number}
 */
const MAX_SCOPES = 2 ;

/**
 * `useRecentList`, `RecentRecorder` and `RecentChipsBar` : places opened go
 * first in the bar of their list, per account, and follow a second tab.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.storage.recentList'] - Dot notation path to the demo locale.
 */
const RecentListDemo = ( { path = 'demo.storage.recentList' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ owner   , setOwner   ] = useState( ACCOUNTS[ 0 ] ) ;
    const [ scope   , setScope   ] = useState( 'north' ) ;
    const [ current , setCurrent ] = useState( null ) ;
    const [ missing , setMissing ] = useState( false ) ;

    const { items , remove , clear } = useRecentList( STORAGE_KEY , { owner , scope , maxScopes : MAX_SCOPES } ) ;

    const open = place =>
    {
        setMissing( false ) ;
        setCurrent( place ) ;
    } ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <ul className="list-disc pl-5 text-sm text-base-content/70">
                { ( t.tries ?? [] ).map( line => <li key={ line }>{ line }</li> ) }
            </ul>

            <div className="flex flex-wrap items-center gap-2">
                { ACCOUNTS.map( account => (
                    <Button
                        color   = "secondary"
                        key     = { account }
                        onClick = { () =>
                        {
                            setOwner( account ) ;
                            setCurrent( null ) ;
                        } }
                        size    = "sm"
                        style   = { account === owner ? undefined : 'outline' }
                    >
                        { t.accounts?.[ account ] ?? account }
                    </Button>
                ) ) }
                <span className="mx-2 h-6 border-l border-base-300" />
                { Object.keys( PLACES ).map( name => (
                    <Button
                        color   = "primary"
                        key     = { name }
                        onClick = { () =>
                        {
                            setScope( name ) ;
                            setCurrent( null ) ;
                        } }
                        size    = "sm"
                        style   = { name === scope ? undefined : 'outline' }
                    >
                        { t.scopes?.[ name ] ?? name }
                    </Button>
                ) ) }
            </div>

            <RecentChipsBar
                before   = { place => place.id && <Badge className="shrink-0 font-mono" color="secondary" size="xs">{ place.id }</Badge> }
                hrefOf   = { place => `#${ place.key }` }
                items    = { items }
                onClear  = { clear }
                onRemove = { remove }
            />

            <div className="flex flex-wrap gap-2">
                { PLACES[ scope ].map( place => (
                    <Button
                        key     = { place.key }
                        onClick = { () => open( place ) }
                        size    = "sm"
                        style   = { place.key === current?.key ? undefined : 'ghost' }
                    >
                        { place.name }
                    </Button>
                ) ) }
            </div>

            <div className="card bg-base-100 shadow">
                <div className="card-body gap-3">
                    { current ? (
                        <>
                            <p className="font-semibold">
                                { missing ? t.gone : current.name }
                            </p>
                            <div>
                                <Button
                                    disabled = { missing }
                                    onClick  = { () => setMissing( true ) }
                                    size     = "sm"
                                    style    = "outline"
                                >
                                    { t.remove }
                                </Button>
                            </div>
                            <RecentRecorder
                                entry      = { current }
                                maxScopes  = { MAX_SCOPES }
                                missing    = { missing }
                                owner      = { owner }
                                scope      = { scope }
                                storageKey = { STORAGE_KEY }
                            />
                        </>
                    ) : (
                        <p className="text-sm text-base-content/60">{ t.none }</p>
                    ) }
                </div>
            </div>

        </Container>
    ) ;
} ;

export default RecentListDemo ;
