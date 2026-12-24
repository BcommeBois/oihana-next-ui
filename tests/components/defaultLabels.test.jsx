import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { renderToStaticMarkup } from 'react-dom/server' ;

import components from '../../src/@locale/components' ;

import BarList         from '../../src/components/metrics/BarList' ;
import Breadcrumbs     from '../../src/components/menus/Breadcrumbs' ;
import ChartFrame      from '../../src/components/charts/ChartFrame' ;
import ColorPicker     from '../../src/components/colors/ColorPicker' ;
import InputCardExpiry from '../../src/components/inputs/InputCardExpiry' ;
import InputClear      from '../../src/components/inputs/InputClear' ;
import InputPassword   from '../../src/components/inputs/InputPassword' ;
import InputPin        from '../../src/components/inputs/InputPin' ;
import InputSearch     from '../../src/components/inputs/InputSearch' ;
import InputUrl        from '../../src/components/inputs/InputUrl' ;
import MapFrame        from '../../src/components/maps/MapFrame' ;
import SplashScreen    from '../../src/display/SplashScreen' ;

import { withLocale } from '../support/locale' ;

const FRENCH = Object.fromEntries( Object.entries( components ).map( ( [ name , texts ] ) => [ name , texts.fr ] ) ) ;

/** The markup under a locale, or without any provider. */
const draw = ( element , bundle ) => renderToStaticMarkup( bundle ? withLocale( { components : bundle } , element ) : element ) ;

const CASES =
[
    [ 'BarList'         , <BarList key="a" data={ [] } />                                    , 'Aucune donnée'                       , 'No data' ] ,
    [ 'Breadcrumbs'     , <Breadcrumbs key="b" items={ [ { label : 'Home' } ] } />           , 'Fil d’Ariane'                        , 'Breadcrumb' ] ,
    [ 'ChartFrame'      , <ChartFrame key="c" ariaLabel="x" empty>x</ChartFrame>             , 'Aucune donnée'                       , 'No data' ] ,
    [ 'ColorPicker hue' , <ColorPicker key="d" value="#FF0000" />                            , '"Teinte"'                            , '"Hue"' ] ,
    [ 'ColorPicker alpha' , <ColorPicker key="e" alpha value="#FF0000" />                    , '"Opacité"'                           , '"Alpha"' ] ,
    [ 'ColorPicker square' , <ColorPicker key="f" value="#FF0000" />                         , 'Saturation 100 %, luminosité 100 %'  , 'Saturation 100%, brightness 100%' ] ,
    [ 'ColorPicker swatch' , <ColorPicker key="g" presets={ [ '#00FF00' ] } value="#FF0000" /> , 'Choisir #00FF00'                   , 'Use #00FF00' ] ,
    [ 'InputCardExpiry' , <InputCardExpiry key="h" />                                        , 'MM/AA'                               , 'MM/YY' ] ,
    [ 'InputClear'      , <InputClear key="i" defaultValue="x" />                            , 'Effacer la saisie'                   , 'Clear input' ] ,
    [ 'InputPassword'   , <InputPassword key="j" />                                          , 'placeholder="Mot de passe"'          , 'placeholder="Password"' ] ,
    [ 'InputPin'        , <InputPin key="k" length={ 2 } />                                  , 'Chiffre 2'                           , 'Digit 2' ] ,
    [ 'InputSearch'     , <InputSearch key="l" defaultValue="x" showClearButton />           , 'Effacer la recherche'                , 'Clear search' ] ,
    [ 'InputSearch button' , <InputSearch key="m" />                                         , 'aria-label="Rechercher"'             , 'aria-label="Search"' ] ,
    [ 'InputUrl'        , <InputUrl key="n" />                                               , 'Ouvrir l’adresse'                    , 'Open URL' ] ,
    [ 'MapFrame'        , <MapFrame key="o" empty />                                         , 'Aucun lieu'                          , 'No location' ] ,
    [ 'SplashScreen'    , <SplashScreen key="p" />                                           , 'Chargement de l’application'         , 'Application loading' ] ,
    [ 'SplashScreen loader' , <SplashScreen key="q" />                                       , 'aria-label="Chargement"'             , 'aria-label="Loading"' ] ,
] ;

describe( 'The default words of the components' , () =>
{
    test.each( CASES )( '%s : in the language of the page, in English without one' , ( _name , element , french , english ) =>
    {
        expect( draw( element , FRENCH ) ).toContain( french ) ;
        expect( draw( element , {} ) ).toContain( english ) ;
        expect( draw( element ) ).toContain( english ) ;
    } ) ;

    test( 'the words of the host win' , () =>
    {
        expect( draw( <InputClear clearLabel="Undo" defaultValue="x" placeholder="Name" /> , FRENCH ) ).toMatch( /Name.*Undo|Undo.*Name/s ) ;
        expect( draw( <BarList data={ [] } emptyLabel="Nothing sold" /> , FRENCH ) ).toContain( 'Nothing sold' ) ;
        expect( draw( <MapFrame empty emptyLabel="Nowhere" /> , FRENCH ) ).toContain( 'Nowhere' ) ;
    } ) ;
} ) ;
