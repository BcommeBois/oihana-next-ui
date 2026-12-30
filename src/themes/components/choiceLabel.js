/**
 * The label of a choice — a checkbox, a toggle, a radio button — sized with
 * its control.
 *
 * daisyUI 5's `label` class greys its text (60 % of the ink) and keeps it on
 * one line, and nothing follows the control's `size` : the classes below give
 * the label the size of the form fields of the same size, the full ink, and
 * let a long label wrap, inside a word when it has to. Being utilities, they win over the `label` class, and
 * a `labelClassName` given after them wins over them.
 *
 * The element that holds the text takes `min-w-0`, without which a word longer than the
 * line would not wrap. Not `wrap-anywhere` : in a row that is tight, it lets a label
 * shrink to a letter a line.
 *
 * @module themes/components/choiceLabel
 */

import { LG , MD , SM , XL , XS } from '../sizing/sizes' ;

/**
 * The text size of a label, by the size of its control. `sm` and `md` read at
 * the size of daisyUI 5's form fields.
 *
 * @type {Object<string,string>}
 */
export const CHOICE_LABEL_SIZES = Object.freeze(
{
    [ XS ] : 'text-xs' ,
    [ SM ] : 'text-sm' ,
    [ MD ] : 'text-sm' ,
    [ LG ] : 'text-base' ,
    [ XL ] : 'text-lg' ,
} ) ;

/**
 * The classes of the label of a choice, for the size of its control.
 *
 * @param {string} [size='md'] - The control's size : `xs`, `sm`, `md`, `lg`, `xl`.
 * @returns {string}
 *
 * @example
 * ```js
 * getChoiceLabelClasses( 'sm' ) ; // 'text-sm text-base-content whitespace-normal wrap-break-word'
 * ```
 */
const getChoiceLabelClasses = ( size = MD ) => `${ CHOICE_LABEL_SIZES[ size ] ?? CHOICE_LABEL_SIZES[ MD ] } text-base-content whitespace-normal wrap-break-word` ;

export default getChoiceLabelClasses ;
