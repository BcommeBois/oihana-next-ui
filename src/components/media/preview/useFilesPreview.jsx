'use client' ;

import { useEffect , useRef , useState } from 'react' ;

import fileItem from '../../../helpers/files/fileItem' ;

import Detached from './Detached' ;

/**
 * Opens the files of a list in the viewer, as an album, without sending them.
 *
 * @module components/media/preview/useFilesPreview
 *
 * @param {Array<{ file : Blob , id : string , info? : Object , poster? : string }>} files - `poster` is the address of `info.poster`.
 * @param {Function} [load] - {@link module:components/media/preview/filesViewer} ; without it, nothing opens.
 * @returns {{ failed : boolean , loading : boolean , open : Function|undefined , viewer : React.ReactNode }} `open( id )`, and what to render beside the list.
 */
const useFilesPreview = ( files , load ) =>
{
    const [ Viewer  , setViewer  ] = useState( null ) ;
    const [ current , setCurrent ] = useState( null ) ;
    const [ failed  , setFailed  ] = useState( false ) ;
    const [ loading , setLoading ] = useState( false ) ;
    const [ opened  , setOpened  ] = useState( false ) ;

    // The addresses of the files, by their id : made when the viewer opens, again for a file that was replaced.
    const [ addresses , setAddresses ] = useState( () => new Map() ) ;

    const made = useRef( addresses ) ;

    useEffect( () => () =>
    {
        for ( const { address } of made.current.values() )
        {
            URL.revokeObjectURL( address ) ;
        }
        made.current = new Map() ;
    }
    , [] ) ;

    const open = async id =>
    {
        const next = new Map( files.map( ( { file , id : key } ) =>
        {
            const before = made.current.get( key ) ;
            return [ key , before?.file === file ? before : { address : URL.createObjectURL( file ) , file } ] ;
        } ) ) ;

        for ( const [ key , { address } ] of made.current )
        {
            if ( next.get( key )?.address !== address )
            {
                URL.revokeObjectURL( address ) ;
            }
        }

        made.current = next ;

        setAddresses( next ) ;
        setCurrent( id ) ;
        setFailed( false ) ;

        if ( !Viewer )
        {
            setLoading( true ) ;

            const module = await load().catch( () => null ) ;

            setLoading( false ) ;

            if ( !module )
            {
                setFailed( true ) ;
                return ;
            }

            setViewer( () => module.default ) ;
        }

        setOpened( true ) ;
    } ;

    // A file added while the viewer is open has no address yet : it comes at the next opening.
    const shown = files.filter( ( { id } ) => addresses.has( id ) ) ;

    const viewer = load && Viewer && shown.length > 0 ? (
        <Detached>
            <Viewer
                index         = { Math.max( 0 , shown.findIndex( ( { id } ) => id === current ) ) }
                info
                items         = { shown.map( ( { file , id , info , poster } ) => fileItem( file , { id , info , poster , src : addresses.get( id ).address } ) ) }
                navigation    = { shown.length > 1 }
                onClose       = { () => setOpened( false ) }
                onIndexChange = { rank => setCurrent( shown[ rank ].id ) }
                open          = { opened }
            />
        </Detached>
    ) : null ;

    return { failed , loading , open : load ? open : undefined , viewer } ;
} ;

export default useFilesPreview ;
