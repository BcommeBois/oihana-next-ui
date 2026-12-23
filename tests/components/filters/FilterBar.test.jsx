import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import ClearFiltersChip     from '../../../src/components/filters/ClearFiltersChip' ;
import FilterBar            from '../../../src/components/filters/FilterBar' ;
import FilterBarChips       from '../../../src/components/filters/FilterBarChips' ;
import FilterBarItem        from '../../../src/components/filters/FilterBarItem' ;
import FilterSettingsButton from '../../../src/components/filters/FilterSettingsButton' ;

import { CHOICES , MENU , PERIOD , REMOTE , TOGGLE } from '../../../src/helpers/filters/filterTypes' ;

const STATUS  = { id : 'status'  , type : CHOICES , label : 'Status'  , options : [ { id : 'draft' , name : 'Draft' } , { id : 'sent' , name : 'Sent' } ] } ;
const PERIODS = { id : 'period'  , type : PERIOD  , label : 'Period' } ;
const CLIENT  = { id : 'client'  , type : REMOTE  , label : 'Client' } ;
const STARRED = { id : 'starred' , type : TOGGLE  , label : 'Starred' } ;
const SORT    = { id : 'sort'    , type : MENU    , label : 'Sort by' , defaultValue : 'recent' , counted : false , options : [ { id : 'recent' , name : 'Newest' } , { id : 'oldest' , name : 'Oldest' } ] } ;

const render = props => renderToStaticMarkup( <FilterBar { ...props } /> ) ;

// Draws the bar, and hands its tree over.
const Probe = ( { onTree , props } ) =>
{
    const tree = FilterBar( props ) ;
    onTree( tree ) ;
    return tree ;
} ;

// The elements of the bar, whose handlers can then be called.
const elements = props =>
{
    const found = [] ;

    const visit = node =>
    {
        if ( Array.isArray( node ) )
        {
            node.forEach( visit ) ;
        }
        else if ( node?.props )
        {
            found.push( node ) ;
            visit( node.props.children ) ;
        }
    } ;

    renderToStaticMarkup( <Probe onTree={ visit } props={ props } /> ) ;

    return ( type , id ) => found.find( node => node.type === type && ( id === undefined || node.props.filter?.id === id ) ) ;
} ;

