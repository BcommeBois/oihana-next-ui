'use client' ;

/**
 * IconFamilyCards — the families of {@link module:components/pickers/IconPickerModal}
 * when they are too many for buttons : they unfold under the search.
 *
 * @module components/pickers/IconFamilyCards
 */

import cn             from '../../themes/helpers/cn' ;
import useScaledValue from '../../themes/hooks/useScaledValue' ;
import getGridCols    from '../../themes/layout/gridCols' ;

import getChoiceCardClasses from '../../themes/components/choiceCard' ;

const COLUMNS = { xs : 2 , sm : 3 } ;

/**
 * @param {Object}  props
 * @param {import('./IconPickerModal').IconFamilyChoice[]} props.families
 * @param {string}  props.id        - For the `aria-controls` of the button that unfolds it.
 * @param {string}  props.label     - The name of the group, for a screen reader.
 * @param {(id: string) => void} props.onSelect
 * @param {boolean} props.open
 * @param {string}  props.value     - The `id` of the family looked at.
 */
const IconFamilyCards = ( { families , id , label , onSelect , open , value } ) =>
(
    <div
        className = { cn( 'grid shrink-0 transition-[grid-template-rows,margin] duration-200 motion-reduce:transition-none' , open ? 'mb-3 grid-rows-[1fr]' : 'grid-rows-[0fr]' ) }
        id        = { id }
        inert     = { !open }
    >
        <div className="min-h-0 overflow-hidden">
            { /* biome-ignore lint/a11y/useSemanticElements: these are buttons that change what is shown, not the fields of a form. */ }
            <div aria-label={ label } className={ cn( 'grid max-h-[40dvh] gap-2 overflow-y-auto p-0.5' , getGridCols( useScaledValue( COLUMNS ) ) ) } role="group">
                { families.map( ( { description , id : family , label : name } ) => (
                    <button
                        aria-pressed = { family === value }
                        className    = { getChoiceCardClasses( { checked : family === value , className : 'flex min-h-11 min-w-0 flex-col justify-center px-3 py-2 text-start focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current' } ) }
                        key          = { family }
                        onClick      = { () => onSelect( family ) }
                        type         = "button"
                    >
                        <span className="text-sm font-medium wrap-break-word">{ name }</span>
                        { description && <span className="text-xs text-muted">{ description }</span> }
                    </button>
                ) ) }
            </div>
        </div>
    </div>
) ;

IconFamilyCards.displayName = 'IconFamilyCards' ;

export default IconFamilyCards ;
