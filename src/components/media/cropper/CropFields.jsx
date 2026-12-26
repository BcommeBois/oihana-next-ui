import { useState } from 'react' ;

/**
 * One number of the frame. It is applied as it is typed, and what is typed stays until
 * the field is left, even when the frame could not follow it.
 *
 * @param {Object} props
 * @param {string} props.label
 * @param {number} props.max
 * @param {number} [props.min=0]
 * @param {Function} props.onChange - `( value : number ) => void`.
 * @param {number} props.value
 */
const CropField = ( { label , max , min = 0 , onChange , value } ) =>
{
    const [ draft , setDraft ] = useState( null ) ;

    return (
        <label className="flex items-center gap-2 text-sm">
            <span className="text-base-content/70">{ label }</span>
            <input
                autoComplete = "off"
                className    = "input input-sm w-24 tabular-nums"
                inputMode    = "numeric"
                max          = { max }
                min          = { min }
                onBlur       = { () => setDraft( null ) }
                onChange     = { event =>
                {
                    const { value : typed , valueAsNumber : next } = event.target ;

                    setDraft( typed ) ;

                    if ( Number.isFinite( next ) )
                    {
                        onChange( next ) ;
                    }
                } }
                onKeyDown    = { event =>
                {
                    // The form the image is in would leave.
                    if ( event.key === 'Enter' )
                    {
                        event.preventDefault() ;
                        setDraft( null ) ;
                    }
                } }
                type         = "number"
                value        = { draft ?? value }
            />
        </label>
    ) ;
} ;

/**
 * The place and the size of the frame, in pixels of the image : an exact crop, without
 * dragging anything.
 *
 * @module components/media/cropper/CropFields
 *
 * @param {Object} props
 * @param {string} props.id
 * @param {Object} props.labels
 * @param {Object} props.state - From {@link module:components/media/cropper/useCropState}.
 */
const CropFields = ( { id , labels , state } ) =>
{
    const { bounds , place , rounded } = state ;

    const words = labels.fields ?? {} ;

    return (
        <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-base-300 bg-base-100 px-4 py-2" id={ id }>
            <legend className="sr-only">{ words.legend ?? 'Place and size, in pixels' }</legend>
            <CropField label={ words.x      ?? 'Left'   } max={ bounds.width  - rounded.width  } onChange={ x => place( { x } ) }      value={ rounded.x } />
            <CropField label={ words.y      ?? 'Top'    } max={ bounds.height - rounded.height } onChange={ y => place( { y } ) }      value={ rounded.y } />
            <CropField label={ words.width  ?? 'Width'  } max={ bounds.width }  min={ 1 } onChange={ width => place( { width } ) }   value={ rounded.width } />
            <CropField label={ words.height ?? 'Height' } max={ bounds.height } min={ 1 } onChange={ height => place( { height } ) } value={ rounded.height } />
        </fieldset>
    ) ;
} ;

CropFields.displayName = 'CropFields' ;

export default CropFields ;
