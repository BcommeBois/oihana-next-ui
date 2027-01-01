'use client' ;

import Loading from '../Loading' ;

import cn from '../../themes/helpers/cn' ;
import { TRUNCATE_NAME } from '../../themes/typography/textOverflow' ;

import Checkbox from './Checkbox' ;

/**
 * @typedef {Object} CheckMatrixColumn
 * @property {string} id - The key of the column.
 * @property {React.ReactNode} label - Its heading : a short word, it shares the line with the others.
 * @property {boolean} [disabled] - The whole column is out of reach.
 * @property {React.ReactNode} [help] - Beside the heading : an aid that opens on a tap, not on a hover alone.
 */

/**
 * @typedef {Object} CheckMatrixRow
 * @property {string} id - The key of the row, unique in the matrix.
 * @property {React.ReactNode} title - Its first line, cut when the room is short.
 * @property {string[]} checked - The ids of the columns ticked on this row.
 * @property {React.ReactNode} [adornment] - After the title : a lock, a badge.
 * @property {React.ReactNode} [avatar] - Before the lines : a picture, an icon.
 * @property {boolean} [busy] - A change is on its way : the boxes of the row wait, a spinner says so.
 * @property {React.ReactNode} [note] - A third line, never cut : a warning, a remark.
 * @property {React.ReactNode} [subtitle] - A second line, cut too.
 *
 * Any other field is handed back untouched to `onToggle`, `isDisabled` and `cellLabel`.
 */

const isText = value => typeof value === 'string' || typeof value === 'number' ;

/**
 * The name of a box, when the host gives none : « Write — Editors ».
 *
 * @param {CheckMatrixRow} row
 * @param {CheckMatrixColumn} column
 * @returns {string}
 */
const nameOf = ( row , column ) => [ [ column.label , column.id ] , [ row.title , row.id ] ]
    .map( ( [ words , id ] ) => isText( words ) ? words : id )
    .join( ' — ' ) ;

/** The least a column of boxes keeps when the room is short, in rem. */
const COLUMN_MIN = 3.5 ;

/**
 * In a narrow frame, the name of a row goes above its boxes. The more columns, the sooner.
 *
 * The elements keep the `display` of a table, and so their roles : the first column has no width, its
 * content overflows on the whole line, and the boxes stand in the room kept under it.
 */
const NARROW =
[
    {
        upTo    : 2 ,
        box     : '@max-sm:w-auto @max-sm:min-w-0 @max-sm:pt-0 @max-sm:pb-2 @max-sm:align-bottom' ,
        corner  : '@max-sm:w-0 @max-sm:px-0' ,
        heading : '@max-sm:w-auto @max-sm:min-w-0 @max-sm:px-0.5' ,
        name    : '@max-sm:sticky @max-sm:left-0 @max-sm:z-1 @max-sm:px-0 @max-sm:pb-15 @max-sm:align-top' ,
        room    : '@max-sm:w-[100cqw] @max-sm:px-1' ,
        table   : '@max-sm:table-fixed' ,
        words   : '@max-sm:max-w-full @max-sm:flex-wrap @max-sm:wrap-anywhere' ,
    } ,
    {
        upTo    : 4 ,
        box     : '@max-lg:w-auto @max-lg:min-w-0 @max-lg:pt-0 @max-lg:pb-2 @max-lg:align-bottom' ,
        corner  : '@max-lg:w-0 @max-lg:px-0' ,
        heading : '@max-lg:w-auto @max-lg:min-w-0 @max-lg:px-0.5' ,
        name    : '@max-lg:sticky @max-lg:left-0 @max-lg:z-1 @max-lg:px-0 @max-lg:pb-15 @max-lg:align-top' ,
        room    : '@max-lg:w-[100cqw] @max-lg:px-1' ,
        table   : '@max-lg:table-fixed' ,
        words   : '@max-lg:max-w-full @max-lg:flex-wrap @max-lg:wrap-anywhere' ,
    } ,
    {
        upTo    : Infinity ,
        box     : '@max-2xl:w-auto @max-2xl:min-w-0 @max-2xl:pt-0 @max-2xl:pb-2 @max-2xl:align-bottom' ,
        corner  : '@max-2xl:w-0 @max-2xl:px-0' ,
        heading : '@max-2xl:w-auto @max-2xl:min-w-0 @max-2xl:px-0.5' ,
        name    : '@max-2xl:sticky @max-2xl:left-0 @max-2xl:z-1 @max-2xl:px-0 @max-2xl:pb-15 @max-2xl:align-top' ,
        room    : '@max-2xl:w-[100cqw] @max-2xl:px-1' ,
        table   : '@max-2xl:table-fixed' ,
        words   : '@max-2xl:max-w-full @max-2xl:flex-wrap @max-2xl:wrap-anywhere' ,
    } ,
] ;