describe( 'FilterBar' , () =>
{
    test( 'a button by criterion, and no chip while nothing is applied' , () =>
    {
        const html = render( { filters : [ STATUS , PERIODS , SORT ] } ) ;

        expect( html.match( /aria-expanded="false"/g ) ).toHaveLength( 3 ) ;
        expect( html ).toContain( 'aria-label="Filters"' ) ;
        expect( html ).not.toContain( 'Remove filter' ) ;
        expect( render( { filters : [] } ) ).toBe( '' ) ;
    } ) ;

    test( 'a chip by choice, whose cross says what it removes' , () =>
    {
        const html = render( { filters : [ { ...STATUS , value : [ 'draft' , 'sent' ] } , { ...PERIODS , value : { from : '2026-12-01' } } ] } ) ;

        expect( html ).toContain( 'aria-label="Remove filter: Draft"' ) ;
        expect( html ).toContain( 'aria-label="Remove filter: Sent"' ) ;
        expect( html ).toContain( 'aria-label="Remove filter: Since Dec 1, 2026"' ) ;
    } ) ;

    test( 'clear all from two on, the sort left out' , () =>
    {
        const sort = { ...SORT , value : 'oldest' } ;

        expect( render( { filters : [ { ...STATUS , value : [ 'draft' ] } , sort ] } ) ).not.toContain( 'Clear all' ) ;
        expect( render( { filters : [ { ...STATUS , value : [ 'draft' , 'sent' ] } , sort ] } ) ).toContain( 'Clear all' ) ;
    } ) ;

    test( 'an applied criterion that is no longer available stays' , () =>
    {
        expect( render( { filters : [ PERIODS , { ...STATUS , available : false } ] } ) ).not.toContain( 'Status' ) ;

        const html = render( { filters : [ PERIODS , { ...STATUS , available : false , options : [] , value : [ 'draft' ] } ] } ) ;

        expect( html ).toContain( 'Status' ) ;
        expect( html ).toContain( 'aria-label="Remove filter: draft"' ) ;
    } ) ;

    test( 'a hidden criterion comes back once applied, and is never hidden for good' , () =>
    {
        const filters = [ STATUS , PERIODS , CLIENT , SORT ] ;
        const hidden  = [ 'client' ] ;

        expect( render( { filters , hidden , onHiddenChange : () => {} } ) ).not.toContain( 'Client' ) ;
        expect( render( { filters , hidden } ) ).toContain( 'Client' ) ;
        expect( render( { filters : [ STATUS , PERIODS , { ...CLIENT , value : { id : '42' , label : 'Acme' } } , SORT ] , hidden , onHiddenChange : () => {} } ) ).toContain( 'Client' ) ;
    } ) ;

    test( 'gives what changed, and nothing when nothing did' , () =>
    {
        const calls = [] ;
        const find  = elements( { filters : [ { ...STATUS , value : [ 'draft' ] } , { ...CLIENT , value : { id : '42' , label : 'Acme' } } , { ...SORT , value : 'oldest' } ] , onChange : changes => calls.push( changes ) } ) ;

        find( FilterBarItem , 'status' ).props.onChange( [ 'draft' , 'sent' ] ) ;
        find( FilterBarItem , 'status' ).props.onChange( [] ) ;
        find( FilterBarItem , 'sort' ).props.onChange( 'recent' ) ;

        expect( calls ).toEqual( [ { status : [ 'draft' , 'sent' ] } , { status : null } , { sort : null } ] ) ;

        find( FilterBarItem , 'status' ).props.onChange( [ 'draft' ] ) ;
        find( FilterBarItem , 'client' ).props.onChange( { id : '42' , label : 'ACME' } ) ;

        expect( calls ).toHaveLength( 3 ) ;
    } ) ;

    test( 'clears everything in one call, the sort kept' , () =>
    {
        const calls = [] ;
        const find  = elements( { filters : [ { ...STATUS , value : [ 'draft' ] } , { ...STARRED , value : true } , PERIODS , { ...SORT , value : 'oldest' } ] , onChange : changes => calls.push( changes ) } ) ;

        find( ClearFiltersChip ).props.onClick() ;

        expect( calls ).toEqual( [ { status : null , starred : null } ] ) ;
    } ) ;

    test( 'hiding applied criteria clears them, in the same call' , () =>
    {
        const calls = [] ;
        const find  = elements( { filters : [ { ...STATUS , value : [ 'draft' ] } , PERIODS , CLIENT , SORT ] , onHiddenChange : ( ...args ) => calls.push( args ) } ) ;

        find( FilterSettingsButton ).props.onApply( [ 'status' , 'client' ] , [ 'status' ] ) ;

        expect( calls ).toEqual( [ [ [ 'status' , 'client' ] , { status : null } ] ] ) ;
    } ) ;

    test( 'a toggle on by default says it is on, and is a choice once off' , () =>
    {
        const filter = { ...STARRED , defaultValue : true } ;

        expect( render( { filters : [ filter ] } ) ).toContain( 'aria-pressed="true"' ) ;
        expect( render( { filters : [ filter ] } ) ).not.toContain( 'Remove filter' ) ;
        expect( render( { filters : [ { ...filter , value : false } ] } ) ).toContain( 'aria-pressed="false"' ) ;
        expect( render( { filters : [ { ...filter , value : false } ] } ) ).toContain( 'Remove filter: Starred' ) ;
    } ) ;

    test( 'a removed chip leaves the others' , () =>
    {
        const calls = [] ;
        const find  = elements( { filters : [ { ...STATUS , value : [ 'draft' , 'sent' ] } ] , onChange : changes => calls.push( changes ) } ) ;

        find( FilterBarChips , 'status' ).props.onChange( [ 'sent' ] ) ;

        expect( calls ).toEqual( [ { status : [ 'sent' ] } ] ) ;
    } ) ;
} ) ;
