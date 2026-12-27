import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import assignment from '../../src/@locale/components/assignment' ;
import scanList   from '../../src/@locale/components/scanList' ;

import AssignmentList from '../../src/components/assignments/AssignmentList' ;
import ScanList       from '../../src/components/lists/ScanList' ;

import { withLocale } from '../support/locale' ;

const draw = ( tree , components = {} ) => renderToStaticMarkup( withLocale( { components } , tree ) ) ;

const lines = ( ...counts ) => counts.map( ( count , at ) => ( { at , code : `C${ at }` , count } ) ) ;

describe( 'the counts of a label' , () =>
{
    test( 'ScanList : each count has its own plural' , () =>
    {
        const components = { scanList : scanList.en } ;

        expect( draw( <ScanList value={ lines( 1 ) } /> , components ) ).toContain( '>1 code, 1 reading<' ) ;
        expect( draw( <ScanList value={ lines( 3 ) } /> , components ) ).toContain( '>1 code, 3 readings<' ) ;
        expect( draw( <ScanList value={ lines( 1 , 1 ) } /> , components ) ).toContain( '>2 codes, 2 readings<' ) ;
        expect( draw( <ScanList value={ lines( 1 , 1 ) } /> ) ).toContain( '>2 codes, 2 readings<' ) ;
    } ) ;

    test( 'ScanList : a whole sentence of the host is used as before' , () =>
        expect( draw( <ScanList value={ lines( 2 , 1 ) } /> , { scanList : { ...scanList.en , total : '{0} / {1}' } } ) ).toContain( '>2 / 3<' ) ) ;

    test( 'AssignmentList : by plural form, or one text' , () =>
    {
        const list = count => <AssignmentList items={ lines( ...Array( count ).fill( 1 ) ).map( ( { code } ) => ( { id : code } ) ) } renderRow={ ( { id } ) => id } title="Tags" /> ;

        const forms = { assignment : { list : { count : assignment.fr.list.count } } } ;

        expect( draw( list( 1 ) , forms ) ).toContain( '1 assigné<' ) ;
        expect( draw( list( 2 ) , forms ) ).toContain( '2 assignés<' ) ;
        expect( draw( list( 2 ) , { assignment : { list : { count : '{0} tag(s)' } } } ) ).toContain( '2 tag(s)<' ) ;
        expect( draw( list( 2 ) ) ).toContain( '2 assigned<' ) ;
    } ) ;
} ) ;
