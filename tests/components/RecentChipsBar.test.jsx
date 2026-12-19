import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LocaleContext from '../../src/contexts/locale/context' ;

import RecentChipsBar from '../../src/components/recent/RecentChipsBar' ;

import recentLocale from '../../src/@locale/components/recent' ;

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

    test( 'falls back on English when no copy is found' , () =>
    {
        const markup = render( { path : 'nowhere' } ) ;

        expect( markup ).toContain( 'Recently viewed' ) ;
        expect( markup ).toContain( 'aria-label="Remove Lyon from the recently viewed"' ) ;
    } ) ;
} ) ;
