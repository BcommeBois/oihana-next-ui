import { describe , expect , test } from 'bun:test' ;

import { Accessibility , defaultPreset } from '@dnd-kit/dom' ;

import { createVoice } from '../../src/hooks/useSortableVoice' ;

import { SORTABLE_TEXTS } from '../../src/helpers/drag/sortableVoice' ;

const optionsOf = voice => voice.plugins( defaultPreset.plugins ).find( entry => entry.plugin === Accessibility ).options ;

const event = { canceled : false , operation : { source : { id : 'a' } , target : { id : 'b' } } } ;

describe( 'createVoice' , () =>
{
    test( 'replaces the voice of the engine, and leaves its other plugins' , () =>
    {
        const plugins = createVoice( 'x' , { texts : SORTABLE_TEXTS } ).plugins( defaultPreset.plugins ) ;

        expect( plugins ).toHaveLength( defaultPreset.plugins.length ) ;
        expect( plugins.filter( ( plugin , index ) => plugin !== defaultPreset.plugins[ index ] ) ).toHaveLength( 1 ) ;
    }) ;

    test( 'says each place once, and the last texts given' , () =>
    {
        let index     = 1 ;
        const locate  = () => ( { count : 4 , index , name : 'Comet' } ) ;
        const voice   = createVoice( 'x' , { instructions : 'keys' , locate , texts : SORTABLE_TEXTS } ) ;
        const options = optionsOf( voice ) ;
        const { dragend , dragover , dragstart } = options.announcements ;

        expect( dragstart( event ) ).toBe( 'Item picked up : Comet, position 2 of 4.' ) ;
        expect( dragover( event ) ).toBeUndefined() ;

        index = 2 ;
        expect( dragover( event ) ).toBe( 'Comet, position 3 of 4.' ) ;
        expect( dragend( event ) ).toBe( 'Item dropped : Comet, position 3 of 4.' ) ;
        expect( dragend( { ...event , canceled : true } ) ).toBe( 'Move cancelled : Comet, position 3 of 4.' ) ;

        voice.update( { instructions : 'touches' , locate , texts : { ...SORTABLE_TEXTS , picked : 'Pris : {0}, {1}.' } } ) ;
        expect( dragstart( event ) ).toBe( 'Pris : Comet, position 3 of 4.' ) ;
        expect( options.screenReaderInstructions.draggable ).toBe( 'touches' ) ;
    }) ;

    test( 'stays silent when the component speaks by itself, or has no place to give' , () =>
    {
        expect( optionsOf( createVoice( 'x' , { texts : SORTABLE_TEXTS } ) ).announcements ).toEqual( {} ) ;
        expect( optionsOf( createVoice( 'x' , { locate : () => null , texts : SORTABLE_TEXTS } ) ).announcements.dragover( event ) ).toBeUndefined() ;
    }) ;
}) ;
