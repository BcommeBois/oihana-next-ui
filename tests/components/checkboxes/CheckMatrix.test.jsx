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

    test( 'puts the names above the boxes in a narrow frame, the sooner the more columns' , () =>
    {
        const table = count => render( { columns : Array.from( { length : count } , ( _ , i ) => ( { id : `c${ i }` , label : `C${ i }` } ) ) } ).match( /<table[^>]*>/ )[ 0 ] ;

        expect( [ 1 , 2 , 3 , 4 , 5 , 9 ].map( count => table( count ).match( /(@max-\w+):table-fixed/ )[ 1 ] ) )
            .toEqual( [ '@max-sm' , '@max-sm' , '@max-lg' , '@max-lg' , '@max-2xl' , '@max-2xl' ] ) ;

        expect( table( 4 ) ).toContain( 'min-width:14rem' ) ;
        expect( render() ).toContain( '<div class="@container overflow-x-auto">' ) ;
    } ) ;

    test( 'keeps the parts of a table at every width' , () =>
    {
        const html = render() ;

        expect( html.match( /<(table|thead|tbody|tr|th|td)\b[^>]*>/g ).filter( tag => /[\s":](block|flex|grid|contents|hidden)[\s"]/.test( tag ) ) ).toEqual( [] ) ;
        expect( html.match( /scope="col"/g ) ).toHaveLength( 3 ) ;
        expect( html.match( /scope="row"/g ) ).toHaveLength( 2 ) ;
    } ) ;

    test( 'says that there is no row' , () =>
    {
        const html = render( { empty : 'No team.' , rows : [] } ) ;

        expect( html ).toContain( 'colSpan="3">No team.</td>' ) ;
        expect( html ).toContain( '<thead class="sr-only">' ) ;
    } ) ;
} ) ;
