import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import SplashScreen from '../../src/display/SplashScreen' ;

const images = props => renderToStaticMarkup( <SplashScreen { ...props } /> ).match( /<img[^>]*>/g ) ?? [] ;

describe( 'the logo of SplashScreen' , () =>
{
    test( 'serves both themes alone, and is asked for at once' , () =>
    {
        const [ logo , ...others ] = images( { logo : '/logo.svg' } ) ;

        expect( others ).toEqual( [] ) ;
        expect( logo ).toContain( 'src="/logo.svg"' ) ;
        expect( logo ).not.toContain( 'theme-dark:' ) ;
        expect( logo ).not.toContain( 'loading="lazy"' ) ;
    } ) ;

    test( 'gives way to the one of a dark theme, and the hidden one is not fetched' , () =>
    {
        const [ light , dark , ...others ] = images( { logo : '/logo.svg' , logoDark : '/logo-dark.svg' } ) ;

        expect( others ).toEqual( [] ) ;
        expect( light ).toContain( 'src="/logo.svg"' ) ;
        expect( light ).toContain( 'theme-dark:hidden' ) ;
        expect( dark ).toContain( 'src="/logo-dark.svg"' ) ;
        expect( dark ).toContain( 'hidden theme-dark:block' ) ;

        for ( const logo of [ light , dark ] )
        {
            expect( logo ).toContain( 'loading="lazy"' ) ;
        }
    } ) ;

    test( 'is needed for the dark one to show' , () =>
    {
        expect( images( { logoDark : '/logo-dark.svg' } ) ).toEqual( [] ) ;
    } ) ;
} ) ;
