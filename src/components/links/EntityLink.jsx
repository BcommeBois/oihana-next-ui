'use client' ;

import cn from '../../themes/helpers/cn' ;

import Tooltip from '../Tooltip' ;

import Link from './Link' ;

/**
 * A cell, a label or a chip that becomes a link **only when the reader may
 * open what it points to** — the author of a book links to the author's page
 * for a reader allowed to see it, and stays plain text for the others.
 *
 * The right is not checked here : the caller passes `can`, decided where the
 * permissions are known (on the server, or from a permissions hook). The
 * component stays pure and easy to test.
 *
 * - `can` true and an `href` → a {@link module:components/links/Link} with a
 *   light background on hover, and an optional tooltip. The tooltip is a
 *   floating {@link module:components/Tooltip} carried BY the link (`as`) : no
 *   element in between, so a link in a table cell keeps its truncation ; the
 *   bubble lives in a portal, no `overflow` clips it, and it turns at the
 *   window edges.
 * - otherwise → the children as they are : no `<a>`, no hover, nothing added.
 *
 * @module components/links/EntityLink
 *
 * @example
 * ```jsx
 * <EntityLink
 *     can     = { canSeeAuthors }
 *     href    = { `/authors/${ book.author.id }` }
 *     tooltip = "Open the author's page"
 * >
 *     { book.author.name }
 * </EntityLink>
 * ```
 *
 * @param {Object}                  props
 * @param {boolean}                 [props.can=false]       - Falsy, the children are drawn as they are.
 * @param {React.ReactNode}         props.children          - The cell, label or chip.
 * @param {string}                  [props.className]       - Additional classes on the link.
 * @param {string|Object}           [props.href]            - Where it leads ; without it, no link.
 * @param {Function}                [props.onClick]         - Passed to the link.
 * @param {string}                  [props.tooltip]         - Shown on hover (after the library's delay) and on keyboard focus, never on touch.
 * @param {'start'|'center'|'end'}  [props.tooltipAlign]    - Where the bubble sits along the side it opens on ; centered when left out.
 * @param {'top'|'right'|'bottom'|'left'} [props.tooltipPosition='top']
 */
const EntityLink =
({
    can = false ,
    children ,
    className ,
    href ,
    onClick ,
    tooltip ,
    tooltipAlign ,
    tooltipPosition = 'top' ,
    ...rest
}) =>
{
    if ( !can || !href )
    {
        return children ;
    }

    return (
        <Tooltip
            float
            align     = { tooltipAlign }
            as        = { Link }
            className = { cn
            (
                'inline-flex items-center min-w-0 max-w-full' ,
                'cursor-pointer rounded-box px-1 -mx-1 py-0.5 -my-0.5 transition-colors' ,
                'hover:bg-base-200/60' ,
                className ,
            ) }
            href      = { href }
            onClick   = { onClick }
            position  = { tooltipPosition }
            tip       = { tooltip || undefined }
            { ...rest }
        >
            { children }
        </Tooltip>
    ) ;
} ;

EntityLink.displayName = 'EntityLink' ;

export default EntityLink ;
