import { describe , expect , test } from 'bun:test' ;

import useFileDrop from '../../src/hooks/useFileDrop' ;

import { directory , file } from '../support/folders' ;
import { runHook }          from '../support/hook' ;

const dropOf = ( { files = [] , folders = [] } ) => (
{
    dataTransfer :
    {
        items :
        [
            ...files.map( given => ( { getAsFile : () => given , kind : 'file' , type : given.type , webkitGetAsEntry : () => ( { isDirectory : false } ) } ) ) ,
            ...folders.map( entry => ( { getAsFile : () => null , kind : 'file' , type : '' , webkitGetAsEntry : () => entry } ) ) ,
        ] ,
        types : [ 'Files' ] ,
    } ,
    preventDefault : () => {} ,
    target         : {} ,
} ) ;

const mount = options =>
{
    const taken    = [] ;
    const rejected = [] ;

    const hook = runHook( () => useFileDrop( { onDrop : ( files , { paths } ) => taken.push( ...files.map( given => [ given.name , paths.get( given ) ] ) ) , onReject : list => rejected.push( ...list ) , ...options } ) ) ;

    return { hook , rejected , taken } ;
} ;

describe( 'useFileDrop' , () =>
{
    test( 'a folder is refused, the files beside it are taken at once' , () =>
    {
        const { hook , rejected , taken } = mount( {} ) ;
        hook.current.dropProps.onDrop( dropOf( { files : [ file( 'a.txt' ) ] , folders : [ directory( 'Harbour' , [ 'b.txt' ] ) ] } ) ) ;

        expect( taken ).toEqual( [ [ 'a.txt' , undefined ] ] ) ;
        expect( rejected.map( ( { file : { name } , reason } ) => [ name , reason ] ) ).toEqual( [ [ 'Harbour' , 'folder' ] ] ) ;
        hook.unmount() ;
    } ) ;

    test( 'with folders, their files come with their paths' , async () =>
    {
        const { hook , rejected , taken } = mount( { folders : true } ) ;
        hook.current.dropProps.onDrop( dropOf( { files : [ file( 'a.txt' ) ] , folders : [ directory( 'Harbour' , [ 'b.txt' ] ) ] } ) ) ;

        expect( hook.current.reading ).toBe( true ) ;
        await Bun.sleep( 5 ) ;

        expect( hook.current.reading ).toBe( false ) ;
        expect( taken ).toEqual( [ [ 'a.txt' , undefined ] , [ 'b.txt' , 'Harbour/b.txt' ] ] ) ;
        expect( rejected ).toEqual( [] ) ;
        hook.unmount() ;
    } ) ;

    test( 'a folder fits an accept only when folders are taken' , () =>
    {
        for ( const folders of [ false , true ] )
        {
            const { hook } = mount( { accept : 'image/*' , folders } ) ;
            hook.current.dropProps.onDragEnter( dropOf( { folders : [ directory( 'Harbour' , [] ) ] } ) ) ;
            expect( hook.current.fits ).toBe( folders ) ;
            hook.unmount() ;
        }
    } ) ;

    test( 'nothing is given once unmounted' , async () =>
    {
        const { hook , taken } = mount( { folders : true } ) ;
        hook.current.dropProps.onDrop( dropOf( { folders : [ directory( 'Harbour' , [ 'b.txt' ] ) ] } ) ) ;
        hook.unmount() ;
        await Bun.sleep( 5 ) ;
        expect( taken ).toEqual( [] ) ;
    } ) ;
} ) ;
