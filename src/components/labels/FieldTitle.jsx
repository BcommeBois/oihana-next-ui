import cn from '../../themes/helpers/cn' ;

import { FIELD_TITLE_CLASS } from '../../themes/components/fieldMessage' ;

/**
 * The title above a field. Too long for its field, it wraps, inside a word when it has
 * to ; beside something else in a row, it never gets narrower than its longest word.
 *
 * A title made of several elements wraps between its words only : a short word beside a
 * long one would be cut. Give `min-w-0` to the one that may hold a word longer than the field.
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
 * <FieldTitle as="span" id="photos">Photos</FieldTitle>
 * ```
 */
const FieldTitle = ( { as : Tag = 'label' , children , className , ...rest } ) => (
    <Tag { ...rest } className={ cn( FIELD_TITLE_CLASS , className ) }>
        { /* A bare text in a flex box cannot get narrower than its longest word. */ }
        { typeof children === 'string' ? <span className="min-w-0">{ children }</span> : children }
    </Tag>
) ;

FieldTitle.displayName = 'FieldTitle' ;

export default FieldTitle ;
