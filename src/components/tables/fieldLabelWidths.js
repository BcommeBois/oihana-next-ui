/**
 * The widths a label column of {@link module:components/tables/FieldTable}
 * may take, and the Tailwind class of each — written whole, so Tailwind sees
 * them.
 *
 * @module components/tables/fieldLabelWidths
 */

/**
 * Two fifths of the table : the label of a record page.
 *
 * @type {string}
 */
export const FIELD_LABEL_WIDE = '2/5' ;

/**
 * One third : for short labels and long values.
 *
 * @type {string}
 */
export const FIELD_LABEL_NARROW = '1/3' ;

/**
 * @type {Readonly<Object<string,string>>}
 */
export const FIELD_LABEL_WIDTHS = Object.freeze(
{
    [ FIELD_LABEL_WIDE ]   : 'w-2/5' ,
    [ FIELD_LABEL_NARROW ] : 'w-1/3' ,
} ) ;
