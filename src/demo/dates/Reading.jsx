/**
 * What an example gives : a label, and the value or a dash.
 *
 * @module demo/dates/Reading
 */
const Reading = ( { children , label } ) =>
(
    <p className="text-sm opacity-70">
        { label } <span className="font-mono">{ children ?? '—' }</span>
    </p>
) ;

export default Reading ;
