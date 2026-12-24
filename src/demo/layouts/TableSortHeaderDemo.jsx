'use client' ;

/**
 * A sortable table whose headers say what they sort on, and cells whose
 * missing measures say why.
 *
 * @module demo/layouts/TableSortHeaderDemo
 */

import { useMemo } from 'react' ;

import Divider         from '@/components/Divider' ;
import Measure         from '@/components/labels/Measure' ;
import TableSortHeader from '@/components/layouts/TableSortHeader' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import formatSort from '@/helpers/sort/formatSort' ;
import nextSort   from '@/helpers/sort/nextSort' ;
import parseSort  from '@/helpers/sort/parseSort' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;
import useShallowParam from '@/hooks/useShallowParam' ;

import RichText from '@/demo/RichText' ;

/** A finite number reads as a figure ; everything else is a missing measure. */
const ROWS =
[
    { key : 'north' , orders : 128 , rate : 0.184 , total : 42_500 } ,
    { key : 'east'  , orders : 96  , rate : null  , total : 31_200 } ,
    { key : 'south' , orders : 204 , rate : 0.231 , total : 58_940 } ,
    { key : 'west'  , orders : 0   , rate : NaN   , total : null   } ,
] ;

const COLUMNS =
[
    { align : 'text-left'  , column : 'name'   } ,
    { align : 'text-right' , column : 'orders' } ,
    { align : 'text-right' , column : 'total'  } ,
    { align : 'text-right' , column : 'rate'   } ,
] ;

/** The sort in the address : `?sort=name`. */
const SORT_PARAM = 'sort' ;

/** The sort of an address that names none. */
const DEFAULT_SORT = '-total' ;

const SORT_OPTIONS = { columns : COLUMNS.map( ( { column } ) => column ) , fallback : DEFAULT_SORT } ;

/** The figures open from the largest down, the names from A to Z. */
const OPENING = { ascending : [ 'name' ] } ;

const asNumber = value => Number.isFinite( value ) ? value : Number.NEGATIVE_INFINITY ;

/**
 * How the totals and the rates are written, in the language on screen.
 */
const EUROS   = { currency : 'EUR' , maximumFractionDigits : 0 , style : 'currency' } ;
const PERCENT = { maximumFractionDigits : 1 , minimumFractionDigits : 1 } ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.tableSortHeader'] - Dot notation path to the demo locale.
 */
const TableSortHeaderDemo = ( { path = 'demo.layouts.tableSortHeader' } ) =>
{
    const t = useI18n( path ) ;

    const { formatNumber , formatPercent } = useNumberFormat() ;

    const formatTotal = value => formatNumber( value , EUROS ) ;
    const formatRate  = value => formatPercent( value , PERCENT ) ;

    const [ value , setValue ] = useShallowParam( SORT_PARAM , DEFAULT_SORT ) ;

    const sort = useMemo( () => parseSort( value , SORT_OPTIONS ) , [ value ] ) ;

    const toggle = column => setValue( formatSort( nextSort( sort , column , OPENING ) ) ) ;

    const rows = useMemo( () =>
    {
        const sorted = ROWS.map( row => ( { ...row , name : t.rows[ row.key ] , why : t.why[ row.key ] } ) ).sort( ( a , b ) =>
            sort.column === 'name'
                ? String( a.name ).localeCompare( String( b.name ) )
                : asNumber( a[ sort.column ] ) - asNumber( b[ sort.column ] )
        ) ;

        return sort.ascending ? sorted : sorted.reverse() ;
    }
    , [ sort , t ] ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold"><RichText>{ t.title }</RichText></h2>

            <p className="text-sm text-base-content/70 max-w-2xl"><RichText>{ t.text }</RichText></p>

            <div className="overflow-x-auto">
                <table className="table table-sm">
                    <thead>
                        <tr>
                            { COLUMNS.map( ( { align , column } ) => (
                                <TableSortHeader
                                    ascending = { sort.ascending }
                                    className = { align }
                                    column    = { column }
                                    hint
                                    key       = { column }
                                    label     = { t.columns[ column ] }
                                    onSort    = { toggle }
                                    sort      = { sort.column }
                                />
                            ) ) }
                        </tr>
                    </thead>
                    <tbody>
                        { rows.map( row => (
                            <tr key={ row.key }>
                                <td>{ row.name }</td>
                                <td className="text-right">{ row.orders }</td>
                                <td className="text-right">
                                    <Measure format={ formatTotal } hint={ row.why } value={ row.total } />
                                </td>
                                <td className="text-right">
                                    <Measure format={ formatRate } hint={ row.why } value={ row.rate } />
                                </td>
                            </tr>
                        ) ) }
                    </tbody>
                </table>
            </div>

            <Divider><RichText>{ t.measure.title }</RichText></Divider>

            <p className="text-sm text-base-content/70 max-w-2xl"><RichText>{ t.measure.text }</RichText></p>

            <ul className="flex flex-col gap-1 text-sm">
                <li>{ t.measure.figure } <Measure format={ formatTotal } value={ 42_500 } /></li>
                <li>{ t.measure.zero } <Measure format={ formatTotal } value={ 0 } /></li>
                <li>null : <Measure value={ null } /></li>
                <li>undefined : <Measure value={ undefined } /></li>
                <li>NaN : <Measure value={ NaN } /></li>
                <li>Infinity : <Measure value={ Number.POSITIVE_INFINITY } /></li>
                <li>{ t.measure.reason } <Measure hint={ t.measure.hint } value={ null } /></li>
                <li>{ t.measure.other } <Measure placeholder={ t.measure.placeholder } value={ null } /></li>
            </ul>

        </Container>
    ) ;
} ;

TableSortHeaderDemo.displayName = 'TableSortHeaderDemo' ;

export default TableSortHeaderDemo ;
