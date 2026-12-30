import { describe , expect , test } from 'bun:test' ;

import continueList  from '../../../src/helpers/markdown/continueList' ;
import imageMarkdown from '../../../src/helpers/markdown/imageMarkdown' ;
import markdownEdit , { MARKDOWN_ACTIONS } from '../../../src/helpers/markdown/markdownEdit' ;

/** `[` and `]` say what is selected, `|` where the caret is. */
const read = text =>
{
    const caret = text.includes( '«' ) ? -1 : text.indexOf( '|' ) ;

    return caret >= 0
         ? { end : caret , start : caret , value : text.replace( '|' , '' ) }
         : { end : text.indexOf( '»' ) - 1 , start : text.indexOf( '«' ) , value : text.replace( /[«»]/g , '' ) } ;
} ;

const show = ( value , start , end ) => start === end ? `${ value.slice( 0 , start ) }|${ value.slice( start ) }` : `${ value.slice( 0 , start ) }«${ value.slice( start , end ) }»${ value.slice( end ) }` ;

const run = ( action , text ) =>
{
    const field = read( text ) ;
    const edit  = markdownEdit( action , field , { placeholder : 'texte' } ) ;

    return show( field.value.slice( 0 , edit.start ) + edit.text + field.value.slice( edit.end ) , edit.start + edit.select[ 0 ] , edit.start + edit.select[ 1 ] ) ;
} ;

