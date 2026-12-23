'use client' ;

/**
 * FilterBarStateDemo — `FilterBar` on a simple `useState`, for a list held in
 * the page : no address, no cookie, and no button to choose the criteria.
 *
 * @module demo/filters/FilterBarStateDemo
 */

import { useState } from 'react' ;

import FilterBar from '@/components/filters/FilterBar' ;

import PhotoList     from './PhotoList' ;
import photoCriteria from './photoCriteria' ;

import { findPhotos } from './photos' ;

/**
 * The criteria kept for this list.
 * @type {string[]}
 */
const KEPT = [ 'colour' , 'status' , 'sort' ] ;

const FilterBarStateDemo = () =>
{
    const [ values , setValues ] = useState( {} ) ;

    return (
        <div className="card border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title">Sans l’adresse</h2>

                <p className="text-sm text-base-content/70">La même barre avec trois filtres, gardés dans la page : recharger les oublie.</p>

                <FilterBar
                    filters  = { photoCriteria( values ).filter( filter => KEPT.includes( filter.id ) ) }
                    onChange = { changes => setValues( previous => ( { ...previous , ...changes } ) ) }
                />

                <PhotoList photos={ findPhotos( values ) } />

            </div>
        </div>
    ) ;
} ;

FilterBarStateDemo.displayName = 'FilterBarStateDemo' ;

export default FilterBarStateDemo ;
