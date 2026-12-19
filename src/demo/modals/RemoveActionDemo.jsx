'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button    from '@/components/Button' ;
import Container from '@/display/Container' ;
import Link      from '@/components/links/Link' ;

import RemoveAction from '@/components/buttons/RemoveAction' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useToast , { ERROR , SUCCESS } from '@/contexts/toasts/useToast' ;

/**
 * How long the made-up deletion takes, in milliseconds.
 *
 * @type {number}
 */
const DELAY = 1000 ;

/**
 * The made-up books of the demo.
 */
const BOOKS = Object.freeze(
[
    { id : 'analytical-engine' , title : 'Notes on the Analytical Engine' , typed : true } ,
    { id : 'flatland'          , title : 'Flatland'                       , typed : false } ,
] ) ;

/**
 * RemoveAction demo : a list whose rows are links, a typed and a plain
 * confirmation, a deletion that waits and sometimes fails — and the button with
 * its word, as in a record toolbar.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.modals.removeAction'] - The demo's locale.
 */
const RemoveActionDemo = ( { path = 'demo.modals.removeAction' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { toast } = useToast() ;

    const [ books , setBooks ] = useState( BOOKS ) ;

    const deleteBook = async book =>
    {
        await new Promise( resolve => setTimeout( resolve , DELAY ) ) ;

        if ( Math.random() < 1 / 3 )
        {
            return { ok : false } ;
        }

        setBooks( list => list.filter( item => item.id !== book.id ) ) ;

        return { ok : true } ;
    } ;

    const settle = book => result =>
    {
        if ( result?.ok )
        {
            toast( format( t.done ?? '' , book.title ) , SUCCESS ) ;
        }
        else
        {
            toast( t.failed , ERROR ) ;
        }
    } ;

    const actionOf = ( book , extra = {} ) => (
        <RemoveAction
            description   = { format( t.sentence ?? '' , book.title ) }
            expected      = { book.typed ? book.title : undefined }
            expectedLabel = { book.typed ? t.typed : undefined }
            onConfirm     = { () => deleteBook( book ) }
            onDone        = { settle( book ) }
            onError       = { () => toast( t.failed , ERROR ) }
            title         = { t.confirm }
            { ...extra }
        />
    ) ;

    return (
        <Container className="flex flex-col gap-4 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm opacity-70">{ t.description }</p>

            { books.length === 0 ? (
                <div className="flex items-center gap-3">
                    <span className="text-sm opacity-70">{ t.empty }</span>
                    <Button onClick={ () => setBooks( BOOKS ) } size="sm">{ t.reset }</Button>
                </div>
            ) : (
                <ul className="flex flex-col divide-y divide-base-300 rounded-box bg-base-100">
                    { books.map( book => (
                        <li key={ book.id }>
                            <Link
                                className = "flex items-center justify-between gap-3 px-4 py-2 hover:bg-base-200/60"
                                href      = { `/components/modals?book=${ book.id }` }
                                scroll    = { false }
                            >
                                <span className="truncate">{ book.title }</span>
                                { actionOf( book ) }
                            </Link>
                        </li>
                    ) ) }
                </ul>
            ) }

            { books.length > 0 && (
                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm opacity-70">{ t.toolbar }</span>
                    { actionOf( books[ 0 ] , { showLabel : true } ) }
                </div>
            ) }

        </Container>
    ) ;
} ;

RemoveActionDemo.displayName = 'RemoveActionDemo' ;

export default RemoveActionDemo ;
