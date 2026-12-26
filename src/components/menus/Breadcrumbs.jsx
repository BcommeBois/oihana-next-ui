'use client' ;

/**
 * Breadcrumbs component for DaisyUI 5.
 *
 * Helps users navigate through the site hierarchy. Supports a data-driven
 * `items` array (the common case) or composable {@link BreadcrumbItem}
 * children for custom rendering.
 *
 * A trail wider than its place scrolls, and starts on its end : the page the
 * reader is on stays in sight, the way back is a swipe away. It fades on the side
 * where more of it is hidden, and on that side only.
 *
 * @module components/menus/Breadcrumbs
 * @see https://daisyui.com/components/breadcrumbs
 *
 * @example
 * ```jsx
 * // Data-driven — items without href are the current page.
 * <Breadcrumbs
 *     items={[
 *         { label: 'Home'         , href: '/'          , icon: <HomeIcon /> } ,
 *         { label: 'Documents'    , href: '/documents' } ,
 *         { label: 'Add Document' } ,
 *     ]}
 * />
 *
 * // Composable
 * <Breadcrumbs>
 *     <BreadcrumbItem href="/">Home</BreadcrumbItem>
 *     <BreadcrumbItem>Add Document</BreadcrumbItem>
 * </Breadcrumbs>
 * ```
 */

import { useLayoutEffect , useRef } from 'react' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useScrollFade from '../../hooks/useScrollFade' ;

import cn                    from '../../themes/helpers/cn' ;
import getBreadcrumbsClasses from '../../themes/components/breadcrumbs' ;

import BreadcrumbItem from './BreadcrumbItem' ;

/**
 * @param {Object} props
 * @param {import('react').ReactNode} [props.children] - Composable BreadcrumbItem children (ignored when `items` is set).
 * @param {string} [props.className] - Additional classes for the wrapper.
 * @param {string} [props.path='components.breadcrumbs'] - i18n path the accessible name is read from ; in English otherwise.
 * @param {import('../../themes/components/breadcrumbs').BreadcrumbsSize} [props.size] - Text size ('xs' | 'sm' | 'md' | 'lg').
 * @param {Array<{ id?: string, label: import('react').ReactNode, href?: import('next/link').LinkProps['href'], icon?: import('react').ReactNode }>} [props.items] - Data-driven breadcrumb entries.
 * @param {string} [props.itemClassName] - Additional classes applied to each item `<li>`.
 * @param {string} [props.linkClassName] - Additional classes applied to each item link / span.
 * @param {string} [props.maxWidth] - Max-width utility to enable scrolling (e.g. 'max-w-xs').
 * @returns {React.JSX.Element}
 */
const Breadcrumbs =
({
    children ,
    className ,
    items ,
    itemClassName ,
    linkClassName ,
    maxWidth ,
    path = 'components.breadcrumbs' ,
    size ,
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    // The fade says there is more : no bar under the trail.
    const classes = getBreadcrumbsClasses({ beforeClassName : '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden' , className , maxWidth , size }) ;

    const root  = useRef( null ) ;
    const trail = useRef( null ) ;

    // After every render, but it only moves for another trail : the reader may have scrolled this one.
    useLayoutEffect( () =>
    {
        const node = root.current ;
        const text = node?.textContent ?? null ;

        if ( !node || text === trail.current )
        {
            return ;
        }

        trail.current = text ;

        const overflow = node.scrollWidth - node.clientWidth ;

        if ( overflow > 0 )
        {
            node.scrollLeft = getComputedStyle( node ).direction === 'rtl' ? -overflow : overflow ;
        }
    } ) ;

    // After the effect above : it measures the trail where it was sent.
    useScrollFade( root ) ;

    return (
        <nav ref={ root } className={ classes } aria-label={ labels.label ?? 'Breadcrumb' }>
            <ul>
            {
                Array.isArray( items ) && items.length > 0
                    ? items.map( ( { id , label , href , icon , className : liClassName } = {} , index ) => (
                        <BreadcrumbItem
                            key           = { id ?? `item-${ index }` }
                            className     = { cn( itemClassName , liClassName ) }
                            href          = { href }
                            icon          = { icon }
                            linkClassName = { linkClassName }
                        >
                            { label }
                        </BreadcrumbItem>
                    ) )
                    : children
            }
            </ul>
        </nav>
    ) ;
} ;

Breadcrumbs.displayName = 'Breadcrumbs' ;

export default Breadcrumbs ;
