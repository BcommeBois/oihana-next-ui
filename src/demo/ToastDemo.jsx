'use client' ;

/**
 * ToastDemo — `useToast` : the levels, the options, several messages at once.
 *
 * @module demo/ToastDemo
 */

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useToast , { ERROR , INFO , SUCCESS , WARNING } from '@/contexts/toasts/useToast' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

const LEVELS = [ ERROR , INFO , SUCCESS , WARNING ] ;

/**
 * Time between two messages that come one after the other, in milliseconds.
 * @type {number}
 */
const DELAY = 500 ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.toast'] - Dot notation path to the demo locale.
 */
const ToastDemo = ( { path = 'demo.display.toast' } ) =>
{
    const { levels , long , names , options , several } = useI18n( path ) ;

    const { alert , toast } = useToast() ;

    /** The six options, each with what its button says and does. */
    const choices =
    [
        [ 'plain'      , () => toast( options.plainText      , INFO    , { showIcon : false } ) ] ,
        [ 'persistent' , () => toast( options.persistentText , SUCCESS , { showCloseButton : false } ) ] ,
        [ 'html'       , () => toast( options.htmlText       , WARNING , { html : true } ) ] ,
        [ 'alert'      , () => alert( options.alertText      , SUCCESS ) ] ,
        [ 'frame'      , () => toast( options.frameText      , INFO    , { className : 'shadow-2xl' } ) ] ,
        [ 'content'    , () => toast( options.contentText    , ERROR   , { contentClassName : 'text-lg font-bold' } ) ] ,
    ] ;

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
