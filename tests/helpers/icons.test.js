import '../support/react' ;

import { describe , expect , test } from 'bun:test' ;

import { createElement } from 'react' ;
import { renderToStaticMarkup } from 'react-dom/server' ;

import * as bs from 'react-icons/bs' ;
import * as hi2 from 'react-icons/hi2' ;
import * as lu from 'react-icons/lu' ;
import * as md from 'react-icons/md' ;
import * as pi from 'react-icons/pi' ;
import * as ri from 'react-icons/ri' ;
import * as tb from 'react-icons/tb' ;

import iconPicker from '../../src/@locale/components/iconPicker' ;

import findIcons , { findThemeIcons } from '../../src/helpers/icons/findIcons' ;
import { ICON_KEYWORDS }              from '../../src/helpers/icons/iconKeywords' ;
import { ICON_THEMES }                from '../../src/helpers/icons/iconThemes' ;
import iconToSvg , { getSvgAddress }  from '../../src/helpers/icons/iconToSvg' ;
import readIconFamily , { getIconName , getIconStyle , getIconWords , OUTLINE , SOLID } from '../../src/helpers/icons/readIconFamily' ;

const entryOf = ( module , name ) => readIconFamily( module ).byName.get( name ) ;

const namesOf = ( module , query , keywords ) => findIcons( readIconFamily( module ).entries , query , keywords ).map( entry => getIconName( entry ) ) ;

describe( 'the names of the icons' , () =>
{
    test( 'are cut in words, without the family' , () =>
    {
        expect( getIconWords( 'LuShoppingCart' ) ).toEqual( [ 'shopping' , 'cart' ] ) ;
        expect( getIconWords( 'Tb360View' ) ).toEqual( [ '360' , 'view' ] ) ;
        expect( getIconWords( 'LuArrowDownAZ' ) ).toEqual( [ 'arrow' , 'down' , 'az' ] ) ;
        expect( getIconWords( undefined ) ).toEqual( [] ) ;
    } ) ;

    test( 'solid and outline are one drawing, whatever the family writes' , () =>
    {
        expect( entryOf( md  , 'MdOutlineHome' ) ).toMatchObject( { key : 'home' , outline : 'MdOutlineHome' , plain : 'MdHome' } ) ;
        expect( entryOf( tb  , 'TbHeartFilled' ) ).toMatchObject( { key : 'heart' , plain : 'TbHeart' , solid : 'TbHeartFilled' } ) ;
        expect( entryOf( ri  , 'RiHomeLine'    ) ).toMatchObject( { key : 'home' , outline : 'RiHomeLine' , solid : 'RiHomeFill' } ) ;
        expect( entryOf( hi2 , 'HiMiniHome'    ) ).toMatchObject( { key : 'home' , outline : 'HiOutlineHome' , plain : 'HiHome' } ) ;
    } ) ;

    test( 'a line is not a style in Lucide, which has one drawing per icon' , () =>
    {
        expect( readIconFamily( lu ).paired ).toBe( false ) ;
        expect( readIconFamily( lu ).entries.length ).toBe( Object.keys( lu ).length ) ;
        expect( entryOf( lu , 'LuChartLine' ).key ).toBe( 'chart line' ) ;
    } ) ;

    test( 'a word of style that is part of the name stays in it' , () =>
    {
        const family = Object.fromEntries( [ 'XxLampLight' , 'XxHouse' , 'XxHouseLight' ].map( name => [ name , () => null ] ) ) ;

        expect( entryOf( family , 'XxLampLight' ) ).toMatchObject( { key : 'lamp light' , plain : 'XxLampLight' } ) ;
        expect( entryOf( pi , 'PiHouseLight' ).key ).toBe( 'house' ) ;
    } ) ;

    test( 'every name leads to a drawing, in the two styles' , () =>
    {
        for ( const module of [ hi2 , lu , md , pi , ri , tb ] )
        {
            const { byName , entries , icons } = readIconFamily( module ) ;

            expect( byName.size ).toBe( Object.keys( module ).length ) ;
            expect( entries.every( entry => icons[ getIconName( entry , SOLID ) ] && icons[ getIconName( entry , OUTLINE ) ] ) ).toBe( true ) ;
        }
    } ) ;

    test( 'the style of a name' , () =>
    {
        const styleOf = ( module , name ) => getIconStyle( readIconFamily( module ) , name ) ;

        expect( styleOf( md , 'MdHome' ) ).toBe( SOLID ) ;
        expect( styleOf( md , 'MdOutlineHome' ) ).toBe( OUTLINE ) ;
        expect( styleOf( tb , 'TbHeart' ) ).toBe( OUTLINE ) ;
        expect( styleOf( lu , 'LuHouse' ) ).toBeNull() ;
        expect( styleOf( pi , 'PiHouseThin' ) ).toBeNull() ;

        // Bootstrap gives two names to the same solid drawing.
        expect( styleOf( bs , 'BsHouseFill' ) ).toBe( SOLID ) ;
        expect( styleOf( bs , 'BsFillHouseFill' ) ).toBe( SOLID ) ;

        expect( readIconFamily( md ).style ).toBe( SOLID ) ;
        expect( readIconFamily( tb ).style ).toBe( OUTLINE ) ;
    } ) ;
} ) ;

