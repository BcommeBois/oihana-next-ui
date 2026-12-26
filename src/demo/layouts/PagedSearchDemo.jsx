'use client' ;

/**
 * PagedSearchDemo — `usePagedSearch` feeding `InfiniteScroll`.
 *
 * A fake server of 137 rows answers after a delay. The duplicates must stay at 0
 * however fast the list is scrolled. The checkbox makes the next page throw : the
 * list stops, says so, and offers to ask for the same page again. A new search
 * opens the list on its first results (`resetKey={ generation }`).
 *
 * @module demo/layouts/PagedSearchDemo
 */

import { useCallback , useMemo , useRef , useState } from 'react' ;

import Badge          from '@/components/Badge' ;
import Button         from '@/components/Button' ;
import InfiniteScroll from '@/components/layouts/InfiniteScroll' ;
import usePagedSearch from '@/hooks/usePagedSearch' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * How many rows the fake server holds.
 * @type {number}
 */
const TOTAL = 137 ;

/**
 * How long the fake server takes, in milliseconds.
 * @type {number}
 */
const LATENCY = 600 ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.pagedSearch'] - Dot notation path to the demo locale.
 */
const PagedSearchDemo = ( { path = 'demo.layouts.pagedSearch' } ) =>
{
    const t = useI18n( path ) ;

    const rows = useMemo( () => Array.from( { length : TOTAL } , ( _ , index ) => ( { _key : `k${ index + 1 }` , name : format( t.item , index + 1 ) } ) ) , [ t.item ] ) ;

    const [ search , setSearch ] = useState( '' ) ;
    const [ fail   , setFail   ] = useState( false ) ;

    const failRef  = useRef( fail ) ;
    failRef.current = fail ;

    const [ calls , setCalls ] = useState( 0 ) ;

    const loader = useCallback( async ( { search : query , limit , offset } ) =>
    {
        setCalls( count => count + 1 ) ;
        await new Promise( resolve => setTimeout( resolve , LATENCY ) ) ;
        if ( failRef.current && offset > 0 )
        {
            throw new Error( 'The server failed' ) ;
        }
        const matching = rows.filter( row => row.name.toLowerCase().includes( query.toLowerCase() ) ) ;
        return { result : matching.slice( offset , offset + limit ) , total : matching.length } ;
    } , [ rows ] ) ;

    const { items , total , loading , hasMore , error , generation , loadMore , patch , reload , remove , retry } = usePagedSearch( { loader , search , limit : 20 } ) ;

    const duplicates = items.length - new Set( items.map( item => item._key ) ).size ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>

                <div className="flex flex-wrap items-center gap-3">
                    <input
                        aria-label  = { t.search }
                        className   = "input input-sm w-56"
                        onChange    = { event => setSearch( event.target.value ) }
                        placeholder = { t.placeholder }
                        value       = { search }
                    />
                    <label className="flex items-center gap-2 text-sm">
                        <input checked={ fail } className="toggle toggle-sm" onChange={ event => setFail( event.target.checked ) } type="checkbox" />
                        { t.fail }
                    </label>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Badge color="primary">{ format( t.rows , items.length , total ) }</Badge>
                    <Badge color={ duplicates === 0 ? 'success' : 'error' }>{ format( t.doubles , duplicates ) }</Badge>
                    <Badge color="neutral">{ format( t.calls , calls ) }</Badge>
                    <Badge color="neutral">{ format( t.starts , generation ) }</Badge>
                    <Button onClick={ reload } size="xs" style="soft" type="button">{ t.reload }</Button>
                </div>

                <p className="text-sm text-base-content/70"><RichText>{ t.text }</RichText></p>

                <InfiniteScroll
                    className  = "flex max-h-72 flex-col gap-1 overflow-y-auto rounded-box bg-base-100 p-2"
                    endMessage = { <p className="py-2 text-center text-sm text-base-content/60">{ error ? '' : t.end }</p> }
                    hasMore    = { hasMore }
                    loading    = { loading }
                    onLoadMore = { loadMore }
                    resetKey   = { generation }
                    scrollable
                >
                    { items.map( item => (
                        <div key={ item._key } className="group flex items-center justify-between gap-2 px-2 py-1 text-sm">
                            <span className="truncate">{ item.name }</span>
                            <span className="flex gap-1">
                                <Button onClick={ () => patch( item._key , row => ( { ...row , name : `${ row.name } ✎` } ) ) } size="xs" style="ghost" type="button">{ t.rename }</Button>
                                <Button onClick={ () => remove( item._key ) } size="xs" style="ghost" type="button">{ t.remove }</Button>
                            </span>
                        </div>
                    ) ) }
                </InfiniteScroll>

                { error ? (
                    <div className="flex items-center gap-3 text-sm text-error">
                        { t.error }
                        <Button onClick={ retry } size="xs" style="soft" type="button">{ t.retry }</Button>
                    </div>
                ) : null }

            </div>
        </div>
    ) ;
} ;

PagedSearchDemo.displayName = 'PagedSearchDemo' ;

export default PagedSearchDemo ;
