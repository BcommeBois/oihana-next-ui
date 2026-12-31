'use client' ;

/**
 * Puts images in a Markdown field : each is sent by the host, and its place is held in the text
 * meanwhile. One that fails leaves nothing but its name in `failed`.
 *
 * @module components/inputs/markdown/useImageUpload
 *
 * @param {Object} options
 * @param {React.RefObject<?HTMLTextAreaElement>} options.field
 * @param {string} options.sending - The text that holds the place, with `{0}` for the name of the file.
 * @param {( value : string ) => void} options.setValue - Changes the text when the field does not show it yet.
 * @param {( file : File ) => Promise<string|{ alt? : string , src : string , title? : string }>} [options.upload]
 * @param {string} options.value - The text, as the host has it.
 * @param {( change : ( text : ?string ) => ?string ) => boolean} [options.writeElsewhere] - Tries the texts that are not shown, one by one. `change` gives the new text, or `null` when the image is not in this one.
 *
 * @returns {{ add : ( files : File[] ) => void , failed : string[] , onCompositionEnd : () => void , onCompositionStart : () => void , onInput : ( event : React.InputEvent ) => void , onRedo : () => boolean }} `onRedo` is for the keys of a redo : it says whether it takes care of it.
 */

import { useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import matchAccept   from '../../../helpers/files/matchAccept' ;
import insertText , { isFocused } from '../../../helpers/inputs/insertText' ;
import replaceText   from '../../../helpers/inputs/replaceText' ;
import imageMarkdown from '../../../helpers/markdown/imageMarkdown' ;

/** @type {string} */
export const IMAGES = 'image/*' ;

export const isImage = file => matchAccept( file , IMAGES ) ;

/** The name of a file, as the text of its image. */
const altOf = ( { name } ) => name.replace( /\.[^.]+$/ , '' ).replace( /[-_]+/g , ' ' ) ;

/** The place an image is held in a text, even with some of its words changed by the reader or the host. */
const findPlace = ( text , place , rank ) =>
{
    if ( !text || text.includes( place ) )
    {
        return text ? place : undefined ;
    }

    return new RegExp( `!\\[(?:(?:\\\\.|[^\\]\\\\\\n])*\\D)?${ rank }\\]\\(\\)` ).exec( text )?.[ 0 ] ;
} ;

/** The image once it is sent, or `null`. */
const written = async ( upload , file ) =>
{
    try
    {
        const sent  = await upload( file ) ;
        const image = typeof sent === 'string' ? { src : sent } : sent ;

        return image.src ? imageMarkdown( { ...image , alt : image.alt ?? altOf( file ) } ) : null ;
    }
    catch
    {
        return null ;
    }
} ;

const useImageUpload = ( { field , sending , setValue , upload , value , writeElsewhere } ) =>
{
    const [ failed , setFailed ] = useState( [] ) ;

    // What is to be written in the text, by the text that holds its place.
    const ready = useRef( new Map() ) ;

    const rank = useRef( 0 ) ;

    // The places whose image has come : its text, and whether it was undone.
    const past = useRef( new Map() ) ;

    // The images the last undo has taken out, and the text it has left.
    const undone = useRef( null ) ;

    const stepping = useRef( false ) ;

    const composing = useRef( false ) ;

    const latest = useRef( null ) ;

    // The host has a new text, and has not given it back yet : the next image would be written in the old one.
    const waiting = useRef( false ) ;

    const fail = name => setFailed( names => [ ...names , name ] ) ;

    const put = ( place , { name , number , text } ) =>
    {
        const { setValue : change , value : current , writeElsewhere : other } = latest.current ;

        const { maxLength , value : shown } = field.current ;

        // Cut, an address leads nowhere : the image is left out.
        const fit = ( whole , held ) =>
        {
            if ( maxLength >= 0 && whole.length - held.length + text.length > maxLength )
            {
                fail( name ) ;

                return '' ;
            }

            return text ;
        } ;

        const write = whole =>
        {
            const held = findPlace( whole , place , number ) ;

            return held ? whole.replace( held , () => fit( whole , held ) ) : null ;
        } ;

        const writeOther = text =>
        {
            waiting.current = true ;

            const done = Boolean( other?.( text ) ) ;

            if ( !done )
            {
                waiting.current = false ;
            }

            return done ;
        } ;

        // As it was written, it is in one text only. With other words, the one shown comes first.
        if ( !current?.includes( place ) && writeOther( whole => whole?.includes( place ) ? write( whole ) : null ) )
        {
            return true ;
        }

        const held = findPlace( current , place , number ) ;

        if ( !held )
        {
            return writeOther( write ) ;
        }

        // What the field shows is the latest : the host may be late, or may change the text it shows.
        const inField = findPlace( shown , place , number ) ;

        if ( inField )
        {
            return replaceText( field.current , inField , fit( shown , inField ) ) ;
        }

        waiting.current = true ;
        change( write( current ) ) ;

        return true ;
    } ;

    const write = () =>
    {
        // An accent or a word being composed would be cut.
        if ( composing.current || waiting.current || !field.current )
        {
            return ;
        }

        for ( const [ place , image ] of [ ...ready.current ] )
        {
            if ( put( place , image ) )
            {
                ready.current.delete( place ) ;
                past.current.set( place , { text : image.text , undone : false } ) ;

                // One change at a time : the next one reads the text this one gives.
                return ;
            }
        }
    } ;

    // The text may have been away when its image came : another language was shown.
    useEffect( () =>
    {
        latest.current  = { setValue , value , writeElsewhere } ;
        waiting.current = false ;

        if ( ready.current.size > 0 )
        {
            // Not within the change React is reading : it would miss this one.
            setTimeout( write ) ;
        }
    } ) ;

    const onCompositionStart = () => { composing.current = true ; } ;

    const onCompositionEnd = () =>
    {
        composing.current = false ;

        // Once the field has what was composed.
        setTimeout( write ) ;
    } ;

    /** Goes one step back, or forth, in the history of the browser. Whether the text has changed. */
    const step = way =>
    {
        const { current : input } = field ;

        const { value : before } = input ;

        document.execCommand( way ) ;

        return input.value !== before ;
    } ;

    /**
     * Ctrl+Z on an image gives back the text that held its place, which waits for nothing any more : it goes on
     * to the step before, or after with a redo. When other words were typed between the two, they stay, and
     * that text alone goes.
     */
    const settle = command =>
    {
        const input = field.current ;

        const left = () => input ? [ ...past.current.keys() ].filter( place => input.value.includes( place ) ) : [] ;

        if ( left().length === 0 || input.readOnly || !isFocused( input ) )
        {
            return ;
        }

        stepping.current = true ;

        if ( command === 'redo' || left().every( place => past.current.get( place ).undone ) )
        {
            while ( left().length > 0 && step( command ) ) {}
        }
        else if ( step( 'undo' ) && left().length > 0 )
        {
            step( 'redo' ) ;
        }

        const places = left() ;

        for ( const place of places )
        {
            past.current.get( place ).undone = true ;
            replaceText( input , place , '' ) ;
        }

        if ( places.length > 0 )
        {
            undone.current = { places , value : input.value } ;
        }

        stepping.current = false ;
    } ;

    /**
     * Taking a place out by hand leaves the browser nothing to redo : the images are written again
     * where their places were.
     */
    const restore = () =>
    {
        const input = field.current ;

        const { places , value : left } = undone.current ?? {} ;

        if ( input?.value !== left || input.readOnly || !isFocused( input ) || step( 'redo' ) )
        {
            return ;
        }

        stepping.current = true ;

        let steps = 0 ;

        while ( steps < places.length && step( 'undo' ) )
        {
            steps++ ;
        }

        if ( places.every( place => input.value.includes( place ) ) )
        {
            undone.current = null ;

            for ( const place of places )
            {
                const image = past.current.get( place ) ;
                const end   = input.value.indexOf( place ) + image.text.length ;

                image.undone = false ;
                replaceText( input , place , image.text ) ;

                // After it, as the browser does.
                input.setSelectionRange( end , end ) ;
            }
        }
        else
        {
            while ( steps-- > 0 && step( 'redo' ) ) {}
        }

        stepping.current = false ;
    } ;

    const onRedo = () =>
    {
        const isOurs = undone.current !== null && field.current?.value === undone.current.value ;

        if ( isOurs )
        {
            setTimeout( restore ) ;
        }

        return isOurs ;
    } ;

    const onInput = ( { nativeEvent : { inputType } } ) =>
    {
        const command = { historyRedo : 'redo' , historyUndo : 'undo' }[ inputType ] ;

        if ( command && !stepping.current && past.current.size > 0 )
        {
            // Not within the change React is reading : it would miss the next one.
            setTimeout( settle , 0 , command ) ;
        }
    } ;

    const send = async ( file , place , number ) =>
    {
        const text = await written( upload , file ) ;

        if ( text === null )
        {
            fail( file.name ) ;
        }

        ready.current.set( place , { name : file.name , number , text : text ?? '' } ) ;

        write() ;
    } ;

    /** A name no other place has, one left by an earlier visit neither. */
    const placeOf = ( { name } , text ) =>
    {
        const place = imageMarkdown( { alt : `${ format( sending , name ) } ${ ++rank.current }` , src : '' } ) ;

        return text.includes( place ) ? placeOf( { name } , text ) : [ place , rank.current ] ;
    } ;

    const add = files =>
    {
        if ( !upload || files.length === 0 )
        {
            return ;
        }

        const { maxLength , selectionEnd , selectionStart , value : current } = field.current ;

        const images = files.filter( isImage ) ;
        const places = images.map( file => [ file , ...placeOf( file , current ) ] ) ;
        const text   = places.map( ( [ , place ] ) => place ).join( '\n\n' ) ;

        // Cut, a place would never be found again.
        const fits = !( maxLength >= 0 && current.length - selectionEnd + selectionStart + text.length > maxLength ) ;

        setFailed( ( fits ? files.filter( file => !isImage( file ) ) : files ).map( ( { name } ) => name ) ) ;

        if ( fits && images.length > 0 && insertText( field.current , text ) )
        {
            for ( const [ file , place , number ] of places )
            {
                send( file , place , number ) ;
            }
        }
    } ;

    return { add , failed , onCompositionEnd , onCompositionStart , onInput , onRedo } ;
} ;

export default useImageUpload ;
