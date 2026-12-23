import { describe , expect , test } from 'bun:test' ;

import srtToVtt  from '../../../src/helpers/players/srtToVtt' ;
import toVttFile from '../../../src/helpers/players/toVttFile' ;

describe( 'srtToVtt' , () =>
{
    test( 'the times, the numbers and the lines' , () =>
    {
        expect( srtToVtt( '\uFEFF1\r\n00:00:01,000 --> 00:00:02,500\r\nHello\r\nyou\r\n\r\n2\r\n1:00:03,5 --> 1:00:04,000\r\nBye\r\n' ) )
            .toBe( 'WEBVTT\n\n00:00:01.000 --> 00:00:02.500\nHello\nyou\n\n01:00:03.500 --> 01:00:04.000\nBye\n' ) ;
    } ) ;

    test( 'a caption that is only a number stays' , () =>
    {
        expect( srtToVtt( '1\n00:00:01,000 --> 00:00:02,000\n1789\n\n2\n00:00:03,000 --> 00:00:04,000\nThen' ) )
            .toBe( 'WEBVTT\n\n00:00:01.000 --> 00:00:02.000\n1789\n\n00:00:03.000 --> 00:00:04.000\nThen\n' ) ;
    } ) ;

    test( 'an empty line in a caption, or a caption without words, does not break the next' , () =>
    {
        expect( srtToVtt( '1\n00:00:01,000 --> 00:00:02,000\none\n\ntwo\n\n2\n00:00:03,000 --> 00:00:04,000\n\n3\n00:00:05,000 --> 00:00:06,000\nthree' ) )
            .toBe( 'WEBVTT\n\n00:00:01.000 --> 00:00:02.000\none\ntwo\n\n00:00:05.000 --> 00:00:06.000\nthree\n' ) ;
    } ) ;

    test( 'bold, italic and underline stay, the rest goes, and signs are written' , () =>
    {
        const words = line => srtToVtt( `1\n00:00:01,000 --> 00:00:02,000 X1:10\n${ line }` ).split( '\n' )[ 3 ] ;

        expect( words( '{\\an8}<I>Yes</I> <font color="#fff">no</font> <b>x</b><u>y</u>' ) ).toBe( '<i>Yes</i> no <b>x</b><u>y</u>' ) ;
        expect( words( 'Fish & chips &amp; 1 < 2 --> 3 <script>' ) ).toBe( 'Fish &amp; chips &amp; 1 &lt; 2 --&gt; 3 &lt;script&gt;' ) ;
    } ) ;

    test( 'a WebVTT text comes back, and nothing readable gives null' , () =>
    {
        const vtt = 'WEBVTT\n\n00:01.000 --> 00:02.000 line:0\n<c.red>Hello</c>\n' ;

        expect( srtToVtt( vtt ) ).toBe( vtt ) ;
        expect( srtToVtt( 'Dear all' ) ).toBeNull() ;
        expect( srtToVtt( undefined ) ).toBeNull() ;
    } ) ;
} ) ;

describe( 'toVttFile' , () =>
{
    test( 'an old Windows file, in UTF-8 and under its new name' , async () =>
    {
        const file = await toVttFile( Bun.file( `${ import.meta.dir }/../../../public/documents/captions.srt` ).slice( 0 ) ) ;
        const text = await file.text() ;

        expect( file.type ).toStartWith( 'text/vtt' ) ;
        expect( text ).toContain( 'Une forêt, un matin d\'été.' ) ;
        expect( text ).not.toContain( 'font' ) ;

        expect( ( await toVttFile( new File( [ text ] , 'harbour.fr.srt' ) ) ).name ).toBe( 'harbour.fr.vtt' ) ;
        expect( await toVttFile( new File( [ 'Dear all' ] , 'a.srt' ) ) ).toBeNull() ;
    } ) ;
} ) ;
