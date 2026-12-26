import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import MapMarker     from '../../../src/components/maps/MapMarker' ;
import MapMarkerList from '../../../src/components/maps/MapMarkerList' ;

const SRC  = '/icons/house.svg' ;
const TEAL = '#0D9488' ;

// Draws the pin alone : the engine's `Marker` around it needs a map.
const Pin = props => MapMarker( { latitude : 48.85 , longitude : 2.35 , ...props } ).props.children ;

const pin = props => renderToStaticMarkup( <Pin { ...props } /> ) ;

const row = props => renderToStaticMarkup( <MapMarkerList items={ [ { id : 'a' , latitude : 48.85 , longitude : 2.35 } ] } markerProps={ () => props } /> ) ;

describe( 'an icon given by its address' , () =>
{
    test( 'replaces the icon of the marker, in the ink of a drawing' , () =>
    {
        for ( const draw of [ pin , row ] )
        {
            const html = draw( { background : TEAL , iconSrc : SRC } ) ;

            expect( html ).toContain( 'mask:url(' ) ;
            expect( html ).toContain( ';color:#ffffff' ) ;
            expect( html ).not.toContain( '<svg' ) ;
        }
    } ) ;

    test( 'follows the text of a theme colour' , () =>
    {
        for ( const draw of [ pin , row ] )
        {
            const html = draw( { color : 'error' , iconSrc : SRC } ) ;

            expect( html ).toContain( 'text-error-content' ) ;
            expect( html ).not.toContain( 'color:#' ) ;
        }
    } ) ;

    test( 'leaves the other markers as they were' , () =>
    {
        for ( const draw of [ pin , row ] )
        {
            expect( draw( { background : TEAL } ) ).toContain( `background:${ TEAL };color:#000000` ) ;
            expect( draw( { background : TEAL } ) ).toContain( '<svg' ) ;
            expect( draw( { children : 7 , iconSrc : SRC } ) ).toContain( '>7<' ) ;
            expect( draw( { children : 7 , iconSrc : SRC } ) ).not.toContain( 'mask:url(' ) ;
            expect( draw( { iconSrc : null } ) ).toContain( '<svg' ) ;
        }

        expect( pin( { iconSrc : SRC , showIcon : false } ) ).not.toContain( 'mask:url(' ) ;
    } ) ;
} ) ;
