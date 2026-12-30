import { Children , Fragment } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import { FIELD_TITLE_CLASS } from '../../themes/components/fieldMessage' ;

const isText = node => typeof node === 'string' || typeof node === 'number' ;

/** Puts each text in an element : a bare one in a flex box cannot get narrower than its longest word. */
const holdTexts = node =>
{
    const parts = [] ;

    let text = '' ;

    const close = () =>
    {
        // Between two elements, a space is not drawn. One that does not break is.
        if ( /[^ \t\r\n]/.test( text ) )
        {
            parts.push( <span data-text="" key={ `text-${ parts.length }` }>{ text }</span> ) ;
        }

        text = '' ;
    } ;

    for ( const part of Children.toArray( node?.type === Fragment ? node.props.children : node ) )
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
 * its words only : a short word beside a long one would be cut. Give `min-w-0` to the element
 * that may hold a word longer than the field.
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
