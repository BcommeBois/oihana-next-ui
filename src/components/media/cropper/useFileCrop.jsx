'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import { isCroppable } from '../../../helpers/images/cropImage' ;

import useModal from '../../modals/hooks/useModal' ;
import Detached from '../preview/Detached' ;

/**
 * Some systems give no type to the photo of a phone.
 */
const PHOTO = /\.hei[cf]$/i ;

const isImage = file => file?.type ? file.type.startsWith( 'image/' ) : PHOTO.test( file?.name ?? '' ) ;

const load = () => import( '../ImageCropperModal' ).then( module => module.default ) ;

/**
 * The dialog of one image, open as soon as it is there. `onDone` is called once it is
 * closed, so that the next one does not hear it close.
 */
const Asked = ( { Modal , onDone , ...rest } ) =>
{
    const result = useRef( null ) ;

    const { modalRef } = useModal( { onClose : () => onDone( result.current ) , openOnMount : true } ) ;

    return (
        <Modal
            { ...rest }
            onCrop = { value =>
            {
                result.current = value ;
            } }
            ref    = { modalRef }
        />
    ) ;
} ;

/**
 * Crops the images of a list, one at a time, in a dialog loaded at the first one.
 *
 * An image cropped again opens from the one it came from, with its frame : nothing is
 * lost by cropping too much. `follow` says which file another was made of.
 *
 * @module components/media/cropper/useFileCrop
 *
 * @param {boolean|Object} [crop=false] - The props of {@link module:components/media/ImageCropperModal}, and `required`.
 * @param {{ minHeight? : number , minWidth? : number }} [rules] - The least size, when `crop` says none.
 * @returns {{ ask : Function , can : Function , failed : boolean , follow : Function , mustAsk : Function , modal : React.ReactNode }} `ask( file )` gives what `onCrop` gets, or `null` when it was given up.
 */
const useFileCrop = ( crop = false , { minHeight , minWidth } = {} ) =>
{
    const { required = false , ...settings } = crop === true ? {} : crop || {} ;

    const [ Modal   , setModal   ] = useState( null ) ;
    const [ failed  , setFailed  ] = useState( false ) ;
    const [ request , setRequest ] = useState( null ) ;

    // What each file was made of : `{ source , value }`.
    const origins = useRef( null ) ;
    origins.current ??= new WeakMap() ;

    const rank    = useRef( 0 ) ;
    const mounted = useRef( false ) ;

    useEffect( () =>
    {
        mounted.current = true ;
        return () =>
        {
            mounted.current = false ;
        } ;
    }
    , [] ) ;

    const ask = async file =>
    {
        setFailed( false ) ;

        if ( !Modal )
        {
            const loaded = await load().catch( () => null ) ;

            if ( !mounted.current )
            {
                return null ;
            }

            if ( !loaded )
            {
                setFailed( true ) ;
                return null ;
            }

            setModal( () => loaded ) ;
        }

        const { source , value } = origins.current.get( file ) ?? { source : file } ;

        rank.current += 1 ;

        const result = await new Promise( resolve => setRequest( { id : rank.current , resolve , source , value } ) ) ;

        if ( result )
        {
            const { crop : frame , flip , rotation } = result ;
            origins.current.set( result.file , { source , value : { crop : frame , flip , rotation } } ) ;
        }

        return result ;
    } ;

    const follow = ( from , to ) =>
    {
        const origin = origins.current.get( from ) ?? ( isImage( from ) && isCroppable( from ) ? { source : from } : null ) ;

        if ( origin )
        {
            origins.current.set( to , origin ) ;
        }
    } ;

    const modal = Modal && request ? (
        <Detached>
            <Asked
                minHeight    = { minHeight }
                minWidth     = { minWidth }
                { ...settings }
                defaultValue = { request.value ?? settings.defaultValue }
                file         = { request.source }
                key          = { request.id }
                Modal        = { Modal }
                onDone       = { request.resolve }
            />
        </Detached>
    ) : null ;

    return {
        ask ,
        can     : file => Boolean( crop ) && isImage( file ) && isCroppable( file ) ,
        failed ,
        follow ,
        modal ,
        // A GIF is asked for too : the dialog says why it is not taken.
        mustAsk : file => required && isImage( file ) ,
    } ;
} ;

export default useFileCrop ;
