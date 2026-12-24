/**
 * ChoiceRow — the name of a prop, then a button for each of its values.
 *
 * @module demo/ChoiceRow
 */

import Button from '@/components/Button' ;

/**
 * A row of buttons that sets one value.
 *
 * @param {Object}   props
 * @param {string}   props.label - The prop it sets.
 * @param {string}   [props.none] - The name of the empty choice ; omitted, there is none.
 * @param {Function} props.onChange
 * @param {string[]} props.options
 * @param {string}   [props.value]
 */
const ChoiceRow = ( { label , none , onChange , options , value } ) =>
(
    <div className="flex flex-wrap items-center gap-2">
        <span className="w-36 font-mono text-sm">{ label }</span>
        { none && (
            <Button active={ !value } activeColor="primary" onClick={ () => onChange( undefined ) } size="xs">{ none }</Button>
        ) }
        { options.map( option => (
            <Button active={ value === option } activeColor="primary" key={ option } onClick={ () => onChange( option ) } size="xs">{ option }</Button>
        ) ) }
    </div>
) ;

ChoiceRow.displayName = 'ChoiceRow' ;

export default ChoiceRow ;
