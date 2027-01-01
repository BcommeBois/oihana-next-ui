import { Children , Fragment } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import { FIELD_TITLE_CLASS } from '../../themes/components/fieldMessage' ;

/** A word of so many letters may be longer than its field. */
const LONG_WORD = /[^\s-]{16}/ ;

/** Such a word is cut when it does not fit beside the rest, and only then. `wrap-anywhere`, for it not to widen the field. */
const MAY_BREAK = 'min-w-16 wrap-anywhere' ;

/** Alone, it wins over the `min-w-0` of a single text : in a row that is tight, it would shrink to a letter a line. */
const MAY_BREAK_ALONE = 'min-w-16! wrap-anywhere' ;

/** The rest gives its room first, as far as its own words let it. */
const REST_FIRST = '[&>:not(img,svg,.shrink-0,[data-text])]:shrink-[99]' ;

const isText = node => typeof node === 'string' || typeof node === 'number' ;

/** Puts each text in an element : a bare one in a flex box cannot get narrower than its longest word. */
const holdTexts = node =>
{
    const nodes = Children.toArray( node?.type === Fragment ? node.props.children : node ) ;
    const alone = nodes.every( isText ) ;
    const parts = [] ;

    let text = '' ;

    const close = () =>
    {
        // Between two elements, a space is not drawn. One that does not break is.
        if ( /[^ \t\r\n]/.test( text ) )
        {
            const breaks = alone ? MAY_BREAK_ALONE : MAY_BREAK ;

            parts.push( <span className={ LONG_WORD.test( text ) ? breaks : undefined } data-text="" key={ `text-${ parts.length }` }>{ text }</span> ) ;
        }

        text = '' ;
    } ;

    for ( const part of nodes )
    {
        if ( isText( part ) )
        {
            text += part ;
        }
        else
        {
            close() ;
            parts.push( part ) ;
        }
    }

    close() ;

    return parts ;
} ;

/**
 * The title above a field. Too long for its field, it wraps, inside a word when it has
 * to, and does not widen it ; beside something else in a row, it never gets narrower than its longest word.
 *
 * So does a text beside an icon, an `svg` or an `img`. Beside anything else, a star or a badge, it
 * wraps between its words, and inside a word of 16 letters or more that is longer than the room left.
 * A `badge` that has no room left beside the text goes under it.
 * Give `min-w-0` to an element of yours that may hold a word longer than the field.
 *
 * @module components/labels/FieldTitle
 *
 * @param {Object} props - Whatever else is given goes to the element : `htmlFor`, `id`.
 * @param {React.ElementType} [props.as='label'] - The element. `span` for a group, named with `aria-labelledby`.
 * @param {React.ReactNode} props.children - The title.
 * @param {string} [props.className] - Additional classes.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <FieldTitle htmlFor="city">City</FieldTitle>
 * <FieldTitle as="span" id="photos"><MdPhoto aria-hidden /> Photos</FieldTitle>
 * ```
 */
const FieldTitle = ( { as : Tag = 'label' , children , className , ...rest } ) =>
{
    const parts = holdTexts( children ) ;

    return (
        <Tag { ...rest } className={ cn( FIELD_TITLE_CLASS , parts.some( ( { props } ) => props?.className === MAY_BREAK ) && REST_FIRST , className ) }>
            { parts }
        </Tag>
    ) ;
} ;

FieldTitle.displayName = 'FieldTitle' ;

export default FieldTitle ;
