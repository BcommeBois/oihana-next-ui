'use client' ;

/**
 * ReadMoreDemo — a long text that is cut, two short ones that are not, and a formatted one.
 *
 * @module demo/typography/ReadMoreDemo
 */

import { useState } from 'react' ;

import SegmentedControl from '@/components/SegmentedControl' ;
import Markdown         from '@/components/typography/Markdown' ;
import ReadMore         from '@/components/typography/ReadMore' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const LINES = [ 2 , 4 , 6 ].map( key => ( { key , label : String( key ) } ) ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.typography.readMore'] - Dot notation path to the demo locale.
 */
const ReadMoreDemo = ( { path = 'demo.typography.readMore' } ) =>
{
    const t = useI18n( path ) ;

    const [ lines , setLines ] = useState( 4 ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-wrap items-center gap-2 text-sm">
                <span>{ t.lines }</span>
                <SegmentedControl ariaLabel={ t.lines } items={ LINES } onChange={ setLines } value={ lines } />
            </div>

            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
                { [ [ t.long ] , [ t.open , t.short ] ].map( texts => (
                    <div className="flex flex-col gap-4" key={ texts[ 0 ].name }>
                        { texts.map( ( { body , name } ) => (
                            <article className="rounded-box bg-base-100 p-4" key={ name }>
                                <h3 className="pb-2 text-base font-semibold">{ name }</h3>
                                <ReadMore contentClassName="text-sm" defaultOpen={ name === t.open.name } lines={ lines } subject={ name }>{ body }</ReadMore>
                            </article>
                        ) ) }
                    </div>
                ) ) }
                <article className="rounded-box bg-base-100 p-4">
                    <h3 className="pb-2 text-base font-semibold">{ t.formatted.name }</h3>
                    <ReadMore lines={ lines } subject={ t.formatted.name }>
                        <Markdown>{ t.formatted.body }</Markdown>
                    </ReadMore>
                </article>
            </div>

        </ExampleCard>
    ) ;
} ;

ReadMoreDemo.displayName = 'ReadMoreDemo' ;

export default ReadMoreDemo ;
