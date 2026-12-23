import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import readPeaks from '../../../src/helpers/audio/readPeaks' ;

const SAMPLES = [ 0 , 0 , 1 , 1 ] ;

const { fetch , OfflineAudioContext } = globalThis ;

let asked = [] ;

beforeEach( () =>
{
    asked = [] ;

    globalThis.OfflineAudioContext = class
    {
        decodeAudioData()
        {
            return Promise.resolve( { getChannelData : () => SAMPLES , numberOfChannels : 1 } ) ;
        }
    } ;

    globalThis.fetch = async address =>
    {
        asked.push( address ) ;

        return new Response( 'sound' , { status : address === '/missing.mp3' ? 404 : 200 } ) ;
    } ;
} ) ;

afterEach( () =>
{
    globalThis.fetch               = fetch ;
    globalThis.OfflineAudioContext = OfflineAudioContext ;
} ) ;

describe( 'readPeaks' , () =>
{
    test( 'an address is downloaded, a file is not' , async () =>
    {
        expect( await readPeaks( '/a.mp3' , { count : 2 } ) ).toEqual( [ 0 , 1 ] ) ;
        expect( asked ).toEqual( [ '/a.mp3' ] ) ;

        expect( await readPeaks( new Blob( [ 'sound' ] ) , { count : 2 } ) ).toEqual( [ 0 , 1 ] ) ;
        expect( asked ).toHaveLength( 1 ) ;
    } ) ;

    test( 'rejected : a missing file, a reader who left, a browser without Web Audio' , async () =>
    {
        expect( readPeaks( '/missing.mp3' ) ).rejects.toThrow( '404' ) ;
        expect( readPeaks( '/a.mp3' , { signal : AbortSignal.abort() } ) ).rejects.toThrow() ;

        globalThis.OfflineAudioContext = undefined ;

        expect( readPeaks( '/a.mp3' ) ).rejects.toThrow( 'decode' ) ;
    } ) ;
} ) ;
