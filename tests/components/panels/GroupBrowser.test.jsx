import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { findElement , runHook } from '../../support/hook' ;

import GroupBrowser from '../../../src/components/panels/GroupBrowser' ;

const SECTIONS =
[
    { id : 'one' , label : 'First' , groups : [ { count : 4 , id : 'a' , label : 'Alpha' } , { count : 0 , id : 'b' , label : 'Beta' } ] } ,
    { id : 'two' , groups : [ { count : '3/12' , id : 'c' , label : 'Gamma' } ] } ,
] ;

const render = props => renderToStaticMarkup
(
    <GroupBrowser sections={ SECTIONS } { ...props }>{ id => <p>{ `shown:${ id }` }</p> }</GroupBrowser>
) ;

/** The ids of the groups marked as the current one. */
const current = html => [ ...html.matchAll( /<button([^>]*)>/g ) ]
    .filter( ( [ , tag ] ) => tag.includes( 'aria-current="true"' ) )
    .map( ( [ , tag ] ) => tag.match( /data-group="([^"]*)"/ )[ 1 ] ) ;

/** Whether the list, then the content, are left out of a phone. */
const hidden = html =>
[
    html.match( /<nav[^>]*class="([^"]*)"/ )[ 1 ].includes( 'max-md:hidden' ) ,
    html.slice( html.indexOf( '</nav>' ) ).match( /<div class="([^"]*)"/ )[ 1 ].includes( 'max-md:hidden' ) ,
] ;

describe( 'GroupBrowser' , () =>
{
    test( 'without a choice, shows the first group, and the list on a phone' , () =>
    {
        const html = render( { value : null } ) ;

        expect( html ).toContain( 'shown:a' ) ;
        expect( current( html ) ).toEqual( [ 'a' ] ) ;
        expect( hidden( html ) ).toEqual( [ false , true ] ) ;
    } ) ;

    test( 'shows the group chosen, in the place of the list on a phone' , () =>
    {
        const html = render( { value : 'c' } ) ;

        expect( html ).toContain( 'shown:c' ) ;
        expect( current( html ) ).toEqual( [ 'c' ] ) ;
        expect( hidden( html ) ).toEqual( [ true , false ] ) ;
    } ) ;

    test( 'a group that is not there is no choice' , () =>
    {
        const html = render( { value : 'gone' } ) ;

        expect( html ).toContain( 'shown:a' ) ;
        expect( hidden( html ) ).toEqual( [ false , true ] ) ;
    } ) ;

    test( 'a search marks no group and shows the content at once' , () =>
    {
        const html = render( { searching : true , value : 'c' } ) ;

        expect( html ).toContain( 'shown:null' ) ;
        expect( current( html ) ).toEqual( [] ) ;
        expect( hidden( html ) ).toEqual( [ true , false ] ) ;
        expect( html ).not.toContain( 'All the groups' ) ;
    } ) ;

    test( 'says the counts, a zero and a text included' , () =>
    {
        const html = render() ;

        expect( html ).toContain( '>4</span>' ) ;
        expect( html ).toContain( '>0</span>' ) ;
        expect( html ).toContain( '>3/12</span>' ) ;
    } ) ;

    test( 'names the list, and each titled section' , () =>
    {
        const html = render( { label : 'Settings' } ) ;

        expect( html ).toContain( '<nav aria-label="Settings"' ) ;

        const id = html.match( /<ul aria-labelledby="([^"]*)"/ )[ 1 ] ;

        expect( html ).toContain( `id="${ id }">First</p>` ) ;
        expect( html.match( /aria-labelledby/g ) ).toHaveLength( 1 ) ;
    } ) ;

    test( 'holds without any group' , () =>
    {
        expect( render( { sections : [] } ) ).toContain( 'shown:null' ) ;
        expect( render( { sections : undefined } ) ).toContain( 'shown:null' ) ;
    } ) ;

    test( 'tells the choice and the way back ; the group already shown tells nothing, unless a search hid it' , () =>
    {
        const told = [] ;

        const tree = props => runHook( () => GroupBrowser( { children : null , onChange : id => told.push( id ) , sections : SECTIONS , value : 'a' , ...props } ) ).current ;

        const press = ( element , match ) => findElement( element , node => node?.type === 'button' && match( node.props ) ).props.onClick() ;

        press( tree() , props => props[ 'data-group' ] === 'c' ) ;
        press( tree() , props => props[ 'data-group' ] === 'a' ) ;
        press( tree( { searching : true } ) , props => props[ 'data-group' ] === 'a' ) ;
        press( tree() , props => props[ 'data-group' ] === undefined ) ;

        expect( told ).toEqual( [ 'c' , 'a' , null ] ) ;
    } ) ;
} ) ;
