import '../../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import LangContext                from '../../../src/contexts/lang/context' ;
import LocaleContext              from '../../../src/contexts/locale/context' ;
import LocaleProvider , { MERGE } from '../../../src/contexts/locale/provider' ;
import NavigationContext          from '../../../src/contexts/navigation/context' ;
import NavigationProvider         from '../../../src/contexts/navigation/provider' ;
import useNavigation              from '../../../src/contexts/navigation/useNavigation' ;
import useI18n                    from '../../../src/contexts/locale/useI18n' ;
import useLang                    from '../../../src/contexts/lang/useLang' ;
import useLocale                  from '../../../src/contexts/locale/useLocale' ;
import Delta                      from '../../../src/components/metrics/Delta' ;
import useDateFormat              from '../../../src/hooks/useDateFormat' ;
import useNumberFormat            from '../../../src/hooks/useNumberFormat' ;

import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime' ;

import { runHook } from '../../support/hook' ;

const i18n = { en : { title : 'Board' } , fr : { title : 'Tableau' } } ;

const langOf = lang => ( { lang , languages : [ 'en' , 'fr' ] , setLang : () => {} } ) ;

const Title = () => <p>{ useLocale().getLocale( 'title' ) }</p> ;

const Labels = () => <p>{ useNavigation().navigation.map( ( { label } ) => label ).join() }</p> ;

const Late = () =>
{
    const { lang }         = useLang() ;
    const { formatDate }   = useDateFormat() ;
    const { formatNumber } = useNumberFormat() ;

    return <p>{ [ lang , useI18n( 'title' ) , useLocale().locale.title , formatDate( '2026-12-29' ) , formatNumber( 1.5 ) ].join( ' | ' ) }</p> ;
} ;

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

    // A markup made with `renderToStaticMarkup` reads what React reads while it hydrates : the snapshots of the server.
    describe( 'a part of the page that arrives after the language has changed' , () =>
    {
        const late = { ...langOf( 'fr' ) , serverLang : 'en' } ;

        const draw = ( value , props , child = <Late /> ) => renderToStaticMarkup( <LangContext value={ value }><LocaleProvider defaultLang="en" i18n={ i18n } { ...props }>{ child }</LocaleProvider></LangContext> ) ;

        test( 'it is first drawn as the server wrote it' , () =>
        {
            expect( draw( late ) ).toBe( draw( langOf( 'en' ) ) ) ;
            expect( draw( late ) ).toStartWith( '<p>en | Board | Board | ' ) ;
            expect( draw( late , {} , <Delta value={ 0.125 } /> ) ).toBe( draw( langOf( 'en' ) , {} , <Delta value={ 0.125 } /> ) ) ;
            expect( draw( late , { i18n : { title : { en : 'Board' , fr : 'Tableau' } } , mode : MERGE } , <Title /> ) ).toBe( '<p>Board</p>' ) ;
        } ) ;

        test( 'as the server wrote it too, without any language there' , () =>
            expect( draw( { ...langOf( 'fr' ) , serverLang : undefined } , {} , <Title /> ) ).toBe( '<p>Board</p>' ) ) ;

        test( 'a section in another language, made from the context, is written in it' , () =>
        {
            const section = { ...langOf( 'en' ) , readerLang : 'en' , serverLang : 'en' , lang : 'fr' } ;

            expect( draw( section ) ).toBe( draw( langOf( 'fr' ) ) ) ;
        } ) ;

        test.each( [ [ 'split' , i18n , { en : { title : 'New' } } ] , [ MERGE , { title : { en : 'Board' } } , { title : { en : 'New' } } ] ] )( 'the texts it was written with are kept when the page gives others, %s' , ( mode , before , after ) =>
        {
            let texts = before ;

            const tree = runHook( () => LocaleProvider( { children : null , defaultLang : 'en' , i18n : texts , mode } ) , new Map( [ [ LangContext , { ...langOf( 'en' ) , serverLang : 'en' } ] ] ) ) ;

            texts = after ;
            tree.current.props.value.setLocale( 'en' ) ;

            expect( tree.current.props.value.server.getLocale( 'title' ) ).toBe( 'Board' ) ;
        } ) ;

        const drawsOf = ( value , hook ) =>
        {
            const tree  = runHook( () => LocaleProvider( { children : null , defaultLang : 'en' , i18n } ) , new Map( [ [ LangContext , value ] ] ) ) ;
            const given = [] ;

            runHook( () => { given.push( hook() ) ; } , new Map( [ [ LangContext , value ] , [ LocaleContext , tree.current.props.value ] ] ) ) ;

            return given ;
        } ;

        test( 'then in the language of the reader, at once' , () =>
        {
            expect( drawsOf( late , () => useI18n( 'title' ) ) ).toEqual( [ 'Board' , 'Tableau' ] ) ;
            expect( drawsOf( late , () => useLang().lang ) ).toEqual( [ 'en' , 'fr' ] ) ;
        } ) ;

        test( 'texts set by hand before it arrives wait for it too' , () =>
        {
            const value = { ...langOf( 'en' ) , serverLang : 'en' } ;
            const tree  = runHook( () => LocaleProvider( { children : null , defaultLang : 'en' , i18n } ) , new Map( [ [ LangContext , value ] ] ) ) ;
            const given = [] ;

            tree.current.props.value.setLocale( 'fr' ) ;

            runHook( () => { given.push( useI18n( 'title' ) ) ; } , new Map( [ [ LocaleContext , tree.current.props.value ] ] ) ) ;

            expect( given ).toEqual( [ 'Board' , 'Tableau' ] ) ;
        } ) ;

        test( 'a menu has the labels of the server too' , () =>
        {
            const texts = { en : { navigation : { home : 'Home' } } , fr : { navigation : { home : 'Accueil' } } } ;

            // The provider is in the page since the start : only what is in it comes late.
            const menu = value =>
            {
                const locale   = runHook( () => LocaleProvider( { children : null , defaultLang : 'en' , i18n : texts } ) , new Map( [ [ LangContext , value ] ] ) ).current.props.value ;
                const provider = runHook( () => NavigationProvider( { children : null , defaultNavigation : [ { id : 'home' , path : '/' } ] } ) , new Map( [ [ LocaleContext , locale ] , [ PathnameContext , '/' ] ] ) ) ;

                return provider.current.props.value ;
            } ;

            const value = menu( late ) ;

            expect( value.navigation[ 0 ].label ).toBe( 'Accueil' ) ;
            expect( renderToStaticMarkup( <NavigationContext value={ value }><Labels /></NavigationContext> ) ).toBe( '<p>Home</p>' ) ;
            expect( menu( { ...langOf( 'en' ) , serverLang : 'en' } ).server ).toBeUndefined() ;
        } ) ;

        test( 'nothing is drawn twice for a reader who has the language of the server' , () =>
        {
            expect( drawsOf( { ...langOf( 'en' ) , serverLang : 'en' } , () => useI18n( 'title' ) ) ).toEqual( [ 'Board' ] ) ;
            expect( drawsOf( langOf( 'fr' ) , () => useI18n( 'title' ) ) ).toEqual( [ 'Tableau' ] ) ;
        } ) ;
    } ) ;
} ) ;
