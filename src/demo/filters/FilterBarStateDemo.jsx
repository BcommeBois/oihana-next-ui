'use client' ;

/**
 * FilterBarStateDemo — `FilterBar` on a simple `useState`, for a list held in
 * the page : no address, no cookie, and no button to choose the criteria.
 *
 * @module demo/filters/FilterBarStateDemo
 */

import { useState } from 'react' ;

import FilterBar from '@/components/filters/FilterBar' ;

import useI18n from '@/contexts/locale/useI18n' ;

import PhotoList     from './PhotoList' ;
import photoCriteria from './photoCriteria' ;

import { findPhotos } from './photos' ;

/**
 * The criteria kept for this list.
 * @type {string[]}
 */
const KEPT = [ 'theme' , 'colour' , 'status' , 'sort' ] ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.filters.barState'] - Dot notation path to the demo locale.
 * @param {string} [props.photosPath='demo.filters.photos'] - Dot notation path to the locale of the library.
 */
const FilterBarStateDemo = ( { path = 'demo.filters.barState' , photosPath = 'demo.filters.photos' } ) =>
{
    const { text , title } = useI18n( path ) ;

    const texts = useI18n( photosPath ) ;

    const [ values , setValues ] = useState( {} ) ;

    return (
        <div className="card border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title">{ title }</h2>

                <p className="text-sm text-base-content/70">{ text }</p>

                <FilterBar
                    filters  = { photoCriteria( values , texts ).filter( filter => KEPT.includes( filter.id ) ) }
                    onChange = { changes => setValues( previous => ( { ...previous , ...changes } ) ) }
                />

                <PhotoList photos={ findPhotos( values , texts ) } />

            </div>
        </div>
    ) ;
} ;

FilterBarStateDemo.displayName = 'FilterBarStateDemo' ;

export default FilterBarStateDemo ;
