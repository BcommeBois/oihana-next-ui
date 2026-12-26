'use client' ;

/**
 * ScrollDemo — the scroll bars of `themes/base.css`, and the fade of `useScrollFade`.
 *
 * @module demo/layouts/ScrollDemo
 */

import { useRef } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge from '@/components/Badge' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import useScrollFade from '@/hooks/useScrollFade' ;

import ExampleCard from '@/demo/ExampleCard' ;

const LINES = Array.from( { length : 20 } , ( _ , index ) => index + 1 ) ;

const COLUMNS = LINES.slice( 0 , 12 ) ;
const ROWS    = LINES.slice( 0 , 3 ) ;

const AREA = 'h-48 overflow-y-auto rounded-box px-4' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.scroll'] - Dot notation path to the demo locale.
 */
const ScrollDemo = ( { path = 'demo.layouts.scroll' } ) =>
{
    const { column , description , fade , ground , hidden , item , list , table , title } = useI18n( path ) ;

    const faded = useRef( null ) ;
    const strip = useRef( null ) ;

    useScrollFade( faded , { axis : 'y' } ) ;
    useScrollFade( strip ) ;

    const lines = LINES.map( line => <li className="py-2 text-sm" key={ line }>{ format( item , line ) }</li> ) ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">

            <h2 className="text-xl font-semibold">{ title }</h2>

            <p className="text-sm text-base-content/70">{ description }</p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 *:min-w-0">

                <ExampleCard text={ list.text } title={ list.title }>
                    <ul className={ `${ AREA } bg-base-100` }>{ lines }</ul>
                </ExampleCard>

                <ExampleCard text={ fade.text } title={ fade.title }>
                    <ul className={ `${ AREA } bg-base-100` } ref={ faded }>{ lines }</ul>
                </ExampleCard>

                <ExampleCard text={ ground.text } title={ ground.title }>
                    <ul className={ `${ AREA } bg-primary text-primary-content` }>{ lines }</ul>
                </ExampleCard>

            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 *:min-w-0">

                <ExampleCard text={ table.text } title={ table.title }>
                    <div className="overflow-x-auto rounded-box bg-base-100">
                        <table className="table">
                            <thead>
                                <tr>{ COLUMNS.map( number => <th className="whitespace-nowrap" key={ number }>{ format( column , number ) }</th> ) }</tr>
                            </thead>
                            <tbody>
                                { ROWS.map( row => (
                                    <tr key={ row }>{ COLUMNS.map( number => <td key={ number }>{ row * number }</td> ) }</tr>
                                ) ) }
                            </tbody>
                        </table>
                    </div>
                </ExampleCard>

                <ExampleCard text={ hidden.text } title={ hidden.title }>
                    <div className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" ref={ strip }>
                        { LINES.map( line => <Badge className="shrink-0" key={ line } size="lg">{ format( item , line ) }</Badge> ) }
                    </div>
                </ExampleCard>

            </div>

        </Container>
    ) ;
} ;

ScrollDemo.displayName = 'ScrollDemo' ;

export default ScrollDemo ;
