import '../../support/react' ;

import { afterEach , beforeEach , describe , expect , test } from 'bun:test' ;

import { isValidElement } from 'react' ;

import DisplayContext from '../../../src/contexts/display/context' ;
import LangContext    from '../../../src/contexts/lang/context' ;
import LocaleContext  from '../../../src/contexts/locale/context' ;

import AssignmentEditorModal from '../../../src/components/assignments/AssignmentEditorModal' ;
import ChoiceTiles           from '../../../src/components/choices/ChoiceTiles' ;
import ColorPicker           from '../../../src/components/colors/ColorPicker' ;
import PdfViewerContext      from '../../../src/components/documents/context' ;
import PdfToolbar            from '../../../src/components/documents/PdfToolbar' ;
import Grid                  from '../../../src/components/layouts/Grid' ;
import Layout                from '../../../src/components/layouts/Layout' ;
import Masonry               from '../../../src/components/layouts/Masonry' ;
import SortableFlex          from '../../../src/components/layouts/SortableFlex' ;
import SortableGrid          from '../../../src/components/layouts/SortableGrid' ;
import SortableMasonry       from '../../../src/components/layouts/SortableMasonry' ;
import InputGeoPoint         from '../../../src/components/maps/InputGeoPoint' ;
import MapFrame              from '../../../src/components/maps/MapFrame' ;
import ToolbarDisclosure     from '../../../src/components/panels/ToolbarDisclosure' ;
import IconFamilyCards       from '../../../src/components/pickers/IconFamilyCards' ;
import PickerTrigger         from '../../../src/components/pickers/PickerTrigger' ;
import RadioGroup            from '../../../src/components/radios/RadioGroup' ;
import RecentChipsBar        from '../../../src/components/recent/RecentChipsBar' ;
import Timeline              from '../../../src/components/timeline/Timeline' ;
import Blockquote            from '../../../src/components/typography/Blockquote' ;

import useRoom from '../../../src/themes/hooks/useRoom' ;

import { findElement , runHook } from '../../support/hook' ;

const NOTHING = () => {} ;

const host = Object.fromEntries( [ 'document' , 'window' ].map( name => [ name , globalThis[ name ] ] ) ) ;

let heard = 0 ;
let width = 1280 ;

const notify = new Set() ;

beforeEach( () =>
{
    heard = 0 ;
    width = 1280 ;

    notify.clear() ;

    const matchMedia = query =>
    ( {
        addEventListener    : ( _type , run ) => { heard++ ; notify.add( run ) ; } ,
        matches             : width >= Number.parseFloat( query.split( ':' )[ 1 ] ) ,
        removeEventListener : () => { heard-- ; } ,
    } ) ;

    globalThis.document = Object.assign( new EventTarget() , { activeElement : null , getElementById : () => null } ) ;
    globalThis.window   = Object.assign( new EventTarget() , { innerHeight : 800 , innerWidth : width , matchMedia } ) ;
} ) ;

afterEach( () => Object.assign( globalThis , host ) ) ;

const VIEWER = { canZoomIn : true , canZoomOut : true , fit : 'width' , labels : {} , page : 1 , pages : 3 , zoom : 1 } ;

const contexts = scale => new Map
( [
    [ DisplayContext   , { levels : [] , scale , text : scale * 100 } ] ,
    [ LangContext      , { lang : 'en' , languages : [ 'en' ] , setLang : NOTHING } ] ,
    [ LocaleContext    , { getLocale : ( _path , value ) => value } ] ,
    [ PdfViewerContext , VIEWER ] ,
] ) ;

const run = ( hook , scale ) => runHook( hook , contexts( scale ) ) ;

/** Every class name of what a component draws by itself. */
const classesOf = ( { props , type } , scale ) =>
{
    const found = [] ;

    const visit = node =>
    {
        if ( Array.isArray( node ) )
        {
            node.forEach( visit ) ;
        }
        else if ( isValidElement( node ) )
        {
            found.push( node.props.className ) ;
            Object.values( node.props ).forEach( visit ) ;
        }
    } ;

    visit( run( () => type( props ) , scale ).current ) ;

    return found.filter( Boolean ).join( ' | ' ) ;
} ;

