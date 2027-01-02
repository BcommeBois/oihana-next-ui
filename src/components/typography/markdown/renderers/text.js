/**
 * Markdown text renderers (p, ul, ol, li, kbd, mark).
 *
 * @module components/typography/markdown/renderers/text
 */

import cn from '../../../../themes/helpers/cn' ;

import Kbd from '../../../Kbd' ;

export const p = props =>
(
    <p id={ props.id } className="my-4 spaced:my-[2em] leading-relaxed">
        { props.children }
    </p>
) ;

export const ul = props =>
(
    <ul id={ props.id } className="list-disc ps-8 text-start my-2! space-y-1! [&::marker]:text-base-content">
        { props.children }
    </ul>
) ;

export const ol = props =>
(
    <ol id={ props.id } start={ props.start } className="list-decimal ps-8 text-start my-2! space-y-1! [&::marker]:text-base-content">
        { props.children }
    </ol>
) ;

// The box of a task is its marker, and hangs where a marker does.
export const li = props =>
(
    <li id={ props.id } className={ cn( 'leading-normal!' , props.className?.includes( 'task-list-item' ) && 'list-none [&>input]:-ms-5 [&>input]:me-2 [&>p>input]:-ms-5 [&>p>input]:me-2' ) }>
        { props.children }
    </li>
) ;

// `<kbd><kbd>Ctrl</kbd>+<kbd>K</kbd></kbd>` : each key is drawn, not what holds them.
export const kbd = ( { children , className , id , node , style } ) => node?.children.some( ( { tagName } ) => tagName === 'kbd' ) ? <kbd className={ className } id={ id } style={ style }>{ children }</kbd> : <Kbd className={ className } id={ id } size="sm" style={ style }>{ children }</Kbd> ;

export const mark = props => <mark id={ props.id } className={ cn( 'rounded-sm bg-warning px-0.5 text-warning-content [&_code]:text-inherit' , props.className ) } style={ props.style }>{ props.children }</mark> ;
