'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import useModal from '../../modals/hooks/useModal' ;
import Detached from './Detached' ;

/**
 * The dialog of one file, open as soon as it is there. `onDone` is called once it is
 * closed, so that the next one does not hear it close.
 */
const Asked = ( { event , Modal , onDone , ...rest } ) =>
{
    const result = useRef( null ) ;

    const { modalRef } = useModal( { onClose : () => onDone( result.current ) , openOnMount : true } ) ;

    const done =
    {
        [ event ] : value =>
        {
            result.current = value ;
        } ,
    } ;

    return <Modal { ...rest } { ...done } ref={ modalRef } /> ;
} ;

/**
 * Changes the files of a list, one at a time, in a dialog loaded at the first one.
 *
 * A file changed again opens from the one it came from, as it was left : nothing is lost
 * by cutting too much. `follow` says which file another was made of.
 *
 * @module components/media/preview/useFileEdit
 *
 * @param {Object} options
 * @param {string} options.event - The prop of the dialog that gets what was done : `onCrop`, `onTrim`.
 * @param {Function} options.keep - `( result ) => Object`, what opens the dialog again as it was left : its `defaultValue`.
 * @param {Function} options.load - `() => Promise`, the dialog itself.
 * @param {Object} [options.settings] - Its props.
 * @returns {{ ask : Function , failed : boolean , follow : Function , modal : React.ReactNode }} `ask( file , known , once )` gives what the dialog gave, or `null` when it was given up ; `known` are the props that go with this file, `once` those of this opening alone. `follow( from , to , first )`, where `first` says that `from` may be an original.
 */
const useFileEdit = ( { event , keep , load , settings } ) =>
{
    const [ Modal   , setModal   ] = useState( null ) ;
    const [ failed  , setFailed  ] = useState( false ) ;
    const [ request , setRequest ] = useState( null ) ;

    // What each file was made of : `{ known , source , value }`.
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

    const ask = async ( file , known , once ) =>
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

        const origin = origins.current.get( file ) ?? { known , source : file } ;

        rank.current += 1 ;

        const result = await new Promise( resolve => setRequest( { ...origin , id : rank.current , once , resolve } ) ) ;

        if ( result )
        {
            origins.current.set( result.file , { ...origin , value : keep( result ) } ) ;
        }

        return result ;
    } ;

    const follow = ( from , to , first ) =>
    {
        const origin = origins.current.get( from ) ?? ( first ? { source : from } : null ) ;

        if ( origin )
        {
            origins.current.set( to , origin ) ;
        }
    } ;

    const modal = Modal && request ? (
        <Detached>
            <Asked
                { ...settings }
                { ...request.known }
                { ...request.once }
                defaultValue = { request.value ?? settings?.defaultValue }
                event        = { event }
                file         = { request.source }
                key          = { request.id }
                Modal        = { Modal }
                onDone       = { request.resolve }
            />
        </Detached>
    ) : null ;

    return { ask , failed , follow , modal } ;
} ;

export default useFileEdit ;
