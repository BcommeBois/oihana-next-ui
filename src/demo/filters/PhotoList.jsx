'use client' ;

/**
 * PhotoList — the photos left by the filters of a demo.
 *
 * @module demo/filters/PhotoList
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdStar } from 'react-icons/md' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useDateFormat from '@/hooks/useDateFormat' ;

import { AUTHORS , PHOTOS , namePhoto } from './photos' ;

/**
 * @param {Object}   props
 * @param {string}   [props.path='demo.filters.photos'] - Dot notation path to the locale of the library.
 * @param {Object[]} props.photos - The photos to list.
 */
const PhotoList = ( { path = 'demo.filters.photos' , photos } ) =>
{
    const texts = useI18n( path ) ;

    const { formatDate } = useDateFormat() ;

    return (
        <div className="flex flex-col gap-2">
            <p aria-live="polite" className="text-sm text-base-content/70">{ format( texts.count , photos.length , PHOTOS.length ) }</p>
            <ul className="max-h-72 divide-y divide-base-300 overflow-y-auto rounded-box border border-base-300">
                { photos.map( photo => (
                    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-sm" key={ photo.id }>
                        <span className="min-w-28 font-medium">{ namePhoto( photo , texts ) }</span>
                        { photo.favourite && <MdStar aria-label={ texts.favourite } className="text-warning" size={ 16 } /> }
                        <span className="text-xs text-base-content/60">
                            { [
                                AUTHORS.find( author => author._key === photo.author )?.name ,
                                formatDate( photo.day , { pattern : 'll' } ) ,
                                texts.themes[ photo.theme ] ,
                                texts.colours[ photo.colour ] ,
                                texts.statuses[ photo.status ] ,
                                `${ photo.width } px` ,
                                `${ photo.rating }/5` ,
                            ].join( ' · ' ) }
                        </span>
                    </li>
                ) ) }
                { photos.length === 0 && <li className="px-3 py-6 text-center text-sm text-base-content/60">{ texts.empty }</li> }
            </ul>
        </div>
    ) ;
} ;

PhotoList.displayName = 'PhotoList' ;

export default PhotoList ;
