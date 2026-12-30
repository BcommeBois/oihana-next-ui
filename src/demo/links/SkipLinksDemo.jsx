'use client' ;

/**
 * SkipLinksDemo — a small page in a frame, with its bar, its menu and its content.
 *
 * @module demo/links/SkipLinksDemo
 */

import SkipLinks from '@/components/links/SkipLinks' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const LINK = 'link link-hover' ;

const findCurrent = menu => menu.querySelector( '[aria-current]' ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.links.skip'] - Dot notation path to the demo locale.
 */
const SkipLinksDemo = ( { path = 'demo.links.skip' } ) =>
{
    const t = useI18n( path ) ;

    const items =
    [
        { id : 'skip-demo-content' , label : t.toContent } ,
        { find : findCurrent , id : 'skip-demo-menu' , label : t.toMenu } ,
    ] ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <ol className="list-decimal space-y-1 ps-5 text-sm">
                { t.steps?.map( step => <li key={ step }>{ step }</li> ) }
            </ol>

            <button className="btn btn-primary btn-sm self-start" type="button">{ t.start }</button>

            <div className="relative flex flex-col overflow-hidden rounded-box bg-base-100">

                <SkipLinks className="absolute" items={ items } scrollClassName="skip-demo-frame" />

                <div className="flex flex-wrap justify-end gap-2 border-b border-base-content/10 p-2">
                    { t.bar?.map( label => <button className="btn btn-ghost btn-sm" key={ label } type="button">{ label }</button> ) }
                </div>

                <div className="flex h-56">
                    <section aria-label={ t.content } className="skip-demo-frame relative min-w-0 flex-1 overflow-y-auto p-4 text-sm">
                        <div id="skip-demo-content">
                            <h3 className="text-base font-semibold">{ t.heading }</h3>
                            <p className="py-2">{ t.body } <a className="link" href="#skip-demo-content">{ t.link }</a></p>
                        </div>
                    </section>
                    <nav aria-label={ t.menu } className="-order-1 w-32 border-e border-base-content/10 p-4 text-sm" id="skip-demo-menu">
                        <ul className="space-y-2">
                            { t.entries?.map( ( label , rank ) => (
                                <li key={ label }>
                                    <a aria-current={ rank === 1 ? 'page' : undefined } className={ rank === 1 ? `${ LINK } font-bold` : LINK } href="#skip-demo-content">{ label }</a>
                                </li>
                            ) ) }
                        </ul>
                    </nav>
                </div>

            </div>

        </ExampleCard>
    ) ;
} ;

SkipLinksDemo.displayName = 'SkipLinksDemo' ;

export default SkipLinksDemo ;