/**
 * Rows against a few columns of check boxes : who may do what.
 *
 * It ticks nothing by itself : each click goes to `onToggle`, and the host gives
 * the new state back in `rows`. A box is out of reach when its column is
 * `disabled`, when its row is `busy`, or when `isDisabled` says so.
 *
 * The columns of boxes all have the same width : several matrices with the same
 * columns, one under the other, line their boxes up.
 *
 * In a narrow frame, a phone or a side column, the name of a row takes the whole
 * line and its boxes go under it. The width of the component decides, not the one
 * of the screen : below 24rem up to two columns, 32rem up to four, 42rem beyond.
 * So it needs a parent that has a width of its own : in one that fits its content
 * (`w-fit`), it has none.
 *
 * @module components/checkboxes/CheckMatrix
 *
 * @param {Object} props
 * @param {CheckMatrixColumn[]} props.columns
 * @param {Function} props.onToggle - `( row , column , next ) => void`, `next` being the state asked for.
 * @param {CheckMatrixRow[]} props.rows
 * @param {Function} [props.cellLabel] - `( row , column ) => string`, the name of a box for a screen reader. By default the heading and the title, or their `id` when they are not a text.
 * @param {string} [props.className] - Additional classes around the table.
 * @param {string} [props.color='neutral'] - The colour of the boxes.
 * @param {React.ReactNode} [props.empty] - Said when there is no row.
 * @param {Function} [props.isDisabled] - `( row , column , checked ) => boolean` : a box out of reach.
 * @param {React.ReactNode} [props.label] - The heading of the first column, for a screen reader only.
 *
 * @example
 * ```jsx
 * <CheckMatrix
 *     columns  = { [ { id : 'read' , label : 'Read' } , { id : 'write' , label : 'Write' } ] }
 *     empty    = "No team."
 *     label    = "Team"
 *     onToggle = { ( row , column , next ) => save( row.id , column.id , next ) }
 *     rows     = { [ { checked : [ 'read' ] , id : 'editors' , title : 'Editors' } ] }
 * />
 * ```
 */
const CheckMatrix =
({
    cellLabel = nameOf ,
    className ,
    color = 'neutral' ,
    columns = [] ,
    empty ,
    isDisabled ,
    label ,
    onToggle ,
    rows = [] ,
}) =>
{
    const narrow = NARROW.find( ( { upTo } ) => columns.length <= upTo ) ;

    return (
        <div className={ cn( '@container overflow-x-auto' , className ) }>
            <table className={ cn( 'table table-sm w-full' , narrow.table ) } style={ { minWidth : `${ columns.length * COLUMN_MIN }rem` } }>

                { /* Over an empty table, the headings are kept for a screen reader only. */ }
                <thead className={ cn( rows.length === 0 && 'sr-only' ) }>
                    <tr className="border-base-content/15">
                        <th className={ cn( 'w-full' , narrow.corner ) } scope="col">
                            <span className="sr-only">{ label }</span>
                        </th>
                        { columns.map( column => (
                            <th
                                className = { cn(
                                    'w-16 min-w-16 px-1 text-center text-xs font-semibold text-base-content/80' ,
                                    narrow.heading ,
                                    column.disabled && 'text-base-content/50' ,
                                ) }
                                key       = { column.id }
                                scope     = "col"
                            >
                                <span className={ cn( 'inline-flex items-center justify-center gap-0.5' , narrow.words ) }>
                                    { column.label }
                                    { column.help }
                                </span>
                            </th>
                        ) ) }
                    </tr>
                </thead>

                <tbody>

                    { rows.length === 0 && empty && (
                        <tr>
                            <td className="py-3 text-sm text-muted" colSpan={ columns.length + 1 }>{ empty }</td>
                        </tr>
                    ) }

                    { rows.map( row => (
                        <tr aria-busy={ row.busy === true } className="border-base-content/10" key={ row.id }>

                            <th className={ cn( 'w-full max-w-0 py-2.5 text-start font-normal' , narrow.name ) } scope="row">
                                <div className={ cn( 'flex min-w-0 items-center gap-3' , narrow.room ) }>
                                    { row.avatar && <div className="shrink-0">{ row.avatar }</div> }
                                    <div className="flex min-w-0 flex-col">
                                        <div className="flex min-w-0 items-center gap-2">
                                            <div className="flex min-w-0 flex-col">
                                                <span className={ cn( 'max-w-full text-sm font-medium text-base-content' , TRUNCATE_NAME ) }>{ row.title }</span>
                                                { row.subtitle && <span className={ cn( 'max-w-full text-xs text-muted' , TRUNCATE_NAME ) }>{ row.subtitle }</span> }
                                            </div>
                                            { row.adornment }
                                            { row.busy && <Loading animation="spinner" className="shrink-0" size="xs" /> }
                                        </div>
                                        { row.note && <div className="mt-1 text-xs text-base-content/80">{ row.note }</div> }
                                    </div>
                                </div>
                            </th>

                            { columns.map( column =>
                            {
                                const checked = row.checked?.includes( column.id ) === true ;

                                const disabled = row.busy === true
                                    || column.disabled === true
                                    || isDisabled?.( row , column , checked ) === true ;

                                return (
                                    <td className={ cn( 'w-16 min-w-16 px-1' , narrow.box ) } key={ column.id }>
                                        <Checkbox
                                            aria-label        = { cellLabel( row , column ) }
                                            checkboxClassName = "disabled:opacity-50"
                                            checked           = { checked }
                                            color             = { color }
                                            disabled          = { disabled }
                                            labelClassName    = "justify-center p-3"
                                            onChange          = { () => onToggle?.( row , column , !checked ) }
                                            size              = "sm"
                                        />
                                    </td>
                                ) ;
                            } ) }

                        </tr>
                    ) ) }

                </tbody>

            </table>
        </div>
    ) ;
} ;

CheckMatrix.displayName = 'CheckMatrix' ;

export default CheckMatrix ;
