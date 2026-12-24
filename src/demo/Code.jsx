/**
 * A few lines of code in the lab, numbered.
 *
 * @module demo/Code
 *
 * @param {Object} props
 * @param {string} props.children - The code. The empty lines around it are dropped.
 */
const Code = ( { children } ) => (
    <div className="mockup-code text-xs">
        { children.trim().split( '\n' ).map( ( line , index ) => ( { id : index + 1 , line } ) ).map( ( { id , line } ) => (
            <pre data-prefix={ id } key={ id }><code>{ line }</code></pre>
        ) ) }
    </div>
) ;

Code.displayName = 'Code' ;

export default Code ;
