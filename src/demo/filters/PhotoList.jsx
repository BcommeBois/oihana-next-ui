'use client' ;

/**
 * PhotoList — the photos left by the filters of a demo.
 *
 * @module demo/filters/PhotoList
 */

import { MdStar } from 'react-icons/md' ;

import useDateFormat from '@/hooks/useDateFormat' ;

import { AUTHORS , COLOURS , PHOTOS , STATUSES } from './photos' ;

const nameOf = ( list , id ) => list.find( item => item.id === id )?.name ?? id ;

/**
 * @param {Object}   props
 * @param {Object[]} props.photos - The photos to list.
 */
const PhotoList = ( { photos } ) =>
{
    const { formatDate } = useDateFormat() ;

    return (
        <div className="flex flex-col gap-2">
            <p aria-live="polite" className="text-sm text-base-content/70">{ `${ photos.length } sur ${ PHOTOS.length } photos` }</p>
            <ul className="max-h-72 divide-y divide-base-300 overflow-y-auto rounded-box border border-base-300">
                { photos.map( photo => (
                    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-2 text-sm" key={ photo.id }>
                        <span className="min-w-28 font-medium">{ photo.name }</span>
                        { photo.favourite && <MdStar aria-label="Favori" className="text-warning" size={ 16 } /> }
                        <span className="text-xs text-base-content/60">
                            { [
                                AUTHORS.find( author => author._key === photo.author )?.name ,
                                formatDate( photo.day , { pattern : 'll' } ) ,
                                nameOf( COLOURS , photo.colour ) ,
                                nameOf( STATUSES , photo.status ) ,
                                `${ photo.width } px` ,
                                `${ photo.rating }/5` ,
                            ].join( ' · ' ) }
                        </span>
                    </li>
                ) ) }
                { photos.length === 0 && <li className="px-3 py-6 text-center text-sm text-base-content/60">Aucune photo.</li> }
            </ul>
        </div>
    ) ;
} ;

PhotoList.displayName = 'PhotoList' ;

export default PhotoList ;