describe( 'markdownEdit' , () =>
{
    test.each
    ( [
        [ 'bold'    , 'a «b» c'           , 'a **«b»** c'         ] ,
        [ 'bold'    , 'a« b »c'           , 'a **«b»** c'         ] ,
        [ 'bold'    , 'a **«b»** c'       , 'a «b» c'             ] ,
        [ 'bold'    , 'a «**b**» c'       , 'a «b» c'             ] ,
        [ 'bold'    , '|'                 , '**«texte»**'         ] ,
        [ 'bold'    , 'un m|ot ici'       , 'un **«mot»** ici'    ] ,
        [ 'bold'    , 'un mot| ici'       , 'un mot**«texte»** ici' ] ,
        [ 'italic'  , '«été»'             , '*«été»*'             ] ,
        [ 'italic'  , '_«été»_'           , '«été»'               ] ,
        [ 'bold'    , '«- a\n\n- b»'      , '«- **a**\n\n- **b**»' ] ,
        [ 'bold'    , '«- **a**\n- **b**»' , '«- a\n- b»'         ] ,
        [ 'code'    , '«a»'               , '`«a»`'               ] ,
        [ 'code'    , '«a\nb»'            , '```\n«a\nb»\n```'    ] ,
        [ 'code'    , '«```\nb\n```»'     , '«b»'                 ] ,
        [ 'code'    , 'x\n```\n«a\nb»\n```\ny' , 'x\n«a\nb»\ny'    ] ,
        [ 'code'    , '«x\n```\nb\n```»'  , '````\n«x\n```\nb\n```»\n````' ] ,
        [ 'code'    , '```\nx\n```\n«a\nb»\n```\ny\n```' , '```\nx\n```\n```\n«a\nb»\n```\n```\ny\n```' ] ,
        [ 'code'    , '«a`b»'             , '``«a`b»``'           ] ,
        [ 'code'    , '``«a`b»``'         , '«a`b»'               ] ,
        [ 'code'    , '«`a` et `b`»'      , '`` «`a` et `b`» ``'  ] ,
        [ 'code'    , '`` «`a` et `b`» ``' , '«`a` et `b`»'       ] ,
        [ 'bold'    , '«**a** et **b**»'  , '**«a et b»**'        ] ,
        [ 'bold'    , '*«a»*'             , '***«a»***'           ] ,
        [ 'bold'    , '***«a»***'         , '*«a»*'               ] ,
        [ 'bold'    , '«2 ** 3 ** 4»'     , '**«2 ** 3 ** 4»**'   ] ,
        [ 'bold'    , '«a  \nb»'          , '«**a**  \n**b**»'    ] ,
        [ 'bold'    , '«a\n---\nb»'       , '«**a**\n---\n**b**»' ] ,
        [ 'bold'    , '«__a__»'           , '«a»'                 ] ,
        [ 'italic'  , '«__a__»'           , '*«__a__»*'           ] ,
        [ 'italic'  , '«*a*»'             , '«a»'                 ] ,
        [ 'italic'  , '**«a»**'           , '***«a»***'           ] ,
        [ 'italic'  , 're«lire»'          , 're*«lire»*'          ] ,
        [ 'heading' , '> a|'              , '> ## a|'             ] ,
        [ 'heading' , '- a|'              , '- ## a|'             ] ,
        [ 'tasks'   , '«> - a\n> b»'      , '«> - [ ] a\n> - [ ] b»' ] ,
        [ 'numbers' , '«- a\n  - b\n  - c\n- d»' , '«1. a\n   1. b\n   2. c\n2. d»' ] ,
        [ 'bullets' , '«1. a\n   1. b\n2. d»' , '«- a\n  - b\n- d»' ] ,
        [ 'link'    , 'mo|t'              , '[mot](«https://»)'   ] ,
        [ 'link'    , '[mot](«https://a.fr/(b)»)' , '«mot»'       ] ,
        [ 'link'    , '[«texte»](https://a.fr)' , '«https://a.fr»' ] ,
        [ 'link'    , '![«a»](/b)'        , '![[a](«https://»)](/b)' ] ,
        [ 'link'    , '«a ] b»'           , '[a \\] b](«https://»)' ] ,
        [ 'heading' , 'a\nTi|tre\nb'      , 'a\n## Ti|tre\nb'     ] ,
        [ 'heading' , '## Ti|tre'         , '### Ti|tre'          ] ,
        [ 'heading' , '### Ti|tre'        , 'Ti|tre'              ] ,
        [ 'heading' , '|'                 , '## |'                ] ,
        [ 'bullets' , '«a\nb»'            , '«- a\n- b»'          ] ,
        [ 'bullets' , '«- a\n- b»'        , '«a\nb»'              ] ,
        [ 'bullets' , 'x\n«a\n»y'         , 'x\n«- a»\ny'         ] ,
        [ 'numbers' , '«- a\n\n- b»'      , '«1. a\n\n2. b»'      ] ,
        [ 'numbers' , '|'                 , '1. |'                ] ,
        [ 'tasks'   , '«- a\n1. b»'       , '«- [ ] a\n- [ ] b»'  ] ,
        [ 'tasks'   , '- [x] a|'          , 'a|'                  ] ,
        [ 'bullets' , '- [x] a|'          , '- a|'                ] ,
        [ 'quote'   , '«a\n\nb»'          , '«> a\n> \n> b»'      ] ,
        [ 'quote'   , '> a|'              , 'a|'                  ] ,
        [ 'link'    , 'voir «ici»'        , 'voir [ici](«https://»)' ] ,
        [ 'link'    , '«https://a.fr»'    , '[«texte»](https://a.fr)' ] ,
        [ 'link'    , '|'                 , '[«texte»](https://)' ] ,
        [ 'bullets' , '\n|'               , '\n- |'               ] ,
        [ 'heading' , '|\na'              , '## |\na'             ] ,
        [ 'bold'    , '«- item»'          , '- **«item»**'        ] ,
        [ 'bold'    , '«## Title»'        , '## **«Title»**'      ] ,
        [ 'italic'  , '«> 1. cited»'      , '> 1. *«cited»*'      ] ,
        [ 'link'    , 'a\n«- item\n»- b'  , 'a\n- [item](«https://»)\n- b' ] ,
        [ 'bold'    , '**hello wor|ld**'  , 'hello wor|ld'        ] ,
        [ 'bold'    , 'a **hello «world»** b' , 'a hello «world» b' ] ,
        [ 'bold'    , '**hello world|**'  , 'hello world|'        ] ,
        [ 'italic'  , '*hello wor|ld*'    , 'hello wor|ld'        ] ,
        [ 'italic'  , '**hello wor|ld**'  , '**hello *«world»***' ] ,
        [ 'bold'    , '**a** wor|d **b**' , '**a** **«word»** **b**' ] ,
        [ 'italic'  , '«2*3*4»'           , '*«2*3*4»*'           ] ,
        [ 'bold'    , '«```\ncode\n```\ntext»' , '«```\ncode\n```\n**text**»' ] ,
        [ 'bold'    , '«| a | b |\n| - | - |\n| c |  |»' , '«| **a** | **b** |\n| - | - |\n| **c** |  |»' ] ,
        [ 'bold'    , '«| **a** | **b** |»' , '«| a | b |»'       ] ,
        [ 'heading' , '«a\n```\nb\n```\n| c |»' , '«## a\n```\nb\n```\n| c |»' ] ,
        [ 'numbers' , '«- a\n  para\n- b»' , '«1. a\n   para\n2. b»' ] ,
        [ 'bullets' , '«1. a\n   para\n2. b»' , '«- a\n  para\n- b»' ] ,
        [ 'bullets' , '«- a\n  para\n- b»' , '«a\npara\nb»'      ] ,
        [ 'numbers' , '«- a\n  ```\n  x\n    - y\n  ```\n- b»' , '«1. a\n   ```\n   x\n     - y\n   ```\n2. b»' ] ,
        [ 'numbers' , '«- ```\n  x\n  ```\n- b»' , '«1. ```\n   x\n   ```\n2. b»' ] ,
        [ 'bullets' , '«a\n```\nx\n```\nb»' , '«- a\n```\nx\n```\n- b»' ] ,
        [ 'code'    , '- x\n  «a\n  b»'   , '- x\n  ```\n«  a\n  b»\n  ```' ] ,
        [ 'code'    , '- x\n  ```\n«  a\n  b»\n  ```' , '- x\n«  a\n  b»' ] ,
        [ 'code'    , 'x\n«    a\n    b»' , 'x\n```\n«    a\n    b»\n```' ] ,
        [ 'numbers' , '|- b'              , '1. |b'               ] ,
        [ 'link'    , '«`a[0]`»'          , '[`a[0]`](«https://»)' ] ,
        [ 'link'    , '[`a[0]`](«https://»)' , '«`a[0]`»'         ] ,
    ] )
    ( '%s : %j → %j' , ( action , before , after ) =>
    {
        expect( run( action , before ) ).toBe( after ) ;
    } ) ;

    test( 'loses no word, and stays in the text' , () =>
    {
        const bits = [ 'mot' , 'été' , '😀' , ' ' , '  ' , '\n' , '\n\n' , '- ' , '1. ' , '> ' , '# ' , '**' , '*' , '_' , '`' , '```\n' , '[' , ']' , '(' , ')' , '- [ ] ' , '\t' , 'https://a.fr' ] ;

        let seed = 7 ;

        const next = size => { seed = ( seed * 1103515245 + 12345 ) % 2147483648 ; return Math.floor( seed / 2147483648 * size ) ; } ;

        // Letters that no mark has.
        const words = text => text.replace( /[^moé]/g , '' ) ;

        for ( let index = 0 ; index < 20000 ; index++ )
        {
            const value = Array.from( { length : next( 12 ) } , () => bits[ next( bits.length ) ] ).join( '' ) ;

            const [ start , end ] = [ next( value.length + 1 ) , next( value.length + 1 ) ].sort( ( a , b ) => a - b ) ;

            for ( const action of Object.values( MARKDOWN_ACTIONS ) )
            {
                const edit = markdownEdit( action , { end , start , value } , { placeholder : 'x' } ) ;

                if ( edit )
                {
                    const after = value.slice( 0 , edit.start ) + edit.text + value.slice( edit.end ) ;

                    if ( words( after ) !== words( value ) || edit.start < 0 || edit.end > value.length || edit.select[ 1 ] > edit.text.length || edit.select[ 0 ] > edit.select[ 1 ] )
                    {
                        throw new Error( JSON.stringify( { action , after , edit , end , start , value } ) ) ;
                    }
                }
            }
        }
    } ) ;

    test( 'writes nothing in a block of code' , () =>
    {
        for ( const action of [ 'bold' , 'italic' , 'link' , 'heading' , 'bullets' ] )
        {
            expect( markdownEdit( action , read( '```\na wo|rd\n```' ) ) ).toBeNull() ;
        }
    } ) ;

    test( 'is quick on a long line' , () =>
    {
        for ( const bit of [ '**a ' , '*a ' , '[![a](' , '[a] ' , '`a ' , '|a' ] )
        {
            const value = bit.repeat( 50000 / bit.length ) ;

            for ( const action of Object.values( MARKDOWN_ACTIONS ) )
            {
                const start = performance.now() ;

                markdownEdit( action , { end : value.length , start : 0 , value } ) ;

                expect( performance.now() - start ).toBeLessThan( 1000 ) ;
            }
        }
    } ) ;

    test( 'has no link over several lines' , () => expect( markdownEdit( 'link' , read( '«a\n\nb»' ) ) ).toBeNull() ) ;

    test( 'does nothing of an action it does not know' , () => expect( markdownEdit( 'other' , read( '|' ) ) ).toBeNull() ) ;
} ) ;

