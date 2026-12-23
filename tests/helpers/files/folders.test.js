import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import droppedItems   from '../../../src/helpers/files/droppedItems' ;
import folderOf       from '../../../src/helpers/files/folderOf' ;
import isHiddenPath   from '../../../src/helpers/files/isHiddenPath' ;
import pastedFiles    from '../../../src/helpers/files/pastedFiles' ;
import pasteTarget    from '../../../src/helpers/files/pasteTarget' ;
import pickedFolder   from '../../../src/helpers/files/pickedFolder' ;
import readFolders    from '../../../src/helpers/files/readFolders' ;

import { directory , file , fileEntry } from '../../support/folders' ;

const item = ( { entry , given } ) => ( { getAsFile : () => given ?? null , kind : 'file' , webkitGetAsEntry : () => entry ?? null } ) ;

const root = entry => ( { entry , name : entry.name } ) ;

const reasons = rejected => rejected.map( ( { file : { name } , reason } ) => [ name , reason ] ) ;

describe( 'droppedItems' , () =>
{
    test( 'the folders apart from the files' , () =>
    {
        const a      = file( 'a.txt' ) ;
        const folder = directory( 'Harbour' , [] ) ;

        const { files , folders } = droppedItems( { items : [ item( { entry : fileEntry( 'a.txt' ) , given : a } ) , { kind : 'string' } , item( { entry : folder } ) ] } ) ;

        expect( files ).toEqual( [ a ] ) ;
        expect( folders ).toEqual( [ { entry : folder , name : 'Harbour' } ] ) ;
    } ) ;

    test( 'a browser without entries gives its files' , () =>
    {
        const a = file( 'a.txt' ) ;
        expect( droppedItems( { files : [ a ] , items : [ { kind : 'file' } ] } ) ).toEqual( { files : [ a ] , folders : [] } ) ;
        expect( droppedItems( null ) ).toEqual( { files : [] , folders : [] } ) ;
    } ) ;
} ) ;

describe( 'readFolders' , () =>
{
    test( 'every file with its path, by name, the hidden ones passed over' , async () =>
    {
        const harbour = directory( 'Harbour' , [ 'c10.txt' , '.DS_Store' , [ 'b' , [ 'b.txt' , 'Thumbs.db' ] ] , [ '.git' , [ 'config' ] ] , 'c2.txt' ] ) ;

        const { files , rejected } = await readFolders( [ root( harbour ) ] ) ;

        expect( files.map( ( { path } ) => path ) ).toEqual( [ 'Harbour/b/b.txt' , 'Harbour/c2.txt' , 'Harbour/c10.txt' ] ) ;
        expect( files[ 0 ].file.name ).toBe( 'b.txt' ) ;
        expect( rejected ).toEqual( [] ) ;
    } ) ;

    test( 'a folder of more files than the browser gives at once' , async () =>
    {
        const names = Array.from( { length : 250 } , ( _ , rank ) => `${ rank }.txt` ) ;
        expect( ( await readFolders( [ root( directory( 'Many' , names ) ) ] ) ).files ).toHaveLength( 250 ) ;
    } ) ;

    test( 'stops at the limit, and says it — not when there are just as many' , async () =>
    {
        const folder = () => root( directory( 'Many' , [ 'a' , 'b' , 'c' ] ) ) ;

        const over = await readFolders( [ folder() ] , { limit : 2 } ) ;
        expect( over.files ).toHaveLength( 2 ) ;
        expect( reasons( over.rejected ) ).toEqual( [ [ 'Many' , 'folderLimit' ] ] ) ;

        expect( ( await readFolders( [ folder() ] , { limit : 3 } ) ).rejected ).toEqual( [] ) ;
    } ) ;

    test( 'an empty folder and a file that cannot be opened are said' , async () =>
    {
        const { files , rejected } = await readFolders( [ root( directory( 'Empty' , [ '.DS_Store' ] ) ) , root( directory( 'Harbour' , [ 'a.txt' , '!locked.txt' ] ) ) ] ) ;

        expect( files ).toHaveLength( 1 ) ;
        expect( reasons( rejected ) ).toEqual( [ [ 'Empty' , 'emptyFolder' ] , [ 'Harbour/!locked.txt' , 'unreadable' ] ] ) ;
    } ) ;

    test( 'the signal rejects' , async () =>
    {
        expect( readFolders( [ root( directory( 'Harbour' , [ 'a' ] ) ) ] , { signal : AbortSignal.abort() } ) ).rejects.toThrow() ;
    } ) ;
} ) ;

