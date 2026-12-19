'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import useI18n        from '@/contexts/locale/useI18n' ;
import useGridColumns from '@/hooks/useGridColumns' ;

/**
 * How many items the demo lays out.
 * @type {number}
 */
const COUNT = 23 ;

/**
 * How many rows show while folded.
 * @type {number}
 */
const ROWS = 2 ;

/**
 * The numbered items of the demo.
 * @type {number[]}
 */
const ITEMS = Array.from( { length : COUNT } , ( _ , index ) => index + 1 ) ;

/**
 * useGridColumns : a grid of `repeat( auto-fill , … )` whose count of
 * columns only the browser knows, read back to show two rows at most.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.grids.gridColumns'] - Dot notation path to the demo locale.
 */
const GridColumnsDemo = ( { path = 'demo.grids.gridColumns' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ gridRef , columns ] = useGridColumns( ROWS ) ;

    const [ all , setAll ] = useState( false ) ;

    const limit  = columns * ROWS ;
    const folded = !all && COUNT > limit ;
    const shown  = folded ? ITEMS.slice( 0 , limit ) : ITEMS ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-6xl">

            <h2 className="text-2xl font-semibold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <div className="flex flex-wrap items-center gap-2">
                <Badge color="primary" style="soft">{ format( t.columns ?? '{0}' , columns ) }</Badge>
                <span className="text-xs text-base-content/60">{ format( t.shown ?? '{0} / {1}' , shown.length , COUNT ) }</span>
            </div>

            <ul className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(8rem,1fr))]" ref={ gridRef }>
                { shown.map( item => (
                    <li className="flex h-20 items-center justify-center rounded-box bg-base-100 font-mono text-lg shadow-sm" key={ item }>
                        { item }
                    </li>
                ) ) }
            </ul>

            { COUNT > limit && (
                <div>
                    <Button onClick={ () => setAll( !all ) } size="sm" style="outline">
                        { all ? t.fewer : format( t.all ?? '{0}' , COUNT ) }
                    </Button>
                </div>
            ) }

        </Container>
    ) ;
} ;

export default GridColumnsDemo ;
