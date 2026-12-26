'use client' ;

/**
 * FilterBarDemo — `FilterBar` with a criterion of each type, whose values live
 * in the address : `useFilterParams` writes them, the page reads them back.
 *
 * Each gesture is one step for the « back » button, « clear all » included.
 * The first button chooses the criteria to show ; hiding an applied one clears
 * it.
 *
 * @module demo/filters/FilterBarDemo
 */

import { useState } from 'react' ;

import { useSearchParams } from 'next/navigation' ;

import FilterBar from '@/components/filters/FilterBar' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useFilterParams from '@/hooks/useFilterParams' ;

import PhotoList from './PhotoList' ;

import photoCriteria , { PHOTO_CRITERIA } from './photoCriteria' ;

import { AUTHORS , findPhotos } from './photos' ;

/**
 * Between the two ends of a period, and of a range.
 * @type {string}
 */
const BETWEEN = '..' ;

/**
 * Between the ids of a list.
 * @type {string}
 */
const COMMA = ',' ;

/**
 * The value of a toggle that is on.
 * @type {string}
 */
const ON = '1' ;

/**
 * Keeps the parameters apart from those of the other demos of the page.
 * @type {string}
 */
const PREFIX = 'photo-' ;

const number = text => ( text === '' || Number.isNaN( Number( text ) ) ? null : Number( text ) ) ;

/**
 * A list of ids.
 * @type {{ read : Function , write : Function }}
 */
const LIST = { read : text => text.split( COMMA ) , write : ids => ids.join( COMMA ) } ;

/**
 * How each criterion is written in the address, and read from it. A criterion
 * that is a plain text needs neither.
 * @type {Object<string, { read : Function , write : Function }>}
 */
const CODECS =
{
    author    : { read : id => ( { id , label : AUTHORS.find( author => author._key === id )?.name } ) , write : ( { id } ) => id } ,
    favourite : { read : text => text === ON , write : () => ON } ,
    period    :
    {
        read : text =>
        {
            const [ from , to ] = text.split( BETWEEN ) ;
            return { from : from || null , to : to || null } ;
        } ,
        write : ( { from , to } ) => `${ from ?? '' }${ BETWEEN }${ to ?? '' }` ,
    } ,
    rating : { read : number , write : String } ,
    size   :
    {
        read : text =>
        {
            const [ min = '' , max = '' ] = text.split( BETWEEN ) ;
            return { width : { min : number( min ) , max : number( max ) } } ;
        } ,
        write : ( { width } ) => `${ width.min ?? '' }${ BETWEEN }${ width.max ?? '' }` ,
    } ,
    status : LIST ,
    theme  : LIST ,
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.filters.bar'] - Dot notation path to the demo locale.
 * @param {string} [props.photosPath='demo.filters.photos'] - Dot notation path to the locale of the library.
 */
const FilterBarDemo = ( { path = 'demo.filters.bar' , photosPath = 'demo.filters.photos' } ) =>
{
    const { text , title } = useI18n( path ) ;

    const texts = useI18n( photosPath ) ;

    const searchParams = useSearchParams() ;

    const { pushParams } = useFilterParams() ;

    const [ hidden , setHidden ] = useState( [] ) ;

    const values = Object.fromEntries( PHOTO_CRITERIA.map( id =>
    {
        const written = searchParams.get( `${ PREFIX }${ id }` ) ;
        return [ id , written ? ( CODECS[ id ]?.read( written ) ?? written ) : null ] ;
    } ) ) ;

    const change = ( changes ) =>
    {
        const entries = Object.entries( changes ).map( ( [ id , value ] ) => (
        {
            name  : `${ PREFIX }${ id }` ,
            value : value === null ? null : ( CODECS[ id ]?.write( value ) ?? value ) ,
        } ) ) ;

        if ( entries.length > 0 )
        {
            pushParams( entries ) ;
        }
    } ;

    return (
        <div className="card border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title">{ title }</h2>

                <p className="text-sm text-base-content/70">
                    { text }
                </p>

                <FilterBar
                    filters        = { photoCriteria( values , texts ) }
                    hidden         = { hidden }
                    onChange       = { change }
                    onHiddenChange = { ( ids , changes ) =>
                    {
                        setHidden( ids ) ;
                        change( changes ) ;
                    } }
                />

                <PhotoList photos={ findPhotos( values , texts ) } />

                <code className="break-all rounded-box bg-base-200 p-2 text-xs">{ `?${ searchParams.toString() }` }</code>

            </div>
        </div>
    ) ;
} ;

FilterBarDemo.displayName = 'FilterBarDemo' ;

export default FilterBarDemo ;