describe( 'pickedFolder' , () =>
{
    const chosen = path => Object.assign( file( path.split( '/' ).at( -1 ) ) , { webkitRelativePath : path } ) ;

    test( 'keeps the paths, passes over the hidden files, even in a folder that is hidden itself' , () =>
    {
        const { files , rejected } = pickedFolder( [ chosen( '.config/a.txt' ) , chosen( '.config/.DS_Store' ) , chosen( '.config/in/b.txt' ) ] ) ;

        expect( files.map( ( { path } ) => path ) ).toEqual( [ '.config/a.txt' , '.config/in/b.txt' ] ) ;
        expect( rejected ).toEqual( [] ) ;
    } ) ;

    test( 'the limit, a folder of hidden files, nothing' , () =>
    {
        expect( reasons( pickedFolder( [ chosen( 'H/a' ) , chosen( 'H/b' ) ] , { limit : 1 } ).rejected ) ).toEqual( [ [ 'H' , 'folderLimit' ] ] ) ;
        expect( reasons( pickedFolder( [ chosen( 'H/.DS_Store' ) ] ).rejected ) ).toEqual( [ [ 'H' , 'emptyFolder' ] ] ) ;
        expect( pickedFolder( [] ) ).toEqual( { files : [] , rejected : [] } ) ;
    } ) ;
} ) ;

test( 'isHiddenPath and folderOf' , () =>
{
    expect( isHiddenPath( 'Harbour/.git/config' ) ).toBe( true ) ;
    expect( isHiddenPath( 'Harbour/Thumbs.db' ) ).toBe( true ) ;
    expect( isHiddenPath( 'Harbour/a.b.txt' ) ).toBe( false ) ;
    expect( folderOf( 'Harbour/2026/boat.jpg' ) ).toBe( 'Harbour/2026' ) ;
    expect( folderOf( 'boat.jpg' ) ).toBe( '' ) ;
    expect( folderOf( undefined ) ).toBe( '' ) ;
} ) ;

describe( 'pastedFiles' , () =>
{
    // Bun keeps the name of the first one when a file is made from another, a browser does not.
    const RealFile = globalThis.File ;

    beforeEach( () =>
    {
        globalThis.File = class { constructor( parts , name , options ) { Object.assign( this , { name , parts } , options ) ; } } ;
    } ) ;

    afterEach( () =>
    {
        globalThis.File = RealFile ;
    } ) ;

    const now  = new Date( 2026 , 11 , 23 , 14 , 5 , 9 ) ;
    const shot = ( name , lastModified = now.getTime() ) => new File( [ 'x' ] , name , { lastModified , type : 'image/png' } ) ;

    test( 'a screenshot takes the date and the time, a second one a rank' , () =>
    {
        const { files } = pastedFiles( { files : [ shot( 'image.png' ) , shot( 'image.png' ) ] } , now ) ;
        const [ later ] = pastedFiles( { files : [ shot( 'image.png' ) ] } , now ).files ;

        expect( files.map( ( { name } ) => name ) ).toEqual( [ 'image-2026-12-23-140509.png' , 'image-2026-12-23-140509-2.png' ] ) ;
        expect( later.name ).toBe( 'image-2026-12-23-140509-3.png' ) ;
        expect( files[ 0 ].type ).toBe( 'image/png' ) ;
        expect( files[ 0 ].parts ).toHaveLength( 1 ) ;
    } ) ;

    test( 'a file with a name keeps it, and an old « image.png » too' , () =>
    {
        const { files } = pastedFiles( { files : [ shot( 'boat.png' ) , shot( 'image.png' , now.getTime() - 60000 ) ] } , now ) ;
        expect( files.map( ( { name } ) => name ) ).toEqual( [ 'boat.png' , 'image.png' ] ) ;
    } ) ;
} ) ;

describe( 'pasteTarget' , () =>
{
    const element = ( rank , inside = [] , visible = true ) =>
    {
        const node =
        {
            checkVisibility         : () => visible ,
            compareDocumentPosition : other => other.rank > rank ? 4 : 2 ,
            contains                : other => other === node || inside.includes( other ) ,
            rank ,
        } ;
        return node ;
    } ;

    const button = {} ;
    const first  = { element : element( 1 ) } ;
    const second = { element : element( 2 , [ button ] ) } ;

    test( 'the one that holds the keyboard, or else the first of the page' , () =>
    {
        expect( pasteTarget( [ second , first ] , { focused : button } ) ).toBe( second ) ;
        expect( pasteTarget( [ second , first ] , { focused : {} } ) ).toBe( first ) ;
        expect( pasteTarget( [] ) ).toBeNull() ;
    } ) ;

    test( 'the inner one of two' , () =>
    {
        const outer = { element : element( 0 , [ button , second.element ] ) } ;
        expect( pasteTarget( [ outer , second ] , { focused : button } ) ).toBe( second ) ;
    } ) ;

    test( 'neither a hidden one, nor one behind a modal, nor one without an element' , () =>
    {
        const hidden = { element : element( 0 , [] , false ) } ;
        const modal  = element( 3 , [ second.element ] ) ;

        expect( pasteTarget( [ { element : null } , hidden , first ] ) ).toBe( first ) ;
        expect( pasteTarget( [ first , second ] , { modal } ) ).toBe( second ) ;
        expect( pasteTarget( [ first ] , { modal } ) ).toBeNull() ;
    } ) ;
} ) ;
