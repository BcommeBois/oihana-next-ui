'use client' ;

/**
 * The name beside a marker. Drawn by `MapMarker`, from its `label`.
 *
 * @module components/maps/MapMarkerLabel
 */

import { useCallback , useEffect , useRef } from 'react' ;

import useDisplay from '../../contexts/display/useDisplay' ;

import { getMapMarkerLabelClassNames } from '../../themes/components/map' ;

import { useMapInstance } from './context' ;

import holdLabel from './labelArranger' ;

/**
 * It is hidden until it has been placed. The marker already says its name aloud,
 * so this one is for the eye and the pointer only.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The name.
 * @param {Function} [props.clickRef] - The ref of the marker's click, when it has one.
 * @param {number} props.latitude - Where the marker is.
 * @param {number} props.longitude - Where the marker is.
 * @param {number} [props.order=0] - The lowest is served first.
 */
const MapMarkerLabel = ( { children , clickRef , latitude , longitude , order = 0 } ) =>
{
    const map = useMapInstance() ;

    const holder = useRef( null ) ;

    const hold = useCallback( node =>
    {
        holder.current = node ;

        const release = clickRef?.( node ) ;

        return () =>
        {
            holder.current = null ;
            release?.() ;
        } ;
    }
    , [ clickRef ] ) ;

    const { isReadable , isSpaced , scale } = useDisplay() ;

    // A marker that moves, a name that changes or grows, is placed again.
    // biome-ignore lint/correctness/useExhaustiveDependencies: these change what is measured.
    useEffect( () => map && holder.current ? holdLabel( map , holder.current , order ) : undefined , [ children , isReadable , isSpaced , latitude , longitude , map , order , scale ] ) ;

    return (
        <span aria-hidden="true" className={ getMapMarkerLabelClassNames( { interactive : !!clickRef } ) } ref={ hold }>
            { children }
        </span>
    ) ;
} ;

MapMarkerLabel.displayName = 'MapMarkerLabel' ;

export default MapMarkerLabel ;
