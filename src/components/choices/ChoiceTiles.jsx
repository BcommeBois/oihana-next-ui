'use client' ;

/**
 * ChoiceTiles — a question whose few answers are seen all at once, each one in a
 * tile with its mark, its name and its sentence. One answer, or several with
 * `multiple`.
 *
 * From two to ten answers. Without a sentence nor an icon, a
 * {@link module:components/SegmentedControl} is shorter ; beyond ten, open a
 * {@link module:components/pickers/OptionPickerModal}.
 *
 * Controlled only.
 *
 * The group needs a name : `label` shows it, `aria-label` or `aria-labelledby` give it
 * when the title is already written above, in a `FormZone` for instance.
 *
 * @module components/choices/ChoiceTiles
 */

import { useId } from 'react' ;

import FieldTitle from '../labels/FieldTitle' ;

import { FIELD_ERROR_CLASS , FIELD_HELPER_CLASS } from '../../themes/components/fieldMessage' ;

import cn             from '../../themes/helpers/cn' ;
import useScaledValue from '../../themes/hooks/useScaledValue' ;
import getGridCols    from '../../themes/layout/gridCols' ;

import ChoiceTile from './ChoiceTile' ;

/** One column on a phone, whatever is asked. */
const COLUMNS =
{
    1 : 1 ,
    2 : { xs : 1 , sm : 2 } ,
    3 : { xs : 1 , sm : 3 } ,
} ;

/**
 * The same, by the width of the group : tiles that are `stacked` fit side by side on a phone. Whole
 * literals : Tailwind reads them here.
 */
const STACKED_COLUMNS =
{
    1 : 'grid-cols-1' ,
    2 : 'grid-cols-1 @2xs:grid-cols-2' ,
    3 : 'grid-cols-1 @2xs:grid-cols-3' ,
} ;

/**
 * @typedef {Object} ChoiceTileOption
 * @property {string}          [className] - Additional classes of its tile, such as `sm:col-span-2`. It looks at the screen alone, where the columns count the size of the texts.
 * @property {boolean}         [disabled]  - Shown but not offered.
 * @property {React.ReactNode} [helper]    - A sentence under the name.
 * @property {React.ReactNode} label       - The name of the answer.
 * @property {React.ReactNode} [mark]      - An icon, a dot of colour, an image.
 * @property {string|number}   value       - Unique in the group.
 */

/**
 * @param {Object}   props
 * @param {string}   [props.aria-label]      - The name of the group, without a `label`.
 * @param {string}   [props.aria-labelledby] - The id of the title of the group, without a `label`.
 * @param {string}   [props.className]       - Additional classes of the group.
 * @param {1|2|3}    [props.columns=1]       - Columns from `sm` up. One below it. With `stacked`, once the group is 288 px wide.
 * @param {boolean}  [props.disabled=false]  - No answer can be chosen.
 * @param {React.ReactNode} [props.error]    - What is wrong, under the tiles. It takes the place of `helper`.
 * @param {string}   [props.gridClassName]   - Another grid, such as `grid-cols-2` for short names. Leave `columns` out with it.
 * @param {React.ReactNode} [props.helper]   - A sentence under the tiles.
 * @param {React.ReactNode} [props.label]    - The title of the group.
 * @param {boolean}  [props.multiple=false]  - Several answers : checkboxes, and `value` is an array.
 * @param {string}   [props.name]            - The name of the controls in a form. Unique by default.
 * @param {( value : any ) => void} [props.onChange] - Called with the new `value` : the one of an option, or a new array.
 * @param {ChoiceTileOption[]} [props.options=[]]
 * @param {boolean}  [props.stacked=false]   - The `mark` above the name : two or three short names stay side by side on a phone. They go back to rows when the group is narrow, or the texts are bigger.
 * @param {string|number|Array<string|number>} [props.value] - With `multiple`, what is in no option is kept.
 *
 * @returns {React.ReactElement}
 *
 * @example
 * ```jsx
 * <ChoiceTiles
 *     columns  = { 2 }
 *     label    = "Delivery"
 *     onChange = { setDelivery }
 *     options  =
 *     { [
 *         { helper : 'In two or three days.' , label : 'At home'  , mark : <MdHome size={ 24 } />  , value : 'home'  } ,
 *         { helper : 'Ready in two hours.'   , label : 'In store' , mark : <MdStore size={ 24 } /> , value : 'store' } ,
 *     ] }
 *     value    = { delivery }
 * />
 * ```
 *
 * @example
 * ```jsx
 * // Several answers, named by a title written elsewhere.
 * <ChoiceTiles aria-label="Interests" multiple onChange={ setInterests } options={ options } value={ interests } />
 * ```
 */
const ChoiceTiles =
({
    'aria-label'      : ariaLabel ,
    'aria-labelledby' : ariaLabelledBy ,
    className ,
    columns  = 1 ,
    disabled = false ,
    error ,
    gridClassName ,
    helper ,
    label ,
    multiple = false ,
    name ,
    onChange ,
    options = [] ,
    stacked  = false ,
    value ,
}) =>
{
    const id = useId() ;

    const labelId   = `${ id }-label` ;
    const messageId = `${ id }-message` ;

    const message = error || helper ;

    const chosen = multiple ? value ?? [] : [ value ] ;

    const choose = ( option , checked ) =>
    {
        if ( !multiple )
        {
            onChange?.( option ) ;
            return ;
        }

        onChange?.( checked ? [ ...chosen , option ] : chosen.filter( item => item !== option ) ) ;
    } ;

    const across = useScaledValue( COLUMNS[ columns ] ?? COLUMNS[ 1 ] ) ;

    const grid = stacked ? STACKED_COLUMNS[ columns ] ?? STACKED_COLUMNS[ 1 ] : getGridCols( across ) ;

    return (
        // biome-ignore lint/a11y/useAriaPropsSupportedByRole: the role is one of two : both take a name, and the group of radios alone an error.
        <div
            aria-describedby = { message ? messageId : undefined }
            aria-invalid     = { ( !multiple && Boolean( error ) ) || undefined }
            aria-label       = { label ? undefined : ariaLabel }
            aria-labelledby  = { label ? labelId : ariaLabelledBy }
            className        = { cn( 'flex min-w-0 flex-col gap-2' , stacked && '@container' , className ) }
            role             = { multiple ? 'group' : 'radiogroup' }
        >
            { label && <FieldTitle as="span" id={ labelId }>{ label }</FieldTitle> }

            <div className={ cn( 'grid gap-2' , grid , gridClassName ) }>
                { options.map( ( { value : option , ...tile } ) => (
                    <ChoiceTile
                        { ...tile }
                        checked  = { chosen.includes( option ) }
                        disabled = { disabled || tile.disabled }
                        invalid  = { multiple && Boolean( error ) }
                        key      = { `${ typeof option }-${ option }` }
                        name     = { name ?? id }
                        onChange = { checked => choose( option , checked ) }
                        stacked  = { stacked }
                        type     = { multiple ? 'checkbox' : 'radio' }
                        value    = { option ?? '' }
                    />
                ) ) }
            </div>

            { message && <p className={ error ? FIELD_ERROR_CLASS : FIELD_HELPER_CLASS } id={ messageId }>{ message }</p> }

        </div>
    ) ;
} ;

ChoiceTiles.displayName = 'ChoiceTiles' ;

export default ChoiceTiles ;