describe( 'useRoom' , () =>
{
    test( 'unknown at 100 %, then the one left by the size of the texts' , () =>
    {
        expect( [ 1 , 1.25 , 1.5 , 2 ].map( scale => run( useRoom , scale ).current ) ).toEqual( [ null , 'lg' , 'md' , 'sm' ] ) ;

        width = 375 ;

        expect( run( useRoom , 2 ).current ).toBe( 'xs' ) ;

        width = 3840 ;

        expect( run( useRoom , 2 ).current ).toBe( 'xxl' ) ;
    } ) ;

    test( 'it follows the window, and listens to nothing at 100 %' , () =>
    {
        run( useRoom , 1 ) ;

        expect( heard ).toBe( 0 ) ;

        const room = run( useRoom , 2 ) ;

        expect( heard ).toBe( 5 ) ;

        width = 2560 ;

        for ( const tell of notify )
        {
            tell() ;
        }

        expect( room.current ).toBe( 'xl' ) ;
    } ) ;
} ) ;

const columnsOf = ( element , scale ) =>
{
    const grid = findElement( run( () => element.type( element.props ) , scale ).current , ( { type } ) => type === Grid ) ;

    return { drawn : grid.props.cols , filled : [ grid.props.children ].flat().filter( Boolean ).length } ;
} ;

const COLUMNS = { xs : 2 , md : 3 } ;

describe( 'the grids' , () =>
{
    const cards = [ 1 , 2 , 3 , 4 , 5 , 6 ] ;

    const masonry  = <Masonry columns={ COLUMNS }>{ cards }</Masonry> ;
    const sortable = <SortableMasonry columns={ COLUMNS } defaultItems={ cards } renderItem={ NOTHING } /> ;

    test.each( [ [ 'Masonry' , masonry ] , [ 'SortableMasonry' , sortable ] ] )( '%s draws as many columns as it fills' , ( _name , element ) =>
    {
        expect( columnsOf( element , 1 ) ).toEqual( { drawn : COLUMNS , filled : 3 } ) ;
        expect( columnsOf( element , 1.5 ) ).toEqual( { drawn : 3 , filled : 3 } ) ;
        expect( columnsOf( element , 2 ) ).toEqual( { drawn : 2 , filled : 2 } ) ;
    } ) ;

    test( 'Layout and SortableGrid have the columns of the room that is left' , () =>
    {
        const layout = <Layout columns={ { xs : 1 , md : 2 , xl : 3 } } display="grid">card</Layout> ;
        const grid   = <SortableGrid cols={ { xs : 1 , md : 2 , xl : 3 } } defaultItems={ cards } renderItem={ NOTHING } /> ;

        for ( const element of [ layout , grid ] )
        {
            expect( [ 1 , 1.5 , 2 ].map( scale => columnsOf( element , scale ).drawn ) ).toEqual( [ { xs : 1 , md : 2 , xl : 3 } , 2 , 1 ] ) ;
        }
    } ) ;

    test( 'a row goes back to a column' , () =>
    {
        const direction = { xs : 'col' , md : 'row' } ;

        const directionOf = ( { props , type } , scale ) => findElement( run( () => type( props ) , scale ).current , element => element.props.direction !== undefined ).props.direction ;

        const layout = <Layout direction={ direction }>card</Layout> ;
        const flex   = <SortableFlex defaultItems={ cards } direction={ direction } renderItem={ NOTHING } /> ;

        for ( const element of [ layout , flex ] )
        {
            expect( directionOf( element , 1 ) ).toBe( direction ) ;
            expect( directionOf( element , 2 ) ).toBe( 'col' ) ;
        }
    } ) ;
} ) ;

const options  = [ { label : 'A' , value : 'a' } , { label : 'B' , value : 'b' } ] ;
const families = [ { id : 'a' , label : 'A' } ] ;
const viewed   = [ { key : 'a' , name : 'A' } ] ;