describe( 'continueList' , () =>
{
    const enter = text =>
    {
        const field = read( text ) ;
        const edit  = continueList( field ) ;

        return edit && show( field.value.slice( 0 , edit.start ) + edit.text + field.value.slice( edit.end ) , edit.start + edit.text.length , edit.start + edit.text.length ) ;
    } ;

    test.each
    ( [
        [ '- a|'            , '- a\n- |'            ] ,
        [ '- a|b'           , '- a\n- |b'           ] ,
        [ '  * a|'          , '  * a\n  * |'        ] ,
        [ '9. a|'           , '9. a\n10. |'         ] ,
        [ '1) a|'           , '1) a\n2) |'          ] ,
        [ '- [x] a|'        , '- [x] a\n- [ ] |'    ] ,
        [ '> a|'            , '> a\n> |'            ] ,
        [ '> - a|'          , '> - a\n> - |'        ] ,
        [ '- a\n- |'        , '- a\n|'              ] ,
        [ '- a\n- [ ] |\nb' , '- a\n|\nb'           ] ,
        [ '> - |'           , '> |'                 ] ,
        [ '> |'             , '|'                   ] ,
        [ '- «ab»c'         , '- \n- |c'            ] ,
        [ 'a|'              , null                  ] ,
        [ '-| a'            , null                  ] ,
        [ '|- a'            , null                  ] ,
        [ '```\n- a|\n```'  , null                  ] ,
        [ '```\nx\n```\n- a|' , '```\nx\n```\n- a\n- |' ] ,
        [ '-5 a|'           , null                  ] ,
        [ '**a**|'          , null                  ] ,
        [ '* * *|'          , null                  ] ,
        [ '> ```\n> - a|'   , null                  ] ,
        [ '````\n```\n- a|' , null                  ] ,
    ] )
    ( '%j → %j' , ( before , after ) =>
    {
        expect( enter( before ) ).toBe( after ) ;
    } ) ;
} ) ;

test( 'an image, with what would end its text or its address' , () =>
{
    expect( imageMarkdown( { alt : 'A [b]\nc' , src : '/a (1).jpg' , title : 'Say "hi"' } ) ).toBe( '![A \\[b\\] c](/a%20%281%29.jpg "Say \\"hi\\"")' ) ;
    expect( imageMarkdown( { src : '' } ) ).toBe( '![]()' ) ;
} ) ;
