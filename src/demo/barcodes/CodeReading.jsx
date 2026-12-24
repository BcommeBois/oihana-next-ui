import Badge from '@/components/Badge' ;

/** A GS1 separator, made visible. */
const visible = text => text.replaceAll( '\u001d' , '␝' ) ;

/**
 * One reading of a code : its format, its value, its GS1 elements.
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.after]  - At the end of the line : the time of the reading.
 * @param {React.ReactNode} [props.before] - At the start of the line : its rank.
 * @param {Object} props.reading - What the scanner and `detectInImage` give.
 */
const CodeReading = ( { after , before , reading : { elements , format , gs1 , rawValue , symbology , value } } ) => (
    <li className="flex flex-col gap-2 rounded-box bg-base-100 px-3 py-2">
        <div className="flex flex-wrap items-center gap-2">
            { before }
            <Badge color="primary" size="sm">{ format }</Badge>
            { gs1 && <Badge color="secondary" size="sm">GS1</Badge> }
            { symbology && <Badge size="sm" style="outline">{ symbology }</Badge> }
            <span className="font-mono text-sm break-all">{ visible( value ) }</span>
            { after }
        </div>
        { elements && (
            <div className="flex flex-wrap gap-2">
                { elements.map( ( { ai , data } ) => (
                    <span key={ ai + data } className="rounded-box bg-base-200 px-2 py-0.5 font-mono text-xs">
                        ({ ai }) { data }
                    </span>
                ) ) }
            </div>
        ) }
        { rawValue !== value && (
            <span className="font-mono text-xs text-base-content/50 break-all">
                rawValue : { visible( rawValue ) }
            </span>
        ) }
    </li>
) ;

CodeReading.displayName = 'CodeReading' ;

export default CodeReading ;
