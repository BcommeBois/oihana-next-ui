import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import MapDrawAreas from '../../../src/components/maps/MapDrawAreas' ;

import { runHook } from '../../support/hook' ;

const square = size => (
{
    geometry   : { coordinates : [ [ [ 0 , 0 ] , [ size , 0 ] , [ size , size ] , [ 0 , size ] , [ 0 , 0 ] ] ] , type : 'Polygon' } ,
    id         : 'a' ,
    properties : { mode : 'rectangle' } ,
    type       : 'Feature' ,
} ) ;

describe( 'MapDrawAreas' , () =>
{
    test( 'writes the area of what is there, follows the drawing, and stops with it' , () =>
    {
        let features  = [ square( 1 ) ] ;
        let listeners = [] ;

        const draw =
        {
            getSnapshot : () => features ,
            off         : ( _ , run ) => { listeners = listeners.filter( known => known !== run ) ; } ,
            on          : ( _ , run ) => { listeners = [ ...listeners , run ] ; } ,
        } ;

        const view = runHook( () => MapDrawAreas( { draw } ) ) ;
        const read = () => view.current.map( label => label.props.children.props.children ) ;

        expect( read() ).toHaveLength( 1 ) ;
        expect( read()[ 0 ] ).toMatch( /^12,3\d\d km²$/ ) ;

        features = [ square( 0.001 ) ] ;
        for ( const run of listeners ) { run() ; }
        expect( read()[ 0 ] ).toMatch( /^1\.2\d ha$/ ) ;
        expect( view.current[ 0 ].props.className ).toBe( 'pointer-events-none' ) ;

        view.unmount() ;
        expect( listeners ).toEqual( [] ) ;
    } ) ;
} ) ;
