'use client' ;

import { Children , useMemo } from 'react' ;

import cn from '../../themes/helpers/cn' ;

import FieldRow          from './FieldRow' ;
import FieldTableContext from './FieldTableContext' ;

import { FIELD_LABEL_WIDTHS , FIELD_LABEL_WIDE } from './fieldLabelWidths' ;

/**
 * A label / value table — the facts of a record page : one line per field,
 * the label on the left, the value on the right.
 *
 * Its lines come from `rows`, or are written as {@link module:components/tables/FieldRow}
 * children (both may be given : `rows` first). An entry of `rows` that is
 * `false`, `null` or `undefined` is left out, so a field shown on a condition
 * reads `condition && { label , value }`.
 *
 * Nothing is drawn when there is no line : the card around it can hide itself.
 *
 * @module components/tables/FieldTable
 *
 * @example
 * ```jsx
 * <FieldTable
 *     rows =
 *     { [
 *         { label : 'Title'  , value : book.title } ,
 *         { label : 'Author' , value : book.author } ,
 *         book.isbn && { label : 'ISBN' , value : book.isbn } ,
 *     ] }
 * />
 * ```
 *
 * @param {Object}            props
 * @param {React.ReactNode}   [props.children]           - `FieldRow` lines, after those of `rows`.
 * @param {string}            [props.className]          - Additional classes on the table.
 * @param {'2/5'|'1/3'}       [props.labelWidth='2/5']   - The width of the label column, for every line.
 * @param {Array<?{ key? : string|number , label : React.ReactNode , value : React.ReactNode , valueClassName? : string }|false>} [props.rows]
 *
 * @returns {?React.ReactElement}
 */
const FieldTable = ( { children , className , labelWidth = FIELD_LABEL_WIDE , rows } ) =>
{
    const lines = Array.isArray( rows ) ? rows.filter( row => row !== null && typeof row === 'object' ) : [] ;
    const added = Children.toArray( children ) ;

    const width   = labelWidth in FIELD_LABEL_WIDTHS ? labelWidth : FIELD_LABEL_WIDE ;
    const context = useMemo( () => ( { labelWidth : width } ) , [ width ] ) ;

    if ( lines.length === 0 && added.length === 0 )
    {
        return null ;
    }

    return (
        <FieldTableContext value={ context }>
            <table className={ cn( 'w-full' , className ) }>
                <tbody>
                    { lines.map( ( { key , label , value , valueClassName } , index ) => (
                        <FieldRow
                            key            = { key ?? index }
                            label          = { label }
                            value          = { value }
                            valueClassName = { valueClassName }
                        />
                    ) ) }
                    { added }
                </tbody>
            </table>
        </FieldTableContext>
    ) ;
} ;

FieldTable.displayName = 'FieldTable' ;

export default FieldTable ;
