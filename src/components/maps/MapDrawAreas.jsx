'use client' ;

/**
 * The area of each shape of a drawing, written in its middle.
 *
 * It is what `showArea` adds to {@link module:components/maps/MapDraw}. The labels let
 * the pointer through : the shape under them is still taken, moved and resized.
 *
 * @module components/maps/MapDrawAreas
 */

import { useEffect , useState } from 'react' ;

import { centreOf , fromDrawFeature } from '../../helpers/geo/fromDrawing' ;
import isCrossed       from '../../helpers/geo/isCrossed' ;
import measureShape    from '../../helpers/geo/measureShape' ;
import formatArea      from '../../helpers/numbers/formatArea' ;
import useNumberFormat from '../../hooks/useNumberFormat' ;

import { useMapInstance } from './context' ;

import { Marker } from './engine' ;

import { placeAgain } from './labelArranger' ;

/**
 * The areas of a drawing, a shape still being drawn included.
 *
 * @param {Object[]} features - What Terra Draw holds : the shapes, and the handles of the selected one.
 * @returns {Array<{ area : number , id : string|number , latitude : number , longitude : number }>} Without the shapes whose sides cross.
 */
export const readAreas = features => features.flatMap( feature =>
{
    const area = measureShape( fromDrawFeature( feature ) ) ;

    if ( !( area > 0 ) )
    {
        return [] ;
    }

    const ring = feature.geometry.coordinates[ 0 ] ;

    if ( isCrossed( ring.map( ( [ longitude , latitude ] ) => ( { latitude , longitude } ) ) ) )
    {
        return [] ;
    }

    const [ longitude , latitude ] = centreOf( ring ) ;

    return [ { area , id : feature.id , latitude , longitude } ] ;
} ) ;

/**
 * @param {Object} props
 * @param {Object} props.draw - The Terra Draw instance, started.
 */
const MapDrawAreas = ( { draw } ) =>
{
    const map = useMapInstance() ;

    const { locale } = useNumberFormat() ;

    const [ areas , setAreas ] = useState( [] ) ;

    useEffect( () =>
    {
        const read = () => setAreas( readAreas( draw.getSnapshot() ) ) ;

        read() ;
        draw.on( 'change' , read ) ;

        return () => draw.off( 'change' , read ) ;
    }
    , [ draw ] ) ;

    // The names around them make room.
    // biome-ignore lint/correctness/useExhaustiveDependencies: these say that one has moved.
    useEffect( () => { placeAgain( map ) ; } , [ areas , map ] ) ;

    return areas.map( ( { area , id , latitude , longitude } ) => (
        <Marker className="pointer-events-none" key={ id } latitude={ latitude } longitude={ longitude }>
            <span className="whitespace-nowrap rounded-full bg-base-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-base-content shadow-md">
                { formatArea( area , locale ) }
            </span>
        </Marker>
    ) ) ;
} ;

MapDrawAreas.displayName = 'MapDrawAreas' ;

export default MapDrawAreas ;
