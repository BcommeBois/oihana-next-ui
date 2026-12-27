'use client' ;

/**
 * ToolbarDisclosureDemo — the toolbar of a list : a search field that stays,
 * and criteria that fold away.
 *
 * Type in the field : `?search=` follows after a short silence, and the cookie
 * below is written. Fold the bar and navigate away : the choice is remembered.
 * Apply a criterion and the toggle lights up with a count — a folded bar must
 * still say that it is filtering something.
 *
 * The button at the head of the bar chooses the shapes on offer. It touches the
 * edge of the fold, which must not cut its tooltip.
 *
 * @module demo/filters/ToolbarDisclosureDemo
 */

import { useEffect , useState } from 'react' ;

import { useSearchParams } from 'next/navigation' ;

import Button               from '@/components/Button' ;
import FilterSettingsButton from '@/components/filters/FilterSettingsButton' ;
import UrlSearch            from '@/components/inputs/UrlSearch' ;
import ToolbarDisclosure    from '@/components/panels/ToolbarDisclosure' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useFilterParams from '@/hooks/useFilterParams' ;

import createStorageKey    from '@/helpers/storage/createStorageKey' ;
import getFiltersStorageKey from '@/helpers/storage/filtersStorageKey' ;
import getSearchStorageKey  from '@/helpers/storage/searchStorageKey' ;

import readCookie from '@/helpers/storage/readCookie' ;

/**
 * The persistence namespace of this demo.
 * @type {string}
 */
const PAGE_KEY = 'labToolbar' ;

/**
 * The one criterion of the folding bar.
 * @type {Object}
 */
const SHAPE = { name : 'labShape' , cookieKey : createStorageKey( 'labShape__' )( PAGE_KEY ) } ;

/**
 * The values it offers.
 * @type {string[]}
 */
const SHAPES = [ 'circle' , 'square' , 'triangle' , 'diamond' , 'hexagon' , 'star' ] ;

/**
 * Reads a cookie of this page, for display.
 *
 * @param {string} key
 * @returns {string}
 */
const showCookie = key => readCookie( key ) ?? '—' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.filters.toolbar'] - Dot notation path to the demo locale.
 */
const ToolbarDisclosureDemo = ( { path = 'demo.filters.toolbar' } ) =>
{
    const { shapes , text } = useI18n( path ) ;

    const searchParams = useSearchParams() ;

    const { pushParam } = useFilterParams( { pageKey : PAGE_KEY } ) ;

    const search = searchParams.get( 'search' ) ;
    const shape  = searchParams.get( SHAPE.name ) ;

    const activeCount = shape ? 1 : 0 ;

    const [ hidden , setHidden ] = useState( [] ) ;

    const choose = value => pushParam( { ...SHAPE , value } ) ;

    const applySettings = ( hiddenIds , clearedIds ) =>
    {
        setHidden( hiddenIds ) ;

        if ( clearedIds.length > 0 )
        {
            choose( null ) ;
        }
    } ;

    // The cookies are read after the render : `document` does not exist on the server.
    const [ cookies , setCookies ] = useState( {} ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: re-read at each URL change, which is when they have just been written.
    useEffect( () =>
    {
        setCookies
        ({
            filters : showCookie( getFiltersStorageKey( PAGE_KEY ) ) ,
            search  : showCookie( getSearchStorageKey( PAGE_KEY ) ) ,
        }) ;
    }
    , [ searchParams ] ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-6">

                <div className="flex flex-col gap-1">
                    <h2 className="card-title text-2xl">ToolbarDisclosure + UrlSearch</h2>
                    <p className="text-sm text-base-content/60">
                        { text }
                    </p>
                </div>

                <ToolbarDisclosure
                    activeCount = { activeCount }
                    defaultOpen = { activeCount > 0 }
                    pageKey     = { PAGE_KEY }
                    search      = {
                        <UrlSearch
                            defaultValue = { search ?? '' }
                            pageKey      = { PAGE_KEY }
                            persist
                            size         = "sm"
                        />
                    }
                >
                    <div className="flex flex-wrap items-center gap-2">
                        <FilterSettingsButton
                            active  = { shape ? [ shape ] : [] }
                            hidden  = { hidden }
                            onApply = { applySettings }
                            options = { SHAPES.map( id => ( { id , label : shapes?.[ id ] ?? id } ) ) }
                        />
                        { SHAPES.filter( value => !hidden.includes( value ) ).map( value =>
                            <Button
                                active      = { shape === value }
                                activeColor = "primary"
                                key         = { value }
                                onClick     = { () => choose( shape === value ? null : value ) }
                                size        = "sm"
                                style       = { shape === value ? undefined : 'ghost' }
                            >
                                { shapes?.[ value ] ?? value }
                            </Button>
                        ) }
                    </div>
                </ToolbarDisclosure>

                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <dt className="text-base-content/50">?search=</dt>
                    <dd><code>{ search ?? '—' }</code></dd>
                    <dt className="text-base-content/50">search__{ PAGE_KEY }</dt>
                    <dd><code>{ cookies.search ?? '—' }</code></dd>
                    <dt className="text-base-content/50">filters__{ PAGE_KEY }</dt>
                    <dd><code>{ cookies.filters ?? '—' }</code></dd>
                </dl>

            </div>
        </div>
    ) ;
} ;

export default ToolbarDisclosureDemo ;
