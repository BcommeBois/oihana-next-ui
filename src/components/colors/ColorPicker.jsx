'use client' ;

import { useCallback , useEffect , useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import useValue from '../../hooks/useValue' ;

import hexToHsva from '../../helpers/colors/hexToHsva' ;
import hsvaToHex from '../../helpers/colors/hsvaToHex' ;

import getColorPickerClasses , { CONTAINER , DEFAULT_PRESETS , NEVER , STACKED , VIEWPORT , getColorPickerSurfaceClasses } from '../../themes/components/colorPicker' ;

import { HORIZONTAL , VERTICAL } from '../../themes/enums/orientations' ;

import { fitsRoom } from '../../themes/helpers/atRoom' ;
import useRoom      from '../../themes/hooks/useRoom' ;

import InputHexColor from '../inputs/InputHexColor' ;

import ColorIndicator from './ColorIndicator' ;
import Saturation     from './picker/Saturation' ;
import Hue            from './picker/Hue' ;
import Alpha          from './picker/Alpha' ;

import { MdColorize as EyeDropperIcon } from 'react-icons/md' ;

const FALLBACK = '#000000' ;

// A fully-typed hex value (#rrggbb / #rrggbbaa) — partial / shorthand typing does
// not move the square, so the field never fights what the user is typing.
const HEX_RE = /^#?([0-9a-f]{6}|[0-9a-f]{8})$/i ;

/**
 * ColorPicker — a self-contained, hand-rolled color picker panel.
 *
 * Saturation/brightness square + hue (+ optional alpha) tracks, an editable hex
 * field ({@link InputHexColor}), an optional eyedropper
 * (native EyeDropper API, progressive) and an optional preset palette. Controlled
 * or uncontrolled via {@link useValue} ; emits a hex string
 * ('#RRGGBB', or '#RRGGBBAA' when `alpha`).
 *
 * The picker keeps its own HSVA state as the source of truth and only re-seeds it
 * from the hex value when that value changes from the *outside* (typed, preset,
 * eyedropper, prop) — so dragging into black or grey never loses the hue.
 *
 * @module components/colors/ColorPicker
 *
 * Two layouts are available via `orientation` : the default `vertical` stacks the
 * square over the tracks / input / presets ; `horizontal` puts the square on the
 * left and everything else in a right-hand column. The horizontal layout collapses
 * back to a stacked, full-width vertical layout on small screens — controlled by
 * `collapse` (`viewport` = the `sm` breakpoint, `container` = the picker's own width,
 * `never` = stay horizontal).
 *
 * @param {Object} props
 * @param {boolean} [props.alpha=false] - Enable the alpha track and emit '#RRGGBBAA'.
 * @param {string} [props.className] - Extra classes for the panel.
 * @param {import('../../themes/components/colorPicker').ColorPickerCollapse} [props.collapse='viewport'] - When/how the horizontal layout collapses to vertical.
 * @param {string} [props.defaultValue] - Initial value (uncontrolled).
 * @param {string} [props.eyeDropperLabel] - Eyedropper button aria-label. Defaults to the i18n `eyeDropper` key read at `path`, then `'Pick a color from the screen'`.
 * @param {(value: string) => void} [props.onChange] - Change handler.
 * @param {import('../../themes/enums/orientations').Orientation} [props.orientation='vertical'] - Panel layout.
 * @param {string[]} [props.presets] - Preset swatches (defaults to a built-in palette).
 * @param {string} [props.presetsLabel] - Heading above the preset palette. Defaults to the i18n `presets` key read at `path`, then `'Presets'`.
 * @param {string} [props.path='components.picker.color'] - i18n path the labels are read from.
 * @param {boolean} [props.showEyeDropper=true] - Show the screen eyedropper (when supported).
 * @param {boolean} [props.showInput=true] - Show the editable hex field.
 * @param {boolean} [props.showPresets=true] - Show the preset palette.
 * @param {import('../../themes/components/colorPicker').ColorPickerSize} [props.size='md'] - Panel size.
 * @param {string} [props.value] - Controlled value.
 *
 * @example
 * ```jsx
 * const [ color , setColor ] = useState( '#FF5733' ) ;
 * <ColorPicker value={ color } onChange={ setColor } />
 * ```
 *
 * @example
 * ```jsx
 * // Horizontal, collapses to vertical under the sm breakpoint
 * <ColorPicker orientation="horizontal" value={ color } onChange={ setColor } />
 * ```
 */
const ColorPicker =
({
    alpha = false ,
    className ,
    collapse : collapseFromProps = VIEWPORT ,
    defaultValue ,
    eyeDropperLabel ,
    onChange : onChangeFromProps ,
    orientation = VERTICAL ,
    presets = DEFAULT_PRESETS ,
    presetsLabel ,
    path = 'components.picker.color' ,
    showEyeDropper = true ,
    showInput = true ,
    showPresets = true ,
    size ,
    value : valueFromProps ,
    ...rest
}) =>
{
    // `InputColor` exposes neither of these as a prop (only through `pickerProps`),
    // so reading them here is what makes them localizable from a host at all.
    const {
        alpha      : alphaLabel ,
        eyeDropper : eyeDropperFromI18n = 'Pick a color from the screen' ,
        hue        : hueLabel ,
        preset     : presetLabel        = 'Use {0}' ,
        presets    : presetsFromI18n    = 'Presets' ,
        saturation : saturationLabel ,
        saturationValue ,
    }
    = useI18n( path , NO_LOCALE , false ) ;

    const eyeDropperText = eyeDropperLabel ?? eyeDropperFromI18n ;
    const presetsText    = presetsLabel    ?? presetsFromI18n ;

    const [ hex , setHex ] = useValue( defaultValue , valueFromProps , onChangeFromProps ) ;

    const [ hsva , setHsva ] = useState( () => hexToHsva( hex || FALLBACK ) ) ;

    // Tracks our own last emit so external changes (and only those) re-seed the HSVA.
    const lastEmitted = useRef( hex || FALLBACK ) ;

    useEffect( () =>
    {
        const next = hex || FALLBACK ;
        if ( next !== lastEmitted.current )
        {
            lastEmitted.current = next ;
            if ( HEX_RE.test( next ) )
            {
                setHsva( hexToHsva( next ) ) ;
            }
        }
    }
    , [ hex ] ) ;

    // Latest values mirrored into refs so `update` stays referentially STABLE.
    // Interactive registers its drag listeners on mousedown ; if `update` changed
    // every render (it reads hsva / alpha / setHex), Interactive's cleanup effect
    // would tear those listeners down mid-drag — breaking drag-to-pick. Refs avoid that.
    const hsvaRef   = useRef( hsva ) ;   hsvaRef.current   = hsva ;
    const alphaRef  = useRef( alpha ) ;  alphaRef.current  = alpha ;
    const setHexRef = useRef( setHex ) ; setHexRef.current = setHex ;

    // Drag updates : mutate HSVA directly (absolute values) and emit the hex.
    const update = useCallback( partial =>
    {
        const nextHsva = { ...hsvaRef.current , ...partial } ;
        hsvaRef.current = nextHsva ;
        setHsva( nextHsva ) ;
        const out = hsvaToHex( nextHsva , alphaRef.current ) ;
        lastEmitted.current = out ;
        setHexRef.current( out ) ;
    }
    , [] ) ;

    // EyeDropper API support (client only).
    const [ eyeDropperSupported , setEyeDropperSupported ] = useState( false ) ;

    useEffect( () =>
    {
        if ( typeof window !== 'undefined' && 'EyeDropper' in window )
        {
            setEyeDropperSupported( true ) ;
        }
    }
    , [] ) ;

    const handleEyeDropper = async () =>
    {
        if ( typeof window === 'undefined' || !( 'EyeDropper' in window ) )
        {
            return ;
        }
        try
        {
            const eyeDropper = new window.EyeDropper() ;
            const result = await eyeDropper.open() ;
            if ( result?.sRGBHex )
            {
                setHex( result.sRGBHex.toUpperCase() ) ;
            }
        }
        catch
        {
            // user cancelled — ignore
        }
    } ;

    const isHorizontal = orientation === HORIZONTAL ;

    // `viewport` looks at the screen alone : with larger texts, the room says which it is.
    const fits     = fitsRoom( useRoom() , 'sm' ) ;
    const collapse = collapseFromProps === VIEWPORT && fits !== undefined ? ( fits ? NEVER : STACKED ) : collapseFromProps ;

    const { square , column } = getColorPickerSurfaceClasses({ orientation , collapse , size }) ;

    // Everything that sits below (vertical) / beside (horizontal) the square.
    const controls = (
        <>
            {/* Hue (+ alpha) tracks, with optional eyedropper */}
            <div className="flex items-center gap-3">
                { showEyeDropper && eyeDropperSupported && (
                    <button
                        type       = "button"
                        className  = "btn btn-ghost btn-square btn-sm shrink-0"
                        onClick    = { handleEyeDropper }
                        aria-label = { eyeDropperText }
                    >
                        <EyeDropperIcon className="size-5" />
                    </button>
                )}

                <div className="flex flex-1 flex-col gap-3">
                    <div className="relative h-3 w-full">
                        <Hue hue={ hsva.h } label={ hueLabel } onChange={ update } />
                    </div>
                    { alpha && (
                        <div className="relative h-3 w-full">
                            <Alpha hsva={ hsva } label={ alphaLabel } onChange={ update } />
                        </div>
                    )}
                </div>
            </div>

            {/* Editable hex field */}
            { showInput && (
                <InputHexColor
                    alpha       = { alpha }
                    value       = { hex ?? '' }
                    onChange    = { setHex }
                    placeholder = { alpha ? 'RRGGBBAA' : 'RRGGBB' }
                />
            )}

            {/* Presets */}
            { showPresets && presets?.length > 0 && (
                <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-muted">{ presetsText }</span>
                    <div className="flex flex-wrap gap-1.5">
                        { presets.map( ( color ) => (
                            <button
                                key        = { color }
                                type       = "button"
                                onClick    = { () => setHex( color ) }
                                aria-label = { format( presetLabel , color ) }
                                className  = "rounded outline-offset-2 transition-transform hover:scale-110 motion-reduce:transition-none focus-visible:outline"
                            >
                                <ColorIndicator color={ color } size="md" />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    ) ;

    const panel = (
        <div className={ getColorPickerClasses({ className , size , orientation , collapse }) } { ...rest }>

            {/* Saturation / brightness square */}
            <div className={ square }>
                <Saturation hsva={ hsva } label={ saturationLabel } onChange={ update } valueLabel={ saturationValue } />
            </div>

            { isHorizontal
                ? <div className={ column }>{ controls }</div>
                : controls }

        </div>
    ) ;

    // A container query needs an ancestor query-container : the panel can't query itself.
    return isHorizontal && collapse === CONTAINER
        ? <div className="@container">{ panel }</div>
        : panel ;
} ;

ColorPicker.displayName = 'ColorPicker' ;

export default ColorPicker ;
