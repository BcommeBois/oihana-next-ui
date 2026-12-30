import { Children , Fragment } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import { FIELD_TITLE_CLASS } from '../../themes/components/fieldMessage' ;

/** A word of so many letters may be longer than its field. */
const LONG_WORD = /[^\s-]{16}/ ;

/** Leaves room for the gap and a star. The word is cut when it does not fit in it, and only then. */
const MAY_BREAK = 'max-w-[calc(100%-13px)]' ;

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
            parts.push( <span className={ !alone && LONG_WORD.test( text ) ? MAY_BREAK : undefined } data-text="" key={ `text-${ parts.length }` }>{ text }</span> ) ;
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
 * to ; beside something else in a row, it never gets narrower than its longest word.
 *
 * So does a text beside an icon, an `svg` or an `img`. Beside anything else, it wraps between
 * its words, and inside a word of 16 letters or more that is longer than the field with a star.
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
const FieldTitle = ( { as : Tag = 'label' , children , className , ...rest } ) => (
    <Tag { ...rest } className={ cn( FIELD_TITLE_CLASS , className ) }>
        { holdTexts( children ) }
    </Tag>
) ;

FieldTitle.displayName = 'FieldTitle' ;

export default FieldTitle ;
