import '../support/react' ;

import { afterEach , describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import FrameSlider       from '../../src/components/media/framePicker/FrameSlider' ;
import ProposedFrames    from '../../src/components/media/framePicker/ProposedFrames' ;
import standIn           from '../../src/components/media/framePicker/standIn' ;
import useFrameChoice    from '../../src/components/media/framePicker/useFrameChoice' ;
import useProposedFrames from '../../src/components/media/framePicker/useProposedFrames' ;
import videoFramePicker  from '../../src/@locale/components/videoFramePicker' ;

import VideoFramePicker , { VIDEO_FRAME_STATUS } from '../../src/components/media/VideoFramePicker' ;

import { framePage }             from '../support/frames' ;
import { findElement , runHook } from '../support/hook' ;
import { withLocale }            from '../support/locale' ;

const { CAPTURING , LOADING , READY , UNREADABLE } = VIDEO_FRAME_STATUS ;

const labels = videoFramePicker.en ;

const film = new File( [ 'x' ] , 'harbour.mp4' , { type : 'video/mp4' } ) ;

const { document : page } = globalThis ;

const pause = ( delay = 30 ) => new Promise( resolve => setTimeout( resolve , delay ) ) ;

/** The hook of the choice, with all it said to the host, in order. */
const choice = async ( options = {} , pageOptions ) =>
{
    globalThis.document = framePage( pageOptions ) ;

    const { videos } = globalThis.document ;

    const said = [] ;
    const host = { current : { append : () => {} } } ;

    const hook = runHook( () => useFrameChoice(
    {
        count    : 4 ,
        host ,
        name     : 'harbour.mp4' ,
        onChange : value => said.push( value ) ,
        onStatus : value => said.push( value ) ,
        size     : 1280 ,
        source   : film ,
        timeout  : 500 ,
        ...options ,
    } ) , new Map() , { batched : true } ) ;

    await pause() ;

    return { hook , said , videos } ;
} ;

afterEach( () =>
{
    globalThis.document = page ;
} ) ;

describe( 'the choice of an image' , () =>
{
    test( 'nothing is chosen at first : it opens on the first proposed image that is not black' , async () =>
    {
        const { hook , said } = await choice( {} , { dark : time => time < 10 } ) ;

        expect( said ).toEqual( [ LOADING , READY ] ) ;
        expect( hook.current ).toMatchObject( { chosen : null , duration : 60 , position : 22.5 , status : READY , times : [ 7.5 , 22.5 , 37.5 , 52.5 ] } ) ;
    } ) ;

    test( 'opened again at an instant : shown as chosen, without a call' , async () =>
    {
        const { hook , said } = await choice( { time : 12.4 } ) ;

        expect( said ).toEqual( [ LOADING , READY ] ) ;
        expect( hook.current ).toMatchObject( { chosen : 12.4 , position : 12.4 } ) ;
    } ) ;

    test( 'moved, then let go : one image, of the last instant, before « ready »' , async () =>
    {
        const { hook , said } = await choice() ;

        said.length = 0 ;

        hook.current.move( 20 ) ;
        hook.current.move( 21 ) ;
        await pause() ;

        // On the way : nothing is given, and the host knows the choice of before is over.
        expect( said ).toEqual( [ CAPTURING ] ) ;
        expect( hook.current.position ).toBe( 21 ) ;

        hook.current.commit() ;
        hook.current.commit() ;
        await pause() ;

        expect( said ).toHaveLength( 3 ) ;
        expect( said[ 1 ] ).toMatchObject( { height : 720 , time : 21 , width : 1280 } ) ;
        expect( said[ 1 ].file.name ).toBe( 'harbour.jpg' ) ;
        expect( await said[ 1 ].file.text() ).toBe( 'image at 21' ) ;
        expect( said[ 2 ] ).toBe( READY ) ;
    } ) ;

    test( 'two choices at once : the first is never given' , async () =>
    {
        const { hook , said } = await choice( {} , { wait : 3 } ) ;

        said.length = 0 ;

        hook.current.choose( 7.5 ) ;
        hook.current.choose( 37.5 ) ;
        await pause( 60 ) ;

        expect( said.filter( value => value.time ).map( ( { time } ) => time ) ).toEqual( [ 37.5 ] ) ;
        expect( said.at( -1 ) ).toBe( READY ) ;
    } ) ;

    test( 'unreadable : a format not known, or a video that does not move' , async () =>
    {
        expect( ( await choice( {} , { fails : true } ) ).said ).toEqual( [ LOADING , UNREADABLE ] ) ;
        expect( ( await choice( {} , { fixed : true } ) ).said ).toEqual( [ LOADING , UNREADABLE ] ) ;
    } ) ;

    test( 'a slow video waits for the finger to rest, and goes to the last instant only' , async () =>
    {
        const { hook , said , videos } = await choice( { time : 5 } , { wait : 110 } ) ;

        await pause( 120 ) ;
        videos[ 0 ].moves.length = 0 ;
        said.length = 0 ;

        for ( const time of [ 20 , 21 , 22 ] )
        {
            hook.current.move( time ) ;
            await pause( 10 ) ;
        }

        expect( videos[ 0 ].moves ).toEqual( [] ) ;
        expect( hook.current ).toMatchObject( { position : 22 , shown : 5 , status : CAPTURING } ) ;

        await pause( 300 ) ;
        expect( videos[ 0 ].moves ).toEqual( [ 22 ] ) ;
        expect( hook.current.shown ).toBe( 22 ) ;

        // Let go : no wait.
        hook.current.move( 30 ) ;
        hook.current.commit() ;
        expect( videos[ 0 ].moves ).toEqual( [ 22 , 30 ] ) ;

        await pause( 300 ) ;
        expect( videos[ 0 ].moves ).toEqual( [ 22 , 30 ] ) ;
        expect( said.at( -2 ) ).toMatchObject( { time : 30 } ) ;
        expect( said.at( -1 ) ).toBe( READY ) ;
    } ) ;

    test( 'its decoder stops : opened again at the same instant, and the image is given' , async () =>
    {
        const { hook , said , videos } = await choice( {} , { breaks : ( video , all ) => video === all[ 0 ] && video.moves.length > 1 } ) ;

        said.length = 0 ;
        hook.current.choose( 37.5 ) ;
        await pause() ;

        expect( videos ).toHaveLength( 2 ) ;
        expect( videos[ 0 ] ).toMatchObject( { removed : 1 , src : undefined } ) ;
        expect( said ).toHaveLength( 3 ) ;
        expect( await said[ 1 ].file.text() ).toBe( 'image at 37.5' ) ;
        expect( said[ 2 ] ).toBe( READY ) ;

        hook.unmount() ;
        expect( videos[ 1 ] ).toMatchObject( { removed : 1 , src : undefined } ) ;
    } ) ;

    test( 'its decoder stops again at once : unreadable, without going round' , async () =>
    {
        const { hook , said , videos } = await choice( {} , { breaks : ( video , all ) => all.length > 1 || video.moves.length > 1 } ) ;

        hook.current.choose( 37.5 ) ;
        await pause() ;

        expect( said.at( -1 ) ).toBe( UNREADABLE ) ;
        expect( videos ).toHaveLength( 2 ) ;
    } ) ;

    test( 'taken out of the page in the middle : nothing is said any more, the video is let go' , async () =>
    {
        const { hook , said , videos } = await choice( {} , { wait : 5 } ) ;

        await pause() ;
        said.length = 0 ;

        hook.current.choose( 7.5 ) ;
        hook.unmount() ;
        await pause() ;

        expect( said.filter( value => value !== CAPTURING ) ).toEqual( [] ) ;
        expect( videos[ 0 ] ).toMatchObject( { removed : 1 , src : undefined } ) ;
    } ) ;
} ) ;

describe( 'the image in place of a video that moves' , () =>
{
    const frames = [ { time : 10 , url : 'a' } , { time : 30 , url : 'b' } ] ;

    test( 'the nearest one, unless the video is nearer' , () =>
    {
        expect( standIn( frames , 28 , 5 )?.url ).toBe( 'b' ) ;
        expect( standIn( frames , 28 , 27 ) ).toBeNull() ;
        expect( standIn( frames , 10 , 10 ) ).toBeNull() ;
        expect( standIn( frames , 12 , null )?.url ).toBe( 'a' ) ;
        expect( standIn( [] , 12 , null ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'the images proposed' , () =>
{
    const { createObjectURL , revokeObjectURL } = URL ;

    afterEach( () => Object.assign( URL , { createObjectURL , revokeObjectURL } ) ) ;

    test( 'one after the other, and their addresses are freed' , async () =>
    {
        globalThis.document = framePage( { dark : time => time < 10 } ) ;

        const freed = [] ;

        let made = 0 ;

        Object.assign( URL , { createObjectURL : () => `blob:${ made++ }` , revokeObjectURL : url => freed.push( url ) } ) ;

        const hook = runHook( () => useProposedFrames( '/a.mp4' , { duration : 60 , times : [ 7.5 , 22.5 ] , timeout : 500 } ) ) ;

        expect( hook.current ).toEqual( { done : false , frames : [] } ) ;
        await pause() ;

        expect( hook.current ).toEqual( { done : true , frames : [ { dark : true , time : 7.5 , url : 'blob:0' } , { dark : false , time : 22.5 , url : 'blob:1' } ] } ) ;

        hook.unmount() ;
        expect( freed ).toEqual( [ 'blob:0' , 'blob:1' ] ) ;
    } ) ;

    const draw = ( proposed , props ) => renderToStaticMarkup( <ProposedFrames labels={ labels } proposed={ proposed } ratio={ 16 / 9 } times={ [ 7.5 , 22.5 ] } { ...props } /> ) ;

    const black = { dark : true , time : 7.5 , url : 'blob:0' } ;
    const lit   = { dark : false , time : 22.5 , url : 'blob:1' } ;

    test( 'a black one leaves its place at the end, unless they all are' , () =>
    {
        expect( draw( { done : false , frames : [ black ] } ).match( /<li>/g ) ).toHaveLength( 2 ) ;
        expect( draw( { done : true , frames : [ black , lit ] } ).match( /<li>/g ) ).toHaveLength( 1 ) ;
        expect( draw( { done : true , frames : [ black ] } ) ).toContain( 'blob:0' ) ;
        expect( draw( { done : true , frames : [] } ) ).toBe( '' ) ;
    } ) ;

    test( 'each has its instant for a name, and says when it is the one chosen' , () =>
    {
        const html = draw( { done : true , frames : [ lit ] } , { chosen : 22.5 } ) ;

        expect( html ).toContain( 'aria-label="Image at 22.5 seconds"' ) ;
        expect( html ).toContain( 'aria-pressed="true"' ) ;
        expect( draw( { done : true , frames : [ lit ] } , { chosen : null } ) ).toContain( 'aria-pressed="false"' ) ;
    } ) ;
} ) ;

describe( 'the slider' , () =>
{
    const slider = ( key , props ) =>
    {
        const moves = [] ;
        const tree  = runHook( () => FrameSlider( { duration : 60 , labels , onMove : time => moves.push( time ) , position : 20 } ) ).current ;

        let stopped = false ;

        findElement( tree , element => element.props.onKeyDown ).props.onKeyDown( { key , preventDefault : () => { stopped = true ; } , ...props } ) ;

        return { stopped , to : moves[ 0 ] } ;
    } ;

    test( 'the keys' , () =>
    {
        expect( slider( 'ArrowRight' ).to ).toBeCloseTo( 20.1 ) ;
        expect( slider( 'ArrowLeft' , { shiftKey : true } ).to ).toBe( 19 ) ;
        expect( slider( 'PageUp' ).to ).toBe( 30 ) ;
        expect( slider( 'Home' ).to ).toBe( 0 ) ;
        expect( slider( 'End' ).to ).toBe( 60 ) ;
        expect( slider( 'Tab' ) ).toEqual( { stopped : false , to : undefined } ) ;
        expect( slider( 'ArrowLeft' , { altKey : true } ).stopped ).toBe( false ) ;
    } ) ;

    test( 'the instant in words, to the tenth, and the two buttons named' , () =>
    {
        const html = renderToStaticMarkup( <FrameSlider duration={ 62 } labels={ labels } onCommit={ () => {} } onMove={ () => {} } position={ 12.4 } /> ) ;

        expect( html ).toContain( 'aria-valuetext="12.4 seconds of 1 minute 2 seconds"' ) ;
        expect( html ).toContain( `aria-label="${ labels.back }"` ) ;
        expect( html ).toContain( '0:12.4 of 1:02.0' ) ;
    } ) ;
} ) ;

describe( 'VideoFramePicker' , () =>
{
    const render = element => renderToStaticMarkup( withLocale( { components : { videoFramePicker : labels } } , element ) ) ;

    test( 'waits for the video, and is empty without one' , () =>
    {
        expect( render( <VideoFramePicker src="/a.mp4" /> ) ).toContain( 'aria-busy="true"' ) ;
        expect( render( <VideoFramePicker src="/a.mp4" /> ) ).toContain( labels.loading ) ;
        expect( render( <VideoFramePicker /> ) ).not.toContain( 'aria-busy' ) ;
    } ) ;

    test( 'the same texts in the two languages' , () =>
    {
        expect( Object.keys( videoFramePicker.fr ) ).toEqual( Object.keys( videoFramePicker.en ) ) ;
    } ) ;
} ) ;
