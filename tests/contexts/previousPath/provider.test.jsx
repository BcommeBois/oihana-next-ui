import '../../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import PreviousPathProvider from '../../../src/contexts/previousPath/provider' ;
import usePreviousPath      from '../../../src/contexts/previousPath/usePreviousPath' ;

import { openNext } from '../../support/nextRoot' ;

let tab ;

afterEach( () => tab?.close() ) ;

const Reader = ( { onRead } ) =>
{
    onRead( usePreviousPath() ) ;
    return null ;
} ;

/** A tab on `start`, and what a page of it reads. */
const open = async ( start , { basePath , late , ...props } = {} ) =>
{
    const page = { draws : 0 } ;

    const onRead = path =>
    {
        page.path   = path ;
        page.draws += 1 ;
    } ;

    tab = await openNext( <PreviousPathProvider { ...props }><Reader onRead={ onRead } /></PreviousPathProvider> , start , { basePath , late } ) ;

    return page ;
} ;

describe( 'the page that was left' , () =>
{
    test( 'nothing on a fresh entry' , async () =>
    {
        const page = await open( '/articles' ) ;

        expect( page.path.previousUrl ).toBeNull() ;
        expect( page.path.trail ).toEqual( [] ) ;
    } ) ;

    test( 'the query it was opened with' , async () =>
    {
        const page = await open( '/articles?offset=48' ) ;

        await tab.go( '/articles/12' ) ;

        expect( page.path.previousUrl ).toBe( '/articles?offset=48' ) ;
    } ) ;

    test( 'the query that changed alone, and its last value' , async () =>
    {
        const page = await open( '/articles' ) ;

        await tab.go( '/articles?offset=48' ) ;
        await tab.go( '/articles?search=comm' ) ;
        await tab.go( '/articles/12' ) ;

        expect( page.path.previousUrl ).toBe( '/articles?search=comm' ) ;
    } ) ;

    test( 'a query taken away is not remembered' , async () =>
    {
        const page = await open( '/articles?search=comm' ) ;

        await tab.go( '/articles' ) ;
        await tab.go( '/articles/12' ) ;

        expect( page.path.previousUrl ).toBe( '/articles' ) ;
    } ) ;

    test( 'the path and the query that change together' , async () =>
    {
        const page = await open( '/articles?offset=48' ) ;

        await tab.go( '/team?tab=all' ) ;
        expect( page.path.previousUrl ).toBe( '/articles?offset=48' ) ;

        await tab.go( '/articles/12' ) ;
        expect( page.path.previousUrl ).toBe( '/team?tab=all' ) ;
    } ) ;

    test( 'in an application served under a path, it is written as a link takes it' , async () =>
    {
        const page = await open( '/articles?offset=48' , { basePath : '/docs' , trailLimit : 20 } ) ;

        await tab.go( '/articles/12' ) ;

        expect( page.path.previousUrl ).toBe( '/articles?offset=48' ) ;
        expect( page.path.trail ).toEqual( [ '/articles?offset=48' , '/articles/12' ] ) ;
    } ) ;

    test( 'a query that changes draws nothing again, without a trail' , async () =>
    {
        const page = await open( '/articles' ) ;

        const { draws } = page ;

        await tab.go( '/articles?offset=48' ) ;

        expect( page.draws ).toBe( draws ) ;
    } ) ;
} ) ;

describe( 'the trail' , () =>
{
    test( 'holds each page as it was last seen' , async () =>
    {
        const page = await open( '/articles' , { trailLimit : 20 } ) ;

        await tab.go( '/articles?offset=48' ) ;
        expect( page.path.trail ).toEqual( [ '/articles?offset=48' ] ) ;

        await tab.go( '/articles/12' ) ;
        expect( page.path.trail ).toEqual( [ '/articles?offset=48' , '/articles/12' ] ) ;
        expect( page.path.previousUrl ).toBe( '/articles?offset=48' ) ;
    } ) ;

    test.each( [ [ 'before' , false ] , [ 'after' , true ] ] )( 'the browser’s back button cuts it, for a provider that comes %s the router' , async ( _ , late ) =>
    {
        const page = await open( '/articles?offset=48' , { late , trailLimit : 20 } ) ;

        await tab.go( '/articles/12' ) ;
        await tab.go( '/articles?offset=48' , { pop : true } ) ;

        expect( page.path.trail ).toEqual( [ '/articles?offset=48' ] ) ;
        expect( page.path.previousUrl ).toBe( '/articles/12' ) ;
    } ) ;

    test( 'a return that only changes the query leaves the next link a step forward' , async () =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles' ) ;
        await tab.go( '/articles?offset=48' ) ;
        await tab.go( '/articles' , { pop : true } ) ;
        await tab.go( '/home' ) ;

        expect( page.path.trail ).toEqual( [ '/home' , '/articles' , '/home' ] ) ;
    } ) ;

    test( 'a link followed before the page of a return has come is a step forward' , async () =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles' ) ;
        await tab.go( '/team' ) ;
        await tab.go( '/articles' , { lost : true , pop : true } ) ;
        await tab.go( '/home' ) ;

        expect( page.path.trail ).toEqual( [ '/home' , '/articles' , '/team' , '/home' ] ) ;
    } ) ;

    test.each( [ '/articles?tab=all' , '/home' ] )( 'a page of a return that leads further by itself, to %s, still cuts it' , async address =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles' ) ;
        await tab.go( '/team' ) ;
        await tab.go( '/articles' , { lost : true , pop : true } ) ;
        await tab.go( address , { alone : true } ) ;

        expect( page.path.trail ).toEqual( address === '/home' ? [ '/home' ] : [ '/home' , address ] ) ;
    } ) ;

    test( 'a return whose page comes after a click elsewhere cuts it too' , async () =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles' ) ;
        await tab.go( '/home' , { lost : true , pop : true } ) ;
        await tab.go( '/home' ) ;

        expect( page.path.trail ).toEqual( [ '/home' ] ) ;
    } ) ;

    test( 'a return between two ways to write a query leaves the next link a step forward' , async () =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles?search=a+b' ) ;
        await tab.go( '/articles?search=a%20b' ) ;
        await tab.go( '/articles?search=a+b' , { pop : true } ) ;
        await tab.go( '/home' ) ;

        expect( page.path.trail.length ).toBe( 3 ) ;
        expect( page.path.trail.at( -1 ) ).toBe( '/home' ) ;
    } ) ;

    test( 'a link to an anchor of the page leaves the next link a step forward' , async () =>
    {
        const page = await open( '/home' , { trailLimit : 20 } ) ;

        await tab.go( '/articles' ) ;
        await tab.anchor() ;
        await tab.go( '/home' ) ;

        expect( page.path.trail ).toEqual( [ '/home' , '/articles' , '/home' ] ) ;
    } ) ;
} ) ;
