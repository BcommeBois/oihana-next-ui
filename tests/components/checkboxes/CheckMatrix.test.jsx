import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import Checkbox    from '../../../src/components/checkboxes/Checkbox' ;
import CheckMatrix from '../../../src/components/checkboxes/CheckMatrix' ;

import { withLocale } from '../../support/locale' ;

const COLUMNS = [ { id : 'read' , label : 'Read' } , { id : 'write' , label : <b>Write</b> } ] ;
const ROWS    = [ { checked : [ 'read' ] , id : 'editors' , title : 'Editors' } , { checked : [] , id : 'guests' , title : 'Guests' } ] ;

const render = props => renderToStaticMarkup( withLocale( {} , <CheckMatrix columns={ COLUMNS } rows={ ROWS } { ...props } /> ) ) ;

const boxes = props => [ ...render( props ).matchAll( /<input[^>]*>/g ) ].map( ( [ input ] ) =>
( {
    checked  : / checked=""/.test( input ) ,
    disabled : / disabled=""/.test( input ) ,
    name     : input.match( /aria-label="([^"]*)"/ )[ 1 ] ,
} ) ) ;

// The boxes as React elements : their handler is called without a browser.
const elements = node => Array.isArray( node )
    ? node.flatMap( elements )
    : node?.type === Checkbox ? [ node ] : node?.props ? elements( node.props.children ) : [] ;

describe( 'CheckMatrix' , () =>
{
    test( 'names each box, and ticks what the rows say' , () =>
    {
        expect( boxes() ).toEqual(
        [
            { checked : true  , disabled : false , name : 'Read — Editors'  } ,
            { checked : false , disabled : false , name : 'write — Editors' } ,
            { checked : false , disabled : false , name : 'Read — Guests'   } ,
            { checked : false , disabled : false , name : 'write — Guests'  } ,
        ] ) ;

        expect( boxes( { cellLabel : ( row , column ) => `${ row.id }/${ column.id }` } )[ 0 ].name ).toBe( 'editors/read' ) ;
        expect( render().match( /<th[^>]*scope="row"/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'puts a box out of reach by its row, its column, or the host' , () =>
    {
        const disabled = props => boxes( props ).map( box => box.disabled ) ;

        expect( disabled( { rows : [ { ...ROWS[ 0 ] , busy : true } , ROWS[ 1 ] ] } ) ).toEqual( [ true , true , false , false ] ) ;
        expect( disabled( { columns : [ { ...COLUMNS[ 0 ] , disabled : true } , COLUMNS[ 1 ] ] } ) ).toEqual( [ true , false , true , false ] ) ;
        expect( disabled( { isDisabled : ( ...[ , , checked ] ) => checked } ) ).toEqual( [ true , false , false , false ] ) ;
    } ) ;

    test( 'asks for the other state, and ticks nothing by itself' , () =>
    {
        const asked = [] ;

        const tree = CheckMatrix( { columns : COLUMNS , onToggle : ( row , column , next ) => asked.push( [ row.id , column.id , next ] ) , rows : ROWS } ) ;

        for ( const box of elements( tree ) )
        {
            box.props.onChange() ;
        }

        expect( asked ).toEqual( [ [ 'editors' , 'read' , false ] , [ 'editors' , 'write' , true ] , [ 'guests' , 'read' , true ] , [ 'guests' , 'write' , true ] ] ) ;
    } ) ;

    test( 'says that there is no row' , () =>
    {
        const html = render( { empty : 'No team.' , rows : [] } ) ;

        expect( html ).toContain( 'colSpan="3">No team.</td>' ) ;
        expect( html ).toContain( '<thead class="sr-only">' ) ;
    } ) ;
} ) ;
