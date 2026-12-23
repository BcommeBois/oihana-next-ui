import { describe , expect , test } from 'bun:test' ;

import waitForEvent from '../../../src/helpers/events/waitForEvent' ;

import { FakeMedia } from '../../support/media' ;

describe( 'waitForEvent' , () =>
{
    test( 'the event, its failure, the signal and the time' , async () =>
    {
        const video = new FakeMedia() ;

        const seeked = waitForEvent( video , 'seeked' ) ;
        video.emit( 'seeked' ) ;
        expect( ( await seeked ).type ).toBe( 'seeked' ) ;

        const refused = waitForEvent( video , 'loadedmetadata' ) ;
        video.emit( 'error' , { error : { code : 4 } } ) ;
        await expect( refused ).rejects.toEqual( { code : 4 } ) ;

        const controller = new AbortController() ;
        const stopped    = waitForEvent( video , 'seeked' , { signal : controller.signal } ) ;
        controller.abort() ;
        await expect( stopped ).rejects.toMatchObject( { name : 'AbortError' } ) ;
        await expect( waitForEvent( video , 'seeked' , { signal : controller.signal } ) ).rejects.toMatchObject( { name : 'AbortError' } ) ;

        await expect( waitForEvent( video , 'seeked' , { timeout : 1 } ) ).rejects.toMatchObject( { name : 'TimeoutError' } ) ;
    } ) ;
} ) ;