describe( 'the search' , () =>
{
    test( 'the word itself comes before the words it begins' , () =>
    {
        expect( namesOf( lu , 'car' )[ 0 ] ).toBe( 'LuCar' ) ;
        expect( namesOf( lu , 'car' ) ).toContain( 'LuShoppingCart' ) ;
    } ) ;

    test( 'every word counts, and two words may be typed as one' , () =>
    {
        expect( namesOf( lu , 'arrow right' ).every( name => /Arrow/.test( name ) && /Right/.test( name ) ) ).toBe( true ) ;
        expect( namesOf( lu , 'shoppingcart' ) ).toEqual( [ 'LuShoppingCart' ] ) ;
        expect( namesOf( lu , 'zzzq' ) ).toEqual( [] ) ;
    } ) ;

    test( 'in French, with or without the accents, in the plural, half typed' , () =>
    {
        for ( const query of [ 'maison' , 'Maisons' , 'mais' ] )
        {
            expect( namesOf( lu , query , ICON_KEYWORDS.fr )[ 0 ] ).toBe( 'LuHouse' ) ;
        }

        expect( namesOf( lu , 'clé' , ICON_KEYWORDS.fr )[ 0 ] ).toBe( 'LuKey' ) ;
        expect( namesOf( lu , 'flèche droite' , ICON_KEYWORDS.fr )[ 0 ] ).toBe( 'LuArrowRight' ) ;
    } ) ;

    test( 'in the plural, in English' , () =>
    {
        expect( namesOf( lu , 'trucks' ) ).toEqual( [ 'LuTruck' ] ) ;
        expect( namesOf( lu , 'keys' ) ).toContain( 'LuKey' ) ;
        expect( namesOf( lu , 'brushes' ) ).toContain( 'LuBrush' ) ;
        expect( namesOf( lu , 'maps' , ICON_KEYWORDS.fr ) ).toContain( 'LuMap' ) ;
    } ) ;

    test( 'the words that link the others do not count' , () =>
    {
        expect( namesOf( lu , 'carte de crédit' , ICON_KEYWORDS.fr )[ 0 ] ).toBe( 'LuCreditCard' ) ;
        expect( namesOf( lu , 'l’eau' , ICON_KEYWORDS.fr ) ).toContain( 'LuDroplet' ) ;
        expect( namesOf( lu , 'dé' , ICON_KEYWORDS.fr ) ).toContain( 'LuDice1' ) ;
    } ) ;

    test( 'a keyword with an accent is found' , () =>
    {
        expect( namesOf( lu , 'epicerie' , { 'Épicerie' : 'store' } ) ).toContain( 'LuStore' ) ;
    } ) ;

    test( 'the keywords are written as they are looked for' , () =>
    {
        for ( const keywords of Object.values( ICON_KEYWORDS ) )
        {
            expect( Object.keys( keywords ).filter( word => !/^[a-z]+$/.test( word ) ) ).toEqual( [] ) ;
        }
    } ) ;
} ) ;

describe( 'the themes' , () =>
{
    test( 'each one has a name in the two languages, and icons' , () =>
    {
        const ids = ICON_THEMES.map( ( { id } ) => id ).sort() ;

        expect( Object.keys( iconPicker.fr.themes ).sort() ).toEqual( ids ) ;
        expect( Object.keys( iconPicker.en.themes ).sort() ).toEqual( ids ) ;

        for ( const { words } of ICON_THEMES )
        {
            expect( findThemeIcons( readIconFamily( lu ).entries , words ).length ).toBeGreaterThan( 10 ) ;
        }
    } ) ;

    test( 'the most telling icons first' , () =>
    {
        expect( findThemeIcons( readIconFamily( lu ).entries , 'truck car' ).slice( 0 , 2 ).map( ( { plain } ) => plain ) ).toEqual( [ 'LuTruck' , 'LuCar' ] ) ;
    } ) ;
} ) ;

describe( 'the drawing of an icon' , () =>
{
    /** What `react-icons` draws, without what is of the page. */
    const expected = Icon => renderToStaticMarkup( createElement( Icon ) )
        .replace( / (?:aria-hidden|class|role|style)="[^"]*"/ , '' )
        .replace( ' height="1em" width="1em"' , '' )
        .replace( ' xmlns="http://www.w3.org/2000/svg"' , '' )
        .replace( '<svg' , '<svg xmlns="http://www.w3.org/2000/svg"' )
        .replace( /><\/(?:circle|ellipse|line|path|polygon|polyline|rect)>/g , '/>' ) ;

    test( 'is the one of react-icons' , () =>
    {
        for ( const module of [ hi2 , lu , md , ri , tb ] )
        {
            for ( const name of Object.keys( module ).filter( ( _name , rank ) => rank % 25 === 0 ) )
            {
                expect( iconToSvg( module[ name ] ) ).toBe( expected( module[ name ] ) ) ;
            }
        }
    } ) ;

    test( 'runs nothing, and closes nothing' , () =>
    {
        const svg = iconToSvg( () => createElement( 'svg' , { attr : { viewBox : '0 0 1 1' , onload : 'alert(1)' } } , createElement( 'path' , { d : '"><script>' , onClick : () => {} } ) ) ) ;

        expect( svg ).not.toContain( 'alert' ) ;
        expect( svg ).toContain( 'd="&quot;&gt;&lt;script&gt;"' ) ;
    } ) ;

    test( 'its address holds it' , () =>
    {
        const svg = iconToSvg( lu.LuHouse ) ;

        expect( decodeURIComponent( getSvgAddress( svg ).replace( 'data:image/svg+xml,' , '' ) ) ).toBe( svg ) ;
    } ) ;
} ) ;
