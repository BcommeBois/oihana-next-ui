import { useState } from 'react' ;

import { isStroke } from '../../../helpers/images/annotations/editAnnotation' ;

/** How many steps can be undone. @type {number} */
const MOST_STEPS = 100 ;

/** Those that have no `id` get one after the others. A line without a point is nothing. */
const withIds = given =>
{
    const annotations = given.filter( annotation => !isStroke( annotation ) || annotation.points?.length > 0 ) ;

    let last = Math.max( 0 , ...annotations.map( ( { id } ) => id ?? 0 ) ) ;

    return annotations.map( annotation => ( { ...annotation , id : annotation.id ?? ++last } ) ) ;
} ;

/**
 * The annotations, and the way back : each change is a step that can be undone.
 *
 * @module components/media/annotator/useAnnotations
 *
 * @param {Object[]} [defaultValue]
 * @returns {{ canRedo : boolean , canUndo : boolean , commit : Function , list : Object[] , redo : Function , undo : Function }}
 *
 * `commit( change , tag )` takes the function that makes the new list. Two changes in a
 * row with the same `tag` are one step : an arrow key pressed ten times.
 */
const useAnnotations = defaultValue =>
{
    const [ history , setHistory ] = useState( () => (
    {
        list : withIds( defaultValue ?? [] ) ,
        next : [] ,
        past : [] ,
        tag  : null ,
    } ) ) ;

    const commit = ( change , tag = null ) => setHistory( before =>
    {
        const list = change( before.list ) ;

        if ( list === before.list )
        {
            return before ;
        }

        const past = tag !== null && tag === before.tag ? before.past : [ ...before.past , before.list ].slice( -MOST_STEPS ) ;

        return { list , next : [] , past , tag } ;
    } ) ;

    const undo = () => setHistory( before => ( before.past.length === 0 ? before : (
    {
        list : before.past.at( -1 ) ,
        next : [ before.list , ...before.next ] ,
        past : before.past.slice( 0 , -1 ) ,
        tag  : null ,
    } ) ) ) ;

    const redo = () => setHistory( before => ( before.next.length === 0 ? before : (
    {
        list : before.next[ 0 ] ,
        next : before.next.slice( 1 ) ,
        past : [ ...before.past , before.list ] ,
        tag  : null ,
    } ) ) ) ;

    return {
        canRedo : history.next.length > 0 ,
        canUndo : history.past.length > 0 ,
        commit ,
        list    : history.list ,
        redo ,
        undo ,
    } ;
} ;

export default useAnnotations ;
