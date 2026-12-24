import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LangContext                from '../../../src/contexts/lang/context' ;
import LocaleProvider , { MERGE } from '../../../src/contexts/locale/provider' ;
import useLocale                  from '../../../src/contexts/locale/useLocale' ;

import { runHook } from '../../support/hook' ;

const i18n = { en : { title : 'Board' } , fr : { title : 'Tableau' } } ;

const langOf = lang => ( { lang , languages : [ 'en' , 'fr' ] , setLang : () => {} } ) ;

const Title = () => <p>{ useLocale().getLocale( 'title' ) }</p> ;

const render = ( lang , props ) => renderToStaticMarkup( <LangContext value={ langOf( lang ) }><LocaleProvider defaultLang="en" i18n={ i18n } { ...props }><Title /></LocaleProvider></LangContext> ) ;

describe( 'LocaleProvider' , () =>
{
    test( 'the first render has the texts of the language, or those of the default one' , () =>
    {
        expect( render( 'fr' ) ).toBe( '<p>Tableau</p>' ) ;
        expect( render( undefined ) ).toBe( '<p>Board</p>' ) ;
        expect( render( 'it' ) ).toBe( '<p></p>' ) ;
        expect( render( 'fr' , { i18n : { title : { en : 'Board' , fr : 'Tableau' } } , mode : MERGE } ) ).toBe( '<p>Tableau</p>' ) ;
    } ) ;

    test( 'a new language brings its texts, and takes the place of the ones set by hand' , () =>
    {
        const contexts = new Map( [ [ LangContext , langOf( 'fr' ) ] ] ) ;
        const given    = [] ;

        const mounted = runHook( () =>
        {
            const tree = LocaleProvider( { children : null , defaultLang : 'en' , i18n } ) ;

            given.push( tree.props.value.getLocale( 'title' ) ) ;

            return tree ;
        } , contexts ) ;

        const { setLocale } = mounted.current.props.value ;

        setLocale( 'en' ) ;
        expect( given.at( -1 ) ).toBe( 'Board' ) ;

        setLocale( 'fr' ) ;
        contexts.set( LangContext , langOf( 'en' ) ) ;
        setLocale( 'fr' ) ;
        expect( given.at( -1 ) ).toBe( 'Board' ) ;

        mounted.unmount() ;
    } ) ;
} ) ;
