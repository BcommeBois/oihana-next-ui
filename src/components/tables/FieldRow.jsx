'use client' ;

import { use } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import FieldTableContext from './FieldTableContext' ;

import { FIELD_LABEL_WIDTHS , FIELD_LABEL_WIDE } from './fieldLabelWidths' ;

/**
 * One line of a label / value table : the label on the left, muted and on one
 * line, the value on the right.
 *
 * The label stays at the top when the value runs on several lines, and a long
 * value without spaces — an address, a link, an identifier — wraps instead of
 * overflowing the card.
 *
 * Meant inside a {@link module:components/tables/FieldTable}, which gives the
 * width of the label column ; `labelWidth` overrides it for this row.
 *
 * @module components/tables/FieldRow
 *
 * @example
 * ```jsx
 * <FieldTable>
 *     <FieldRow label="Author" value="Ada Lovelace" />
 *     <FieldRow label="Available" value={ <YesNoBadge value={ true } /> } />
 * </FieldTable>
 * ```
 *
 * @param {Object}          props
 * @param {string}          [props.className]  - Additional classes on the row.
 * @param {React.ReactNode} props.label
 * @param {'2/5'|'1/3'}     [props.labelWidth] - The width of the label column ; the table's when left out.
 * @param {string}          [props.valueClassName] - Additional classes on the value cell (`tabular-nums` for figures…).
 * @param {React.ReactNode} [props.value]
 */
const FieldRow = ( { className , label , labelWidth , value , valueClassName } ) =>
{
    const table = use( FieldTableContext ) ;
    const width = FIELD_LABEL_WIDTHS[ labelWidth ?? table?.labelWidth ] ?? FIELD_LABEL_WIDTHS[ FIELD_LABEL_WIDE ] ;

    return (
        <tr className={ cn( 'border-b border-base-300 last:border-0' , className ) }>
            <td className={ cn( 'py-1.5 pr-4 align-top text-sm font-medium whitespace-nowrap text-longer:whitespace-normal text-muted' , width ) }>
                { label }
            </td>
            <td className={ cn( 'py-1.5 text-sm wrap-anywhere' , valueClassName ) }>
                { value }
            </td>
        </tr>
    ) ;
} ;

FieldRow.displayName = 'FieldRow' ;

export default FieldRow ;
