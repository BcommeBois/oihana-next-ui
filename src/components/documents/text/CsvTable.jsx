'use client' ;

import cn from '../../../themes/helpers/cn' ;

/**
 * The lines of a CSV as a table : the first one names the columns and stays in
 * sight, and each of the others has its number.
 *
 * @module components/documents/text/CsvTable
 *
 * @param {Object} props
 * @param {string} [props.lineLabel='Line'] - The name of the column of the numbers.
 * @param {string[][]} props.rows - A line may have fewer cells than the first one, or more.
 * @param {boolean} [props.wrap=false] - A long cell goes on several lines.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <CsvTable rows={ [ [ 'name' , 'price' ] , [ 'Oak' , '12,50' ] ] } />
 * ```
 */
const CsvTable = ( { lineLabel = 'Line' , rows , wrap = false } ) =>
{
    const [ head = [] , ...body ] = rows ;

    const columns = Array.from( { length : rows.reduce( ( most , cells ) => Math.max( most , cells.length ) , 0 ) } , ( _ , rank ) => rank ) ;

    const cell = wrap ? 'min-w-24 max-w-md whitespace-pre-line wrap-anywhere' : 'whitespace-nowrap' ;

    return (
        <table className="table table-sm table-pin-rows w-auto min-w-full">
            <thead>
                <tr>
                    <th className="text-end" scope="col"><span className="sr-only">{ lineLabel }</span></th>
                    { columns.map( rank => <th className={ cell } key={ rank } scope="col">{ head[ rank ] }</th> ) }
                </tr>
            </thead>
            <tbody>
                { body.map( ( cells , line ) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: the lines of a file have nothing but their place.
                    <tr className="hover:bg-base-200" key={ line }>
                        <td className="text-end text-base-content/50 tabular-nums select-none">{ line + 1 }</td>
                        { columns.map( rank => <td className={ cn( cell , 'align-top' ) } key={ rank }>{ cells[ rank ] }</td> ) }
                    </tr>
                ) ) }
            </tbody>
        </table>
    ) ;
} ;

CsvTable.displayName = 'CsvTable' ;

export default CsvTable ;
