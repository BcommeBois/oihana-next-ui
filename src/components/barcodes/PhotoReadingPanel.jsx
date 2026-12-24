'use client' ;

import { useEffect , useRef } from 'react' ;

import { MdArrowBack , MdPhotoLibrary } from 'react-icons/md' ;

import Badge   from '../Badge' ;
import Button  from '../Button' ;
import Loading from '../Loading' ;

import { NO_ENGINE , UNREADABLE } from '../../helpers/barcodes/CodeReadingError' ;

import readingText from '../../helpers/barcodes/readingText' ;

import { PHOTO_CHOICE , PHOTO_NONE , PHOTO_READING } from './scannerStatus' ;

/**
 * What a scanner shows of a photo it was given, over the camera : the reading under
 * way, the codes to choose from, or why there is none.
 *
 * @module components/barcodes/PhotoReadingPanel
 *
 * @param {Object} props
 * @param {Object[]} [props.codes=[]] - The codes found.
 * @param {Object} [props.labels] - The `photo` node of the scanner's labels.
 * @param {string} [props.noEngine] - Why the engine did not load.
 * @param {Function} [props.onAnother] - Another photo is asked for.
 * @param {Function} [props.onBack] - Back to the camera.
 * @param {Function} [props.onChoose] - `( code ) => void`.
 * @param {boolean} [props.small=false] - The photo is small : a code may be missing, or misread.
 * @param {string} props.status - One of `PHOTO_READING`, `PHOTO_CHOICE`, `PHOTO_NONE`, or the reason of a `CodeReadingError`.
 */
const PhotoReadingPanel =
({
    codes  = [] ,
    labels = {} ,
    noEngine ,
    onAnother ,
    onBack ,
    onChoose ,
    small  = false ,
    status ,
}) =>
{
    const panelRef = useRef( null ) ;

    const messages =
    {
        [ NO_ENGINE     ] : noEngine ?? 'The code reader could not be loaded.' ,
        [ PHOTO_CHOICE  ] : codes.length > 1 ? labels.several ?? 'Which code ?' : labels.check ?? 'Is this the right code ?' ,
        [ PHOTO_NONE    ] : labels.none ?? 'No code read in this photo. Take it closer, and sharp.' ,
        [ PHOTO_READING ] : labels.reading ?? 'Reading the photo…' ,
        [ UNREADABLE    ] : labels.unreadable ?? 'This image cannot be opened.' ,
    } ;

    const reading = status === PHOTO_READING ;

    // The button that opened the file chooser is gone : the focus would be lost with it.
    useEffect( () =>
    {
        if ( reading )
        {
            panelRef.current?.focus() ;
        }
    }
    , [ reading ] ) ;

    return (
        <div
            className = "absolute inset-0 overflow-y-auto bg-neutral outline-none"
            ref       = { panelRef }
            tabIndex  = { -1 }
        >
            <div className="flex min-h-full flex-col items-center justify-center gap-4 p-6 text-center">

                { reading && <Loading color="neutral-content" size="lg" /> }

                <p aria-live="polite" className="max-w-sm text-sm">{ messages[ status ] }</p>

                { small && !reading && (
                    <p className="max-w-sm text-xs opacity-80">
                        { labels.small ?? 'This image is small : a code may be missing, or misread. Try the original.' }
                    </p>
                ) }

                { codes.length > 0 && (
                    <ul className="flex w-full max-w-sm flex-col gap-2">
                        { codes.map( code => (
                            <li key={ code.format + code.value }>
                                <Button className="h-auto min-h-10 w-full justify-start gap-2 py-2 text-left" onClick={ () => onChoose?.( code ) }>
                                    <Badge size="sm" style="outline">{ code.format }</Badge>
                                    <span className="min-w-0 break-all font-mono text-sm">{ readingText( code ) }</span>
                                </Button>
                            </li>
                        ) ) }
                    </ul>
                ) }

                <div className="flex flex-wrap justify-center gap-2">
                    { !reading && (
                        <Button className="text-neutral-content" icon={ MdPhotoLibrary } onClick={ onAnother } size="sm" style="outline">
                            { labels.another ?? 'Another photo' }
                        </Button>
                    ) }
                    <Button className="text-neutral-content" icon={ MdArrowBack } onClick={ onBack } size="sm" style="outline">
                        { labels.back ?? 'Back' }
                    </Button>
                </div>

            </div>
        </div>
    ) ;
} ;

PhotoReadingPanel.displayName = 'PhotoReadingPanel' ;

export default PhotoReadingPanel ;
