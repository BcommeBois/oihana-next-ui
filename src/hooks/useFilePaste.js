'use client' ;

/**
 * Takes the files pasted in the page : a screenshot, a file copied from the desktop, an
 * image copied from another page.
 *
 * **Pasting a text is left alone.** In a field, a clipboard that holds a text goes to
 * the field, even with an image beside it — a copy from a word processor or a
 * spreadsheet holds both. An editable text always keeps its paste.
 *
 * Several zones may listen : the paste goes to the one that holds the keyboard, or else
 * to the first of the page. A hidden one takes nothing, nor does one behind an open
 * modal. Set the `ref` the hook returns on the element of the zone.
 *
 * A screenshot has no name of its own : it takes the date and the time.
 *
 * @module hooks/useFilePaste
 *
 * @param {Object} options
 * @param {Function} options.onPaste - `( files : File[] , folders : Array ) => void`. The folders go to {@link module:helpers/files/readFolders}.
 * @param {string|string[]} [options.accept] - Take these files only, as `FileDropzone` reads the types. Without it, everything.
 * @param {boolean} [options.disabled=false] - Take nothing.
 *
 * @returns {React.RefObject} For the element of the zone.
 *
 * @example
 * ```jsx
 * const ref = useFilePaste( { accept : 'image/*' , onPaste : files => queue.add( files ) } ) ;
 *
 * <section ref={ ref }>{ children }</section>
 * ```
 */

import { useEffect , useRef } from 'react' ;

import matchAccept      from '../helpers/files/matchAccept' ;
import pastedFiles      from '../helpers/files/pastedFiles' ;
import pasteTarget      from '../helpers/files/pasteTarget' ;
import isEditableTarget from '../helpers/keyboard/isEditableTarget' ;

const OPEN_MODAL = 'dialog:modal' ;
const PASTE      = 'paste' ;
const TEXT       = 'text/plain' ;

/**
 * The zones of the page that listen : one listener for all, for a paste to go to one only.
 * @type {Set<{ element : ?Element , take : Function }>}
 */
const zones = new Set() ;

const onPagePaste = event =>
{
    const { clipboardData , defaultPrevented , target } = event ;

    const focused = document.activeElement ;
    const fields  = [ focused , target ].filter( isEditableTarget ) ;

    if ( defaultPrevented || fields.some( field => field.isContentEditable ) || ( fields.length > 0 && clipboardData?.types.includes( TEXT ) ) )
    {
        return ;
    }

    const modal = focused?.closest( OPEN_MODAL ) ?? Array.from( document.querySelectorAll( OPEN_MODAL ) ).at( -1 ) ;

    if ( pasteTarget( zones , { focused , modal } )?.take( pastedFiles( clipboardData ) ) )
    {
        event.preventDefault() ;
    }
} ;

const useFilePaste = ( { accept , disabled = false , onPaste } = {} ) =>
{
    const ref = useRef( null ) ;

    const latest = useRef( null ) ;
    useEffect( () =>
    {
        latest.current = { accept , onPaste } ;
    } ) ;

    useEffect( () =>
    {
        if ( disabled )
        {
            return ;
        }

        const zone =
        {
            get element() { return ref.current ; } ,
            take : ( { files , folders } ) =>
            {
                const taken = files.filter( file => matchAccept( file , latest.current.accept ) ) ;

                if ( taken.length + folders.length === 0 )
                {
                    return false ;
                }

                latest.current.onPaste?.( taken , folders ) ;
                return true ;
            } ,
        } ;

        zones.add( zone ) ;
        document.addEventListener( PASTE , onPagePaste ) ;

        return () =>
        {
            zones.delete( zone ) ;

            if ( zones.size === 0 )
            {
                document.removeEventListener( PASTE , onPagePaste ) ;
            }
        } ;
    }
    , [ disabled ] ) ;

    return ref ;
} ;

export default useFilePaste ;
