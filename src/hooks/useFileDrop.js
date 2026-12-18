'use client' ;

/**
 * Makes any element a target for files dropped from the desktop — a list, a
 * grid, a whole panel — where `FileDropzone` is a zone of its own.
 *
 * Spread `dropProps` on the element. `dragging` says files are over it — to
 * show a veil, the host's — and `fits` whether their types are all accepted :
 * while files hover, the browser tells their types, not their names nor their
 * weight. The files dropped go to `onDrop( files )` as they are : checking
 * them (weight, count…) is the host's, with
 * {@link module:helpers/files/checkFiles} for instance.
 *
 * 🚨 **A file dropped beside the target does nothing.** Left alone, the
 * browser opens it — the page and whatever was typed in it are gone. While the
 * hook is enabled, a file dropped anywhere it does not take is ignored, as
 * `FileDropzone` does.
 *
 * **A drop zone inside the target keeps its files.** An event a child already
 * handled — a `FileDropzone` in the target calls `preventDefault` — is left
 * alone : the files are taken once, by the zone, and the veil gives way to the
 * zone's own look while files hover it.
 *
 * Disabled, the element takes nothing and the guard is off : a drop beside a
 * disabled target is the page's business again.
 *
 * @module hooks/useFileDrop
 *
 * @param {Object} options
 * @param {Function} options.onDrop - `( files : File[] ) => void`.
 * @param {string|string[]} [options.accept] - The types taken, as `FileDropzone` reads them : MIME types, wildcards, extensions.
 * @param {boolean} [options.disabled=false] - Take nothing.
 *
 * @returns {{ dragging : boolean , fits : boolean , dropProps : Object }}
 *
 * @example
 * ```jsx
 * const { dragging , dropProps , fits } = useFileDrop( { accept : 'image/*' , onDrop : files => queue.add( files ) } ) ;
 *
 * <section { ...dropProps } className="relative">
 *     { dragging && <div className="absolute inset-0 grid place-items-center bg-base-100/80">{ fits ? 'Drop to send' : 'Not accepted here' }</div> }
 *     { children }
 * </section>
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import matchAccept from '../helpers/files/matchAccept' ;

/**
 * Whether a drag carries files — not a link, not a selection of text.
 * @param {DragEvent} event
 * @returns {boolean}
 */
const carriesFiles = event => Array.from( event.dataTransfer?.types ?? [] ).includes( 'Files' ) ;

const useFileDrop = ( { accept , disabled = false , onDrop } = {} ) =>
{
    const [ dragging , setDragging ] = useState( false ) ;
    const [ fits     , setFits     ] = useState( true ) ;

    // The elements the files are over : the children of the target send their own enter and leave, which must not
    // blink the veil — and an enter a child zone took is not counted, while its leave still comes.
    const overRef = useRef( new Set() ) ;

    useEffect( () =>
    {
        if ( disabled )
        {
            overRef.current.clear() ;
            setDragging( false ) ;
            return ;
        }

        // Runs after the target's own handlers : a drop the target took is already marked as handled.
        const guard = event =>
        {
            if ( carriesFiles( event ) && !event.defaultPrevented )
            {
                event.preventDefault() ;
                if ( event.dataTransfer )
                {
                    event.dataTransfer.dropEffect = 'none' ;
                }
            }
        } ;

        globalThis.addEventListener( 'dragover' , guard ) ;
        globalThis.addEventListener( 'drop' , guard ) ;

        return () =>
        {
            globalThis.removeEventListener( 'dragover' , guard ) ;
            globalThis.removeEventListener( 'drop' , guard ) ;
        } ;
    }
    , [ disabled ] ) ;

    const onDragEnter = event =>
    {
        if ( disabled || !carriesFiles( event ) || event.defaultPrevented )
        {
            return ;
        }

        event.preventDefault() ;
        overRef.current.add( event.target ) ;

        // Types only : Safari may give none yet — taken as fine.
        const types = Array.from( event.dataTransfer.items ?? [] ).filter( item => item.kind === 'file' ).map( item => item.type ) ;

        setFits( types.every( type => matchAccept( { type } , accept , { unknown : true } ) ) ) ;
        setDragging( true ) ;
    } ;

    const onDragOver = event =>
    {
        if ( disabled || !carriesFiles( event ) || event.defaultPrevented )
        {
            return ;
        }

        event.preventDefault() ;
        event.dataTransfer.dropEffect = fits ? 'copy' : 'none' ;
    } ;

    const onDragLeave = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        overRef.current.delete( event.target ) ;

        if ( overRef.current.size === 0 )
        {
            setDragging( false ) ;
        }
    } ;

    const onDropFiles = event =>
    {
        if ( disabled || !carriesFiles( event ) )
        {
            return ;
        }

        overRef.current.clear() ;

        if ( event.defaultPrevented )
        {
            setDragging( false ) ;
            return ;
        }

        event.preventDefault() ;
        setDragging( false ) ;

        const files = Array.from( event.dataTransfer.files ?? [] ) ;

        if ( files.length > 0 )
        {
            onDrop?.( files ) ;
        }
    } ;

    return {
        dragging  : dragging && !disabled ,
        dropProps : { onDragEnter , onDragLeave , onDragOver , onDrop : onDropFiles } ,
        fits      ,
    } ;
} ;

export default useFileDrop ;