const aside    = <AssignmentEditorModal attached={ [] } onSave={ NOTHING } /> ;
const chips    = <RecentChipsBar hrefOf={ () => '/' } items={ viewed } onClear={ NOTHING } onRemove={ NOTHING } /> ;
const colors   = <ColorPicker orientation="horizontal" /> ;
const cards    = <IconFamilyCards families={ families } id="f" label="Families" onSelect={ NOTHING } open value="a" /> ;
const filters  = <ToolbarDisclosure>filters</ToolbarDisclosure> ;
const map      = <MapFrame legend={ { items : [ { label : 'A' } ] , position : 'right' } }>map</MapFrame> ;
const pdf      = <PdfToolbar /> ;
const point    = <InputGeoPoint showMap={ false } /> ;
const quote    = <Blockquote>quote</Blockquote> ;
const radios   = <RadioGroup layout="grid" name="r" options={ options } /> ;
const tiles    = <ChoiceTiles aria-label="Tiles" columns={ 3 } options={ options } /> ;
const timeline = <Timeline items={ [ { title : 'A' } ] } responsive /> ;
const trigger  = <PickerTrigger onOpen={ NOTHING } title="A" /> ;

describe( 'the components' , () =>
{
    test.each
    ( [
        // 800 px, so the room of 400 at 200 %.
        [ 'AssignmentEditorModal' , aside    , 'hidden md:block text-xs'           , 'hidden text-xs' ] ,
        [ 'Blockquote'            , quote    , 'flex flex-col md:flex-row'         , 'flex flex-col items-center' ] ,
        [ 'ChoiceTiles'           , tiles    , 'gap-2 grid-cols-1 sm:grid-cols-3'  , 'gap-2 grid-cols-1' ] ,
        [ 'ColorPicker'           , colors   , 'flex-col sm:flex-row'              , 'items-start flex-col' ] ,
        [ 'IconFamilyCards'       , cards    , 'grid-cols-2 sm:grid-cols-3'        , 'p-0.5 grid-cols-2' ] ,
        [ 'InputGeoPoint'         , point    , 'grid gap-3 sm:grid-cols-2'         , 'grid gap-3' ] ,
        [ 'MapFrame'              , map      , 'flex-col gap-3 sm:flex-row'        , 'flex w-full flex-col gap-3' ] ,
        [ 'PdfToolbar'            , pdf      , 'hidden sm:inline-flex'             , 'hidden' ] ,
        [ 'PickerTrigger'         , trigger  , 'hidden sm:inline'                  , 'hidden' ] ,
        [ 'RadioGroup'            , radios   , 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3' , 'grid grid-cols-1 gap-3' ] ,
        [ 'RecentChipsBar'        , chips    , 'hidden md:flex flex-wrap'          , 'hidden flex-wrap' ] ,
        [ 'Timeline'              , timeline , 'max-md:timeline-compact'           , 'timeline-compact' ] ,
        [ 'ToolbarDisclosure'     , filters  , 'max-sm:sr-only'                    , 'sr-only' ] ,
    ] )( '%s : by breakpoint at 100 %, in its narrow shape when the room is missing' , ( _name , element , wide , narrow ) =>
    {
        width = 800 ;

        expect( classesOf( element , 1 ) ).toContain( wide ) ;

        const larger = classesOf( element , 2 ) ;

        expect( larger ).not.toContain( wide ) ;
        expect( larger.split( ' | ' ).some( classes => `${ classes } `.includes( `${ narrow } ` ) ) ).toBe( true ) ;
    } ) ;

    test.each
    ( [
        [ 'ChoiceTiles'       , tiles    , 'gap-2 grid-cols-3' ] ,
        [ 'ColorPicker'       , colors   , 'items-start flex-row' ] ,
        [ 'InputGeoPoint'     , point    , 'grid gap-3 grid-cols-2' ] ,
        [ 'MapFrame'          , map      , 'flex w-full flex-row' ] ,
        [ 'PdfToolbar'        , pdf      , 'inline-flex' ] ,
        [ 'PickerTrigger'     , trigger  , 'inline' ] ,
        [ 'RadioGroup'        , radios   , 'grid grid-cols-3 gap-3' ] ,
    ] )( '%s : in its wide shape on a screen that has the room' , ( _name , element , wide ) =>
    {
        width = 2560 ;

        expect( classesOf( element , 2 ) ).toContain( wide ) ;
    } ) ;

    test( 'the chips become one line, never the two of them' , () =>
    {
        width = 800 ;

        expect( classesOf( chips , 2 ) ).toContain( 'flex items-stretch' ) ;

        width = 2560 ;

        expect( classesOf( chips , 2 ) ).toContain( 'flex flex-wrap' ) ;
        expect( classesOf( chips , 2 ) ).toContain( 'hidden items-stretch' ) ;
    } ) ;
} ) ;
