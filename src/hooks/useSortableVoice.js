'use client' ;

import { useEffect , useId , useState } from 'react' ;

import { Accessibility } from '@dnd-kit/dom' ;

import useI18n   from '../contexts/locale/useI18n' ;
import NO_LOCALE from '../contexts/locale/noLocale' ;

import { listPlaceText , SORTABLE_TEXTS , sortableSentence } from '../helpers/drag/sortableVoice' ;

const DESCRIPTION = 'dnd-kit-description' ;

/**
 * The plugins of a `DragDropProvider` that speak the language of the page. The engine
 * keeps the first ones it is given : they read what `update` gave last.
 *
 * @param {string} id - An id of its own, for the text that explains the keys.
 * @param {{ instructions: string, locate?: Function, texts: Object<string,string> }} first
 *
 * @returns {{ plugins: Function, update: Function }}
 */
export const createVoice = ( id , first ) =>
{
    let current = first ;
    let last    = null ;

    const say = kind => ( { canceled , operation } ) =>
    {
        const { source } = operation ;
        const spoken     = kind === 'dropped' && canceled ? 'cancelled' : kind ;
        const place      = source ? current.locate?.( spoken , operation ) : null ;

        if ( !place )
        {
            return undefined ;
        }

        const where = listPlaceText( current.texts , place ) ;
        const still = kind === 'moved' && where === last ;

        last = where ;

        // Over its own place, an item just picked up has not moved.
        return still ? undefined : sortableSentence( current.texts , spoken , place.name , where ) ;
    } ;

    const options =
    {
        id ,
        announcements            : first.locate ? { dragstart : say( 'picked' ) , dragover : say( 'moved' ) , dragend : say( 'dropped' ) } : {} ,
        screenReaderInstructions : { get draggable() { return current.instructions ; } } ,
    } ;

    return {
        plugins : defaults => defaults.map( plugin => ( plugin === Accessibility ? Accessibility.configure( options ) : plugin ) ) ,
        update  : next => { current = next ; } ,
    } ;
} ;

/**
 * What a screen reader hears from a movable component, in the language of the page and
 * with the names of the items : the engine speaks English and reads their ids.
 *
 * @module hooks/useSortableVoice
 *
 * @param {Object} [options]
 * @param {string} [options.instructions='instructions'] - The key of the text that explains the keys.
 * @param {(kind: string, operation: Object) => ({ name: string, index: number, count: number, group?: string }|null)} [options.locate] - Where the item is when it is `picked`, `moved`, `dropped` or `cancelled`. Without it the engine says nothing : the component speaks by itself.
 * @param {string} [options.path='components.sortable'] - i18n path of the texts.
 *
 * @returns {{ plugins: Function, texts: Object<string,string> }} `plugins` goes to the `DragDropProvider`.
 *
 * @example
 * ```jsx
 * const { plugins } = useSortableVoice({ locate : ( kind , operation ) => ( { name : 'Comet' , index : 2 , count : 5 } ) }) ;
 *
 * <DragDropProvider plugins={ plugins }>…</DragDropProvider>
 * ```
 */
const useSortableVoice = ({ instructions = 'instructions' , locate , path = 'components.sortable' } = {} ) =>
{
    const id    = useId() ;
    const texts = { ...SORTABLE_TEXTS , ...useI18n( path , NO_LOCALE , false ) } ;

    const spoken = texts[ instructions ] ;

    const [ voice ] = useState( () => createVoice( id , { instructions : spoken , locate , texts } ) ) ;

    useEffect( () => { voice.update( { instructions : spoken , locate , texts } ) ; } ) ;

    // The engine writes this text once : it follows the language from here.
    useEffect( () =>
    {
        const description = document.getElementById( `${ DESCRIPTION }-${ id }` ) ;

        if ( description )
        {
            description.textContent = spoken ;
        }
    } , [ id , spoken ] ) ;

    return { plugins : voice.plugins , texts } ;
} ;

export default useSortableVoice ;
