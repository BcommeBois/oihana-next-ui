'use client' ;

import { useEffect, useRef, useId } from 'react'

import joinIds from '../helpers/joinIds' ;

import cn from '../../themes/helpers/cn'

import getToggleClasses from '../../themes/components/toggle'
import getChoiceLabelClasses from '../../themes/components/choiceLabel'
import useMergeRefs     from '../../hooks/useMergeRefs'

/**
 * Toggle (switch) component for DaisyUI 5.
 *
 * By default the label and the switch sit at the two ends of the available
 * width, as in a list of settings. `inline` keeps them side by side, the
 * toggle only as wide as its content — for a lone switch in a column.
 *
 * @param {Object} props
 * @param {boolean} [props.checked] - Controlled checked state
 * @param {string} [props.className] - Additional classes for container
 * @param {string} [props.color] - Toggle color: 'primary', 'secondary', etc.
 * @param {boolean} [props.defaultChecked] - Default checked state (uncontrolled)
 * @param {boolean} [props.disabled=false] - Disabled state
 * @param {string} [props.error] - Error message
 * @param {string} [props.helper] - Helper text (always visible)
 * @param {string} [props.id] - Input ID
 * @param {boolean} [props.indeterminate=false] - Indeterminate state
 * @param {boolean} [props.inline=false] - Keep the label next to the switch, the toggle as wide as its content, instead of spreading them over the width
 * @param {string} [props.label] - Label text
 * @param {string} [props.labelClassName] - Additional classes for label container
 * @param {'left' | 'right'} [props.labelPosition='left'] - Label position
 * @param {string} [props.name] - Input name
 * @param {Function} [props.onChange] - Change handler: (event) => void
 * @param {string} [props.size='md'] - Size: 'xs', 'sm', 'md', 'lg', 'xl'
 * @param {string} [props.toggleClassName] - Additional classes for toggle input
 * @param {*} [props.value] - Input value
 * @param {Object} [props.ref] - Ref for toggle input (React 19)
 */
const Toggle =
({
    checked ,
    className ,
    color ,
    defaultChecked ,
    disabled = false ,
    error ,
    helper ,
    id ,
    indeterminate = false ,
    inline = false ,
    label ,
    labelClassName ,
    labelPosition = 'left' ,
    name ,
    onChange ,
    size = 'md' ,
    toggleClassName ,
    value ,

    toggleRef : _ignore , // Extracted so it never reaches the DOM
    ref ,

    'aria-describedby' : describedBy ,
    ...rest
}) =>
{
    const fallbackId = useId() ;
    const inputId    = id || fallbackId ;
    const helperId   = `${ inputId }-helper` ;
    const hasError   = Boolean( error ) ;

    // --------- Refs management

    const internalRef = useRef( null ) ;
    const mergedRef   = useMergeRefs( internalRef, ref ) ;

    // --------- Styles

    const toggleClasses = getToggleClasses({
        className : toggleClassName ,
        color     : hasError ? 'error' : color ,
        size      : size ,
    }) ;

    // --------- Indeterminate effect

    useEffect( () =>
    {
        if ( internalRef.current )
        {
            internalRef.current.indeterminate = indeterminate ;
        }
    }
    , [ indeterminate ]) ;

    const labelText = label && (
        <span className={ cn( 'min-w-0' , disabled && 'opacity-60' ) }>
            { label }
        </span>
    ) ;

    const helperOrError = ( error || helper ) && (
        <p className={ cn( 'text-xs mt-1' , error ? 'text-error' : 'text-muted' ) } id={ helperId }>
            { error || helper }
        </p>
    ) ;

    return (
        <div className={ cn( 'flex flex-col' , inline && 'w-fit' , className ) }>
            <label
                className = { cn(
                    'label cursor-pointer gap-4' ,
                    inline ? 'justify-start' : 'justify-between' ,
                    disabled && 'cursor-not-allowed' ,
                    getChoiceLabelClasses( size ) ,
                    labelClassName
                )}
                htmlFor   = { inputId }
            >
                { labelPosition === 'left' && labelText }

                <input
                    aria-describedby = { joinIds( describedBy , ( error || helper ) && helperId ) }
                    aria-invalid     = { hasError || undefined }
                    checked          = { checked }
                    className        = { toggleClasses }
                    defaultChecked   = { defaultChecked }
                    disabled         = { disabled }
                    id               = { inputId }
                    name             = { name }
                    onChange         = { onChange }
                    ref              = { mergedRef }
                    type             = "checkbox"
                    value            = { value }
                    { ...rest }
                />

                { labelPosition === 'right' && labelText }
            </label>

            { helperOrError }
        </div>
    ) ;
} ;

Toggle.displayName = 'Toggle' ;

export default Toggle ;