import { useState } from 'react' ;

import formatTrimTime from '../../../helpers/audio/trim/formatTrimTime' ;
import parseTrimTime  from '../../../helpers/audio/trim/parseTrimTime' ;

/**
 * One edge of the extract, typed. It is applied as it is typed, and what is typed stays
 * until the field is left, even when the edge could not follow it.
 *
 * @module components/media/trimmer/TrimField
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - A button, stuck to the field.
 * @param {string} props.label
 * @param {Function} props.onChange - `( seconds ) => void`.
 * @param {string} props.separator - Before the tenths.
 * @param {number} props.value - In seconds.
 */
const TrimField = ( { children , label , onChange , separator , value } ) =>
{
    const [ draft , setDraft ] = useState( null ) ;

    return (
        <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-sm">
                <span className="min-w-10 text-base-content/70">{ label }</span>
                <input
                    autoComplete = "off"
                    className    = "input input-sm w-24 tabular-nums"
                    onBlur       = { () => setDraft( null ) }
                    onChange     = { ( { target } ) =>
                    {
                        setDraft( target.value ) ;

                        const seconds = parseTrimTime( target.value ) ;

                        if ( seconds !== null )
                        {
                            onChange( seconds ) ;
                        }
                    } }
                    onKeyDown    = { event =>
                    {
                        // The form the sound is in would leave.
                        if ( event.key === 'Enter' )
                        {
                            event.preventDefault() ;
                            setDraft( null ) ;
                        }
                    } }
                    type         = "text"
                    value        = { draft ?? formatTrimTime( value , separator ) }
                />
            </label>
            { children }
        </div>
    ) ;
} ;

TrimField.displayName = 'TrimField' ;

export default TrimField ;
