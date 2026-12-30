'use client' ;

/**
 * PageOutlineDemo — a long text in a frame, and its outline beside it.
 *
 * @module demo/menus/PageOutlineDemo
 */

import { useRef , useState } from 'react' ;

import PageOutline from '@/components/menus/PageOutline' ;
import Markdown    from '@/components/typography/Markdown' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

import cn from '@/themes/helpers/cn' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.pageOutline'] - Dot notation path to the demo locale.
 */
const PageOutlineDemo = ( { path = 'demo.menus.pageOutline' } ) =>
{
    const t = useI18n( path ) ;

    const frame = useRef( null ) ;
    const text  = useRef( null ) ;

    const [ folded , setFolded ] = useState( false ) ;
    const [ more   , setMore   ] = useState( false ) ;

    // The folded outline is at the top of the text.
    const fold = () =>
    {
        setFolded( !folded ) ;
        frame.current?.scrollTo( { top : 0 } ) ;
    } ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <label className="flex cursor-pointer items-center gap-2">
                    <input checked={ folded } className="toggle toggle-sm" onChange={ fold } type="checkbox" />
                    { t.folded }
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                    <input checked={ more } className="toggle toggle-sm" onChange={ () => setMore( !more ) } type="checkbox" />
                    { t.more }
                </label>
            </div>

            { /* biome-ignore lint/a11y/noNoninteractiveTabindex: the arrows of the keyboard scroll it. */ }
            <section aria-label={ t.region } className="relative h-96 [--markdown-scroll-margin:1rem] overflow-y-auto rounded-box bg-base-100 p-4" ref={ frame } tabIndex={ 0 }>
                <div className={ cn( 'flex flex-col gap-4' , !folded && 'lg:flex-row-reverse lg:gap-8' ) }>
                    <PageOutline
                        className    = { folded ? undefined : 'lg:sticky lg:top-0 lg:max-h-88 lg:w-56 lg:shrink-0 lg:self-start lg:overflow-y-auto' }
                        compactBelow = { folded || 'lg' }
                        contentRef   = { text }
                        scrollRef    = { frame }
                    />
                    <div className="min-w-0 flex-1" ref={ text }>
                        <Markdown>{ more ? t.content + t.added : t.content }</Markdown>
                    </div>
                </div>
            </section>

        </ExampleCard>
    ) ;
} ;

PageOutlineDemo.displayName = 'PageOutlineDemo' ;

export default PageOutlineDemo ;
