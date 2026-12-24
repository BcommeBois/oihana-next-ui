'use client' ;

/**
 * The codes of a photo the user chooses : what the `photo` button of
 * {@link module:components/barcodes/BarcodeScanner} does, without the drawing.
 *
 * One code is given at once. Several are left to the user, who chooses ; and so is
 * a linear code read from a small image, which may be misread.
 *
 * @module components/barcodes/hooks/usePhotoReading
 *
 * @param {Object} options
 * @param {boolean} [options.active=true] - `false` drops the photo being read.
 * @param {'auto'|'native'|'zxing'} [options.engine='auto']
 * @param {string[]} [options.formats] - Defaults to `PHOTO_FORMATS`.
 * @param {Function} [options.onDetect] - `( reading ) => void`, with `source` at `'photo'`.
 * @returns {{ choose : Function , codes : Object[] , read : Function , reset : Function , small : boolean , status : string }}
 *
 * @example
 * ```jsx
 * const { choose , codes , read , status } = usePhotoReading( { onDetect : ( { value } ) => open( value ) } ) ;
 *
 * return <input accept="image/*" onChange={ event => read( event.target.files[ 0 ] ) } type="file" /> ;
 * ```
 */

import { useEffect , useRef , useState } from 'react' ;

import isMatrixCode  from '../../../helpers/barcodes/isMatrixCode' ;
import readImageSize from '../../../helpers/images/readImageSize' ;

import { UNREADABLE } from '../../../helpers/barcodes/CodeReadingError' ;

import detectInImage , { SMALL_IMAGE } from '../engine/detectInImage' ;

import { IDLE , PHOTO_CHOICE , PHOTO_NONE , PHOTO_READING } from '../scannerStatus' ;

/** Where a reading comes from. */
export const PHOTO = 'photo' ;

const NOTHING = { codes : [] , small : false , status : IDLE } ;

const usePhotoReading = ( { active = true , engine , formats , onDetect } ) =>
{
    const [ state , setState ] = useState( NOTHING ) ;

    // The photo being read : another one, or a scanner that closes, drops it.
    const turn = useRef( 0 ) ;

    const latest = useRef( onDetect ) ;

    useEffect( () =>
    {
        latest.current = onDetect ;
    }
    , [ onDetect ] ) ;

    const reset = () =>
    {
        turn.current++ ;
        setState( NOTHING ) ;
    } ;

    useEffect( () =>
    {
        if ( active )
        {
            return () =>
            {
                turn.current++ ;
                setState( NOTHING ) ;
            } ;
        }
    }
    , [ active ] ) ;

    const choose = code =>
    {
        reset() ;
        latest.current?.( { ...code , source : PHOTO } ) ;
    } ;

    const read = async file =>
    {
        if ( !file )
        {
            return ;
        }

        const mine = ++turn.current ;

        setState( { ...NOTHING , status : PHOTO_READING } ) ;

        let next ;

        try
        {
            const codes = await detectInImage( file , { engine , formats } ) ;

            const { height , width } = await readImageSize( file ) ;

            const small = Math.max( height , width ) < SMALL_IMAGE ;

            next = { codes , small , status : codes.length > 0 ? PHOTO_CHOICE : PHOTO_NONE } ;
        }
        catch ( { reason } )
        {
            next = { ...NOTHING , status : reason ?? UNREADABLE } ;
        }

        if ( mine !== turn.current )
        {
            return ;
        }

        const { codes , small } = next ;

        if ( codes.length === 1 && ( !small || isMatrixCode( codes[ 0 ].format ) ) )
        {
            choose( codes[ 0 ] ) ;
            return ;
        }

        setState( next ) ;
    } ;

    return { ...state , choose , read , reset } ;
} ;

export default usePhotoReading ;
