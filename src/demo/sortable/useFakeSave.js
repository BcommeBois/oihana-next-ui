'use client' ;

import { useState } from 'react' ;

/**
 * How long the fake save takes, in milliseconds.
 * @type {number}
 */
const DELAY = 800 ;

/**
 * The states of the fake save.
 */
export const SAVING   = 'saving' ;
export const REVERTED = 'reverted' ;
export const SAVED    = 'saved' ;

/**
 * A server that saves an order after a delay, and fails on demand.
 *
 * @module demo/sortable/useFakeSave
 *
 * @returns {{ fail : boolean , save : Function , setFail : Function , status : ?{ from : number , state : string , to : number } }} `save` is an `onReorder`.
 */
const useFakeSave = () =>
{
    const [ fail   , setFail   ] = useState( false ) ;
    const [ status , setStatus ] = useState( null ) ;

    const save = ( _items , { from , to } ) =>
    {
        setStatus( { from , state : SAVING , to } ) ;

        return new Promise( ( resolve , reject ) =>
        {
            setTimeout( () =>
            {
                if ( fail )
                {
                    setStatus( { from , state : REVERTED , to } ) ;
                    reject( new Error( 'The save failed' ) ) ;
                }
                else
                {
                    setStatus( { from , state : SAVED , to } ) ;
                    resolve() ;
                }
            } , DELAY ) ;
        } ) ;
    } ;

    return { fail , save , setFail , status } ;
} ;

export default useFakeSave ;
