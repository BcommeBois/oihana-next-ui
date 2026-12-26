'use client' ;

/**
 * ToastDemo — `useToast` : the levels, the options, a button, several messages at once ; and `useUndo`.
 *
 * @module demo/ToastDemo
 */

import { useState } from 'react' ;

import { MdClose as RemoveIcon } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;
import Input  from '@/components/inputs/Input' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useToast , { ERROR , INFO , SUCCESS , WARNING } from '@/contexts/toasts/useToast' ;

import useApplePlatform from '@/hooks/useApplePlatform' ;
import useUndo          from '@/hooks/useUndo' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

const LEVELS = [ ERROR , INFO , SUCCESS , WARNING ] ;

/**
 * Time between two messages that come one after the other, in milliseconds.
 * @type {number}
 */
const DELAY = 500 ;

/**
 * A list whose lines are removed at once, and given back by « Undo », each to its place.
 *
 * @param {Object} props
 * @param {Object} props.texts - The words of the example.
 */
const UndoExample = ( { texts } ) =>
{
    const { empty , field , items , remove , removed , text , title } = texts ;

    const [ gone , setGone ] = useState( [] ) ;

    const apple    = useApplePlatform() ;
    const undoable = useUndo() ;

    const shown = items.map( ( label , id ) => ( { id , label } ) ).filter( ( { id } ) => !gone.includes( id ) ) ;

    const removeItem = ( { id , label } ) =>
    {
        setGone( before => [ ...before , id ] ) ;
        undoable( format( removed , label ) , () => setGone( before => before.filter( other => other !== id ) ) ) ;
    } ;

    return (
        <ExampleCard text={ format( text , apple ? '⌘Z' : 'Ctrl+Z' ) } title={ title }>
            <ul className="divide-y divide-base-300 rounded-box bg-base-100">
                { shown.map( item => (
                    <li className="flex min-h-11 items-center justify-between gap-2 ps-4 pe-1 text-sm" key={ item.id }>
                        { item.label }
                        <Button aria-label={ format( remove , item.label ) } onClick={ () => removeItem( item ) } shape="square" size="sm" style="ghost">
                            <RemoveIcon aria-hidden size={ 18 } />
                        </Button>
                    </li>
                ) ) }
                { shown.length === 0 && <li className="flex min-h-11 items-center px-4 text-sm text-base-content/70">{ empty }</li> }
            </ul>
            <Input aria-label={ field } placeholder={ field } />
        </ExampleCard>
    ) ;
} ;

UndoExample.displayName = 'UndoExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.toast'] - Dot notation path to the demo locale.
 */
const ToastDemo = ( { path = 'demo.display.toast' } ) =>
{
    const { action , levels , long , names , options , several , undo } = useI18n( path ) ;

    const { alert , toast } = useToast() ;

    /** The options, each with what its button says and does. */
    const choices =
    [
        [ 'plain'      , () => toast( options.plainText      , INFO    , { showIcon : false } ) ] ,
        [ 'persistent' , () => toast( options.persistentText , SUCCESS , { showCloseButton : false } ) ] ,
        [ 'html'       , () => toast( options.htmlText       , WARNING , { html : true } ) ] ,
        [ 'alert'      , () => alert( options.alertText      , SUCCESS ) ] ,
        [ 'frame'      , () => toast( options.frameText      , INFO    , { className : 'shadow-2xl' } ) ] ,
        [ 'content'    , () => toast( options.contentText    , ERROR   , { contentClassName : 'text-lg font-bold' } ) ] ,
        [ 'delay'      , () => toast( options.delayText      , INFO    , { delay : 10000 } ) ] ,
    ] ;

    const showAction = () => toast( action.ready , SUCCESS ,
    {
        action : { label : action.label , onAction : () => toast( action.opened , INFO ) } ,
    } ) ;

    const showRow = () => [ INFO , SUCCESS , WARNING ].forEach( ( level , index ) =>
    {
        setTimeout( () => toast( format( several.message , index + 1 ) , level ) , index * DELAY ) ;
    } ) ;

    const showOnce = () => [ 1 , 2 , 3 ].forEach( number =>
    {
        toast( format( several.message , number ) , INFO ) ;
    } ) ;

    const showMixed = () => LEVELS.forEach( level =>
    {
        toast( names[ level ] , level ) ;
    } ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard title={ levels.title }>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    { LEVELS.map( level => (
                        <Button color={ level } key={ level } onClick={ () => toast( levels[ level ] , level ) }>
                            { names[ level ] }
                        </Button>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ options.title }>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    { choices.map( ( [ name , onClick ] ) => (
                        <Button className="h-auto min-h-10 py-2" key={ name } onClick={ onClick } style="outline">
                            <span><RichText>{ options[ name ] }</RichText></span>
                        </Button>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard text={ action.text } title={ action.title }>
                <div><Button color="primary" onClick={ showAction }>{ action.open }</Button></div>
            </ExampleCard>

            <UndoExample texts={ undo } />

            <ExampleCard title={ several.title }>
                <div className="flex flex-wrap gap-4">
                    <Button color="primary" onClick={ showRow }>{ several.row }</Button>
                    <Button color="primary" onClick={ showOnce }>{ several.once }</Button>
                    <Button color="primary" onClick={ showMixed }>{ several.mixed }</Button>
                </div>
            </ExampleCard>

            <ExampleCard title={ long.title }>
                <div className="flex flex-wrap gap-2">
                    <Button onClick={ () => toast( long.message , INFO ) } style="outline">{ long.text }</Button>
                    <Button onClick={ () => toast( long.htmlMessage , SUCCESS , { html : true } ) } style="outline">{ long.html }</Button>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

ToastDemo.displayName = 'ToastDemo' ;

export default ToastDemo ;
