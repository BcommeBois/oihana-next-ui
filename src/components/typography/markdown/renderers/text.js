/**
 * Markdown text renderers (p, ul, ol, li).
 *
 * @module components/typography/markdown/renderers/text
 */

import cn from '../../../../themes/helpers/cn' ;

export const p = props =>
(
    <p id={ props.id } className="my-4 leading-relaxed">
        { props.children }
    </p>
) ;

export const ul = props =>
(
    <ul id={ props.id } className="list-disc list-inside my-2! space-y-1! [&::marker]:text-base-content">
        { props.children }
    </ul>
) ;

export const ol = props =>
(
    <ol id={ props.id } start={ props.start } className="list-decimal list-inside my-2! space-y-1! [&::marker]:text-base-content">
        { props.children }
    </ol>
) ;

// The box of a task is its marker.
export const li = props =>
(
    <li id={ props.id } className={ cn( 'ml-4! leading-normal!' , props.className?.includes( 'task-list-item' ) && 'list-none' ) }>
        { props.children }
    </li>
) ;