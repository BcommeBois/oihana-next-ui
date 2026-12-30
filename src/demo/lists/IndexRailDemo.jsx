'use client' ;

/**
 * IndexRailDemo — long lists in a frame, and the rail that goes through them.
 *
 * @module demo/lists/IndexRailDemo
 */

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import IndexRail , { LEFT , RIGHT } from '@/components/lists/IndexRail' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import Container from '@/display/Container' ;

import formatDate    from '@/helpers/date/formatDate' ;
import groupByLetter from '@/helpers/lists/groupByLetter' ;
import groupByMonth  from '@/helpers/lists/groupByMonth' ;
import sortByLabel   from '@/helpers/search/sortByLabel' ;

import cn from '@/themes/helpers/cn' ;

const PEOPLE = 'Adèle,Adrien,Alice,Amir,Anna,Bastien,Béatrice,Boris,Camille,Carlos,Chloé,Clara,Côme,Daniel,Diane,Dora,Édouard,Élise,Éloïse,Emma,Éric,Fanny,Farid,Félix,Gabriel,Gaëlle,Hector,Hélène,Hugo,Ida,Inès,Ivan,Jade,Jeanne,Joël,Julien,Laure,Léa,Léon,Louis,Lucie,Malik,Manon,Marius,Mila,Nadia,Nathan,Nina,Noé,Octave,Olga,Oscar,Paul,Pauline,Pia,Rachid,Rémi,Rose,Sacha,Salomé,Simon,Sofia,Tao,Théo,Thomas,Ugo,Valentin,Vera,Victor,Yasmine,Yves,Zoé,24/7'.split( ',' ).map( label => ( { label } ) ) ;

/** One entry every nine days, from the last one back. */
const READINGS = Array.from( { length : 45 } , ( _ , rank ) => ( { date : new Date( Date.UTC( 2026 , 11 , 28 - rank * 9 ) ).toISOString() , rank : 45 - rank } ) ) ;

const PLATES = 200 ;
const TEN    = 10 ;

const ALPHABET = groupByLetter( [ ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ' ].map( label => ( { label } ) ) , { prefix : 'piece' } ) ;

/** How many letters come at a time, and how many records each has. */
const PIECE = 3 ;
const EACH  = 7 ;

const WAIT = 900 ;

/** A frame with its groups, and the rail beside it. */
const Railed = ( { children , groups , label , side = RIGHT , ...rail } ) =>
{
    const frame = useRef( null ) ;

    return (
        <div className={ cn( 'flex h-80 gap-1 rounded-box bg-base-100 p-2' , side === LEFT && 'flex-row-reverse' ) }>
            { /* biome-ignore lint/a11y/noNoninteractiveTabindex: the arrows of the keyboard scroll it. */ }
            <section aria-label={ label } className="min-w-0 flex-1 overflow-y-auto rounded-field px-2" ref={ frame } tabIndex={ 0 }>
                { groups.map( group => (
                    // biome-ignore lint/a11y/useSemanticElements: a named group of rows, as the W3C describes it ; a `fieldset` is for a form.
                    <div aria-label={ group.hint ?? group.label } id={ group.id } key={ group.id } role="group">
                        <h3 className="sticky top-0 bg-base-100 py-1 text-sm font-semibold">{ group.hint ?? group.label }</h3>
                        <ul className="divide-y divide-base-content/10 pb-2">{ group.entries.map( children ) }</ul>
                    </div>
                ) ) }
            </section>
            <IndexRail items={ groups } scrollRef={ frame } side={ side } { ...rail } />
        </div>
    ) ;
} ;

const row = ( key , text , more ) => (
    <li className="flex justify-between gap-4 py-2 text-sm" key={ key }>
        <span>{ text }</span>
        { more && <span className="text-base-content/70">{ more }</span> }
    </li>
) ;

const Letters = ( { t } ) =>
{
    const { lang } = useLang() ;

    const groups = groupByLetter( sortByLabel( PEOPLE , lang ) , { otherHint : t.other , prefix : 'people' } ) ;

    return (
        <Railed groups={ groups.filter( ( { disabled } ) => !disabled ) } items={ groups } label={ t.list }>
            { ( { label } ) => row( label , label ) }
        </Railed>
    ) ;
} ;

const Months = ( { t } ) =>
{
    const { lang } = useLang() ;

    return (
        <Railed groups={ groupByMonth( READINGS , { lang , prefix : 'reading' , timeZone : 'UTC' } ) } label={ t.list } side={ LEFT }>
            { ( { date , rank } ) => row( rank , format( t.item , rank ) , formatDate( date , lang , { timeZone : 'UTC' } ) ) }
        </Railed>
    ) ;
} ;

const Ticks = ( { t } ) =>
{
    const groups = Array.from( { length : PLATES / TEN } , ( _ , rank ) =>
    {
        const from = rank * TEN + 1 ;

        return {
            entries : Array.from( { length : TEN } , ( _ , place ) => from + place ) ,
            id      : `plates-${ from }` ,
            label   : format( t.hint , from , from + TEN - 1 ) ,
        } ;
    } ) ;

    return (
        <Railed groups={ groups } label={ t.list } ticks>
            { number => row( number , format( t.item , number ) ) }
        </Railed>
    ) ;
} ;

const Pieces = ( { t } ) =>
{
    const [ start   , setStart   ] = useState( 0 ) ;
    const [ waiting , setWaiting ] = useState( null ) ;

    const timer = useRef( null ) ;

    useEffect( () => () => clearTimeout( timer.current ) , [] ) ;

    const groups = ALPHABET.slice( start , start + PIECE ).map( group => ( { ...group , entries : Array.from( { length : EACH } , ( _ , rank ) => `${ group.label }${ rank + 1 }` ) } ) ) ;

    const load = mark =>
    {
        clearTimeout( timer.current ) ;
        setWaiting( mark.label ) ;

        timer.current = setTimeout( () =>
        {
            setStart( Math.min( ALPHABET.indexOf( mark ) , ALPHABET.length - PIECE ) ) ;
            setWaiting( null ) ;
        }
        , WAIT ) ;
    } ;

    return (
        <>
            <Railed groups={ groups } items={ ALPHABET } label={ t.list } onJump={ load }>
                { name => row( name , format( t.item , name ) ) }
            </Railed>
            <p className="text-sm" role="status">
                { waiting ? format( t.waiting , waiting ) : format( t.loaded , groups.map( ( { label } ) => label ).join( ', ' ) ) }
            </p>
        </>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.lists.indexRail'] - Dot notation path to the demo locale.
 */
const IndexRailDemo = ( { path = 'demo.lists.indexRail' } ) =>
{
    const { letters , months , pieces , ticks } = useI18n( path ) ;

    return (
        <Container className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ExampleCard text={ letters.text } title={ letters.title }><Letters t={ letters } /></ExampleCard>
            <ExampleCard text={ months.text } title={ months.title }><Months t={ months } /></ExampleCard>
            <ExampleCard text={ ticks.text } title={ ticks.title }><Ticks t={ ticks } /></ExampleCard>
            <ExampleCard text={ pieces.text } title={ pieces.title }><Pieces t={ pieces } /></ExampleCard>
        </Container>
    ) ;
} ;

IndexRailDemo.displayName = 'IndexRailDemo' ;

export default IndexRailDemo ;
