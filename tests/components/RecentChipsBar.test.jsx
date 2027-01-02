import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import { MdClose , MdDeleteOutline } from 'react-icons/md' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import RecentChipsBar from '../../src/components/recent/RecentChipsBar' ;

import BottomSheet from '../../src/components/modals/BottomSheet' ;

import recentLocale from '../../src/@locale/components/recent' ;

import { findElement , runHook } from '../support/hook' ;

const words = recentLocale.fr ;

const locale = { getLocale : ( path , fallback ) => path === 'components.recent' ? words : fallback } ;

const items =
[
    { key : 'lyon' , name : 'Lyon' , id : '69' } ,
    { key : 'nice' , name : 'Nice' } ,
] ;

const render = props => renderToStaticMarkup(
    <LocaleContext value={ locale }>
        <RecentChipsBar
            hrefOf   = { item => `/cities/${ item.key }` }
            items    = { items }
            onClear  = { () => {} }
            onRemove = { () => {} }
            { ...props }
        />
    </LocaleContext>
) ;

/** The bar of a phone, its list open. */
const openSheet = props =>
{
    const bar = runHook
    (
        () => RecentChipsBar( { hrefOf : item => `/cities/${ item.key }` , items , onClear : () => {} , onRemove : () => {} , ...props } ) ,
        new Map( [ [ LocaleContext , locale ] ] ) ,
    ) ;

    findElement( bar.current , ( { props } ) => props[ 'aria-label' ] === words.all ).props.onClick() ;

    const sheet = () => findElement( bar.current , ( { type } ) => type === BottomSheet ) ;

    return { content : () => sheet().props.children( { close : () => {} } ) , sheet } ;
} ;

const named = name => ( { props , type } ) => type === 'button' && props[ 'aria-label' ] === words.remove.replace( '{0}' , name ) ;

describe( 'RecentChipsBar' , () =>
{
    test( 'draws nothing for an empty list' , () =>
    {
        expect( render( { items : [] } ) ).toBe( '' ) ;
        expect( render( { items : undefined } ) ).toBe( '' ) ;
    } ) ;

    test( 'a chip per entry, leading where hrefOf says, with its own remove button' , () =>
    {
        const markup = render() ;

        expect( markup ).toContain( 'href="/cities/lyon"' ) ;
        expect( markup ).toContain( 'href="/cities/nice"' ) ;
        expect( markup ).toContain( 'aria-label="Retirer Lyon des éléments vus récemment"' ) ;
        expect( markup ).toContain( 'aria-label="Retirer Nice des éléments vus récemment"' ) ;
        expect( markup ).toContain( 'Vus récemment' ) ;
        expect( markup ).toContain( 'Effacer' ) ;
    } ) ;

    test( 'the folded line names the last one viewed and counts the others' , () =>
    {
        const markup = render() ;

        expect( markup ).toContain( 'aria-label="Lyon — le dernier vu"' ) ;
        expect( markup ).toContain( '+1' ) ;
    } ) ;

    test( 'draws the two slots of each entry' , () =>
    {
        const markup = render(
        {
            after  : item => <i data-after={ item.key } /> ,
            before : item => item.id && <b data-before={ item.id } /> ,
        } ) ;

        expect( markup ).toContain( 'data-before="69"' ) ;
        expect( markup ).toContain( 'data-after="lyon"' ) ;
        expect( markup ).toContain( 'data-after="nice"' ) ;
    } ) ;

    test( 'a cross in a chip, and in the sheet of a phone a bin of 40 px' , () =>
    {
        const has = ( tree , icon ) => findElement( tree , ( { type } ) => type === icon ) !== null ;

        const markup = render() ;

        expect( markup ).toContain( renderToStaticMarkup( <MdClose aria-hidden size="0.75rem" /> ) ) ;
        expect( markup ).not.toContain( 'size-10' ) ;

        const button = findElement( openSheet().content() , named( 'Lyon' ) ) ;

        expect( [ has( button , MdDeleteOutline ) , has( button , MdClose ) ] ).toEqual( [ true , false ] ) ;
        expect( button.props.className.split( ' ' ) ).toContain( 'size-10' ) ;
    } ) ;

    test( 'the bin removes its entry, and the last one closes the sheet' , () =>
    {
        const removed = [] ;

        const onRemove = key => removed.push( key ) ;

        const two = openSheet( { onRemove } ) ;

        findElement( two.content() , named( 'Nice' ) ).props.onClick() ;
        expect( two.sheet() ).not.toBeNull() ;

        const one = openSheet( { items : items.slice( 0 , 1 ) , onRemove } ) ;

        findElement( one.content() , named( 'Lyon' ) ).props.onClick() ;
        expect( one.sheet() ).toBeNull() ;

        expect( removed ).toEqual( [ 'nice' , 'lyon' ] ) ;
    } ) ;

    test( 'falls back on English when no copy is found' , () =>
    {
        const markup = render( { path : 'nowhere' } ) ;

        expect( markup ).toContain( 'Recently viewed' ) ;
        expect( markup ).toContain( 'aria-label="Remove Lyon from the recently viewed"' ) ;
    } ) ;
} ) ;
