import { afterAll , beforeEach , describe , expect , mock , test } from 'bun:test' ;

import * as engine from '../../../src/components/documents/engine' ;

const ENGINE = '../../../src/components/documents/engine' ;

const actual = { ...engine } ;

const { document : page } = globalThis ;

let closed ;
let loadPdf ;

mock.module( ENGINE , () => ( { ...actual , loadPdf : ( ...args ) => loadPdf( ...args ) } ) ) ;

const { default : readPdfInfo } = await import( '../../../src/helpers/pdf/readPdfInfo' ) ;

const FILE = new File( [ 'x' ] , 'plan.pdf' , { type : 'application/pdf' } ) ;

/**
 * An opened document of four pages.
 *
 * @param {Object} [options]
 * @param {Function} [options.getPage]
 * @param {Function} [options.render]
 * @returns {Object}
 */
const pdfOf = ( { getPage , render = () => Promise.resolve() } = {} ) =>
( {
    getPage     : getPage ?? ( async () => ( { getViewport : ( { scale } ) => ( { height : 100 * scale , width : 200 * scale } ) , render : () => ( { promise : render() } ) } ) ) ,
    loadingTask : { destroy : () => { closed += 1 ; } } ,
    numPages    : 4 ,
} ) ;

/**
 * A page whose canvas gives this blob.
 *
 * @param {?Blob} blob
 */
const canvasGives = blob =>
{
    globalThis.document = { createElement : () => ( { getContext : () => ( { fillRect : () => {} } ) , toBlob : done => done( blob ) } ) } ;
} ;

beforeEach( () =>
{
    closed  = 0 ;
    loadPdf = async () => pdfOf() ;

    canvasGives( new Blob( [ 'image' ] , { type : 'image/jpeg' } ) ) ;
} ) ;

afterAll( () =>
{
    mock.module( ENGINE , () => actual ) ;

    if ( page )
    {
        globalThis.document = page ;
    }
    else
    {
        delete globalThis.document ;
    }
} ) ;

describe( 'readPdfInfo' , () =>
{
    test( 'the pages and the first one as an image, or the pages alone' , async () =>
    {
        const { pages , poster } = await readPdfInfo( FILE ) ;

        expect( pages ).toBe( 4 ) ;
        expect( poster.name ).toBe( 'plan.jpg' ) ;

        expect( await readPdfInfo( FILE , { poster : false } ) ).toEqual( { pages : 4 , poster : undefined } ) ;
        expect( closed ).toBe( 2 ) ;
    } ) ;

    test( 'the pages are kept when the first one cannot be drawn' , async () =>
    {
        loadPdf = async () => pdfOf( { render : () => Promise.reject( new Error( 'no decoder' ) ) } ) ;

        expect( await readPdfInfo( FILE ) ).toEqual( { pages : 4 , poster : undefined } ) ;

        loadPdf = async () => pdfOf() ;
        canvasGives( null ) ;

        expect( await readPdfInfo( FILE ) ).toEqual( { pages : 4 , poster : undefined } ) ;
        expect( closed ).toBe( 2 ) ;
    } ) ;

    test( 'a file that cannot be read rejects, and so does one whose first page is broken' , async () =>
    {
        loadPdf = () => Promise.reject( new Error( 'No password given' ) ) ;

        await expect( readPdfInfo( FILE ) ).rejects.toThrow( 'No password given' ) ;

        loadPdf = async () => pdfOf( { getPage : () => Promise.reject( new Error( 'wrong type of object' ) ) } ) ;

        await expect( readPdfInfo( FILE ) ).rejects.toThrow( 'wrong type of object' ) ;
        expect( closed ).toBe( 1 ) ;
    } ) ;

    test( 'stopped while the page is drawn, it rejects' , async () =>
    {
        const controller = new AbortController() ;

        loadPdf = async () => pdfOf( { render : () =>
        {
            controller.abort() ;
            return Promise.reject( new Error( 'Worker was destroyed' ) ) ;
        } } ) ;

        await expect( readPdfInfo( FILE , { signal : controller.signal } ) ).rejects.toMatchObject( { name : 'AbortError' } ) ;
        expect( closed ).toBe( 1 ) ;
    } ) ;
} ) ;
