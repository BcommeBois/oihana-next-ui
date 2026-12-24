'use client' ;

/**
 * ActiveLinkDemo — when a link reads as active, and when its click is blocked.
 *
 * Judged against this very page, so nothing has to be simulated : the link to
 * the page itself is current (lit, `aria-current="page"`, its click does
 * nothing), a section link to one of its parents is lit from below with
 * `exact={ false }` (`aria-current="true"`, and it still navigates), the same
 * link without it stays off, and the root never lights up from below.
 *
 * @module demo/links/ActiveLinkDemo
 */

import { usePathname } from 'next/navigation' ;

import Link from '@/components/links/Link' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

const LINK = 'link link-hover' ;
const LIT  = 'text-primary font-bold' ;

/**
 * One demonstrated link and what it is expected to do.
 *
 * @param {Object}          props
 * @param {React.ReactNode} props.children - The link.
 * @param {string}          props.expected - What should happen.
 * @returns {React.ReactElement}
 */
const Row = ( { children , expected } ) => (
    <li className="flex flex-wrap items-baseline justify-between gap-2 border-b border-base-300/60 py-2">
        { children }
        <span className="text-xs text-base-content/60"><RichText>{ expected }</RichText></span>
    </li>
) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.links.active'] - Dot notation path to the demo locale.
 */
const ActiveLinkDemo = ( { path = 'demo.links.active' } ) =>
{
    const t = useI18n( path ) ;

    const pathname = usePathname() ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title text-2xl">{ t.title }</h2>

                <p className="text-sm text-base-content/70">
                    <RichText values={ [ pathname ] }>{ t.text }</RichText>
                </p>

                <ul>
                    <Row expected={ t.pageSays }>
                        <Link activeClassName={ LIT } className={ LINK } href={ pathname }><RichText>{ t.page }</RichText></Link>
                    </Row>
                    <Row expected={ t.sectionSays }>
                        <Link activeClassName={ LIT } className={ LINK } exact={ false } href="/components"><RichText>{ t.section }</RichText></Link>
                    </Row>
                    <Row expected={ t.exactSays }>
                        <Link activeClassName={ LIT } className={ LINK } href="/components"><RichText>{ t.exact }</RichText></Link>
                    </Row>
                    <Row expected={ t.rootSays }>
                        <Link activeClassName={ LIT } className={ LINK } exact={ false } href="/"><RichText>{ t.root }</RichText></Link>
                    </Row>
                </ul>

            </div>
        </div>
    ) ;
} ;

ActiveLinkDemo.displayName = 'ActiveLinkDemo' ;

export default ActiveLinkDemo ;
