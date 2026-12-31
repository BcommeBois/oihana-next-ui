import { MdFitScreen , MdFormatColorFill , MdZoomIn , MdZoomOut } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { ANNOTATION_TYPES , HIDE_LOOKS } from '../../../helpers/images/annotations/annotationShapes' ;

import cn from '../../../themes/helpers/cn' ;

import Button from '../../Button' ;

import ToolButton from './ToolButton' ;

import { SHAPE , SHAPES , STAMPS , THICKNESSES , nameFor , thicknessFor } from './tools' ;

const DOTS  = { thin : 'size-1.5' , medium : 'size-2.5' , thick : 'size-4' } ;
const NAMES = { thin : 'Thin' , medium : 'Medium' , thick : 'Thick' } ;

const LOOKS = { [ HIDE_LOOKS.TILES ] : 'Squares' , [ HIDE_LOOKS.PLAIN ] : 'Plain' } ;

const GROUP = 'flex items-center @3xl:gap-1' ;

/** Two rows of a steady height when it is narrow : the image must not move when a tool is chosen. */
const ROW = 'flex min-h-10 w-full items-center gap-x-2 @3xl:w-auto @3xl:gap-x-4' ;

/** Two thicknesses closer than this are the same. @type {number} */
const SAME = 0.01 ;

/**
 * The shape or the stamp, the colour, the thickness and the zoom. With an annotation selected, they are its own.
 *
 * @module components/media/annotator/AnnotatorOptions
 *
 * @param {Object} props
 * @param {string} props.color
 * @param {Array<{ id? : string , label? : string , value : string }>} props.colors
 * @param {boolean} props.filled
 * @param {{ height : number , width : number }} props.image
 * @param {string} props.kind - What they are for : a type of annotation, or the « select » tool.
 * @param {Object} props.labels
 * @param {string} props.look
 * @param {Function} props.onColor
 * @param {Function} props.onFill
 * @param {Function} props.onLook
 * @param {Function} props.onShape
 * @param {Function} props.onSize
 * @param {Function} props.onStamp
 * @param {string[]} props.shapes
 * @param {number} props.size
 * @param {string} props.stamp - What a stamp says.
 * @param {string[]} props.stamps
 * @param {Object} props.view - From {@link module:components/media/annotator/useBoardView}.
 */
const AnnotatorOptions = ( { color , colors , filled , image , kind , labels , look , onColor , onFill , onLook , onShape , onSize , onStamp , shapes , size , stamp , stamps , view } ) => (
    <div className="flex flex-wrap items-center border-b border-base-300 bg-base-100 px-1 py-1 @3xl:flex-nowrap @3xl:gap-x-4 @3xl:px-2">

        <div className={ ROW }>
            { kind === ANNOTATION_TYPES.HIDE
                ? (
                    <fieldset aria-label={ labels.look ?? 'How it hides' } className={ GROUP }>
                        { Object.entries( LOOKS ).map( ( [ name , english ] ) => (
                            <Button aria-pressed={ look === name } color={ look === name ? 'primary' : undefined } key={ name } onClick={ () => onLook( name ) } style={ look === name ? undefined : 'ghost' }>
                                { labels.looks?.[ name ] ?? english }
                            </Button>
                        ) ) }
                    </fieldset>
                )
                : (
                    <>
                        { SHAPES[ kind ] && shapes.length > 1 && (
                            <fieldset aria-label={ nameFor( SHAPE , labels ) } className={ GROUP }>
                                { shapes.map( name => (
                                    <ToolButton hint={ SHAPES[ name ].key.toUpperCase() } icon={ SHAPES[ name ].Icon } key={ name } label={ nameFor( name , labels ) } onClick={ () => onShape( name ) } pressed={ kind === name } />
                                ) ) }
                            </fieldset>
                        ) }

                        { kind === ANNOTATION_TYPES.STAMP && stamps.length > 1 && (
                            <fieldset aria-label={ nameFor( ANNOTATION_TYPES.STAMP , labels ) } className={ cn( GROUP , 'min-w-0 *:min-w-6 *:shrink' ) }>
                                { stamps.map( name => (
                                    <ToolButton className="max-w-full" icon={ STAMPS[ name ].Icon } key={ name } label={ nameFor( name , labels ) } onClick={ () => onStamp( name ) } pressed={ stamp === name } />
                                ) ) }
                            </fieldset>
                        ) }

                        <fieldset aria-label={ labels.color ?? 'Colour' } className={ cn( GROUP , 'min-w-0' ) }>
                            { colors.map( ( { id , label , value } ) =>
                            {
                                const name = label ?? labels.colors?.[ id ] ?? id ?? value ;

                                return (
                                    <button
                                        aria-label   = { name }
                                        aria-pressed = { color === value }
                                        className    = "grid h-8 w-8 min-w-5 cursor-pointer place-items-center rounded-full outline-hidden focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary focus-visible:outline-solid aria-pressed:ring-2 aria-pressed:ring-base-content"
                                        key          = { value }
                                        onClick      = { () => onColor( value ) }
                                        title        = { name }
                                        type         = "button"
                                    >
                                        <span className="size-5 rounded-full border border-base-content/40" style={ { backgroundColor : value } } />
                                    </button>
                                ) ;
                            } ) }
                        </fieldset>
                    </>
                ) }
        </div>

        <div className={ cn( ROW , '@3xl:flex-1' ) }>
            { kind !== ANNOTATION_TYPES.HIDE && (
                <div className={ GROUP }>
                    <fieldset aria-label={ labels.size ?? 'Thickness' } className={ GROUP }>
                        { Object.keys( THICKNESSES ).map( name => (
                            <ToolButton
                                key     = { name }
                                label   = { labels.sizes?.[ name ] ?? NAMES[ name ] }
                                onClick = { () => onSize( thicknessFor( name , image ) ) }
                                pressed = { Math.abs( size - thicknessFor( name , image ) ) < SAME }
                            >
                                <span className={ cn( 'rounded-full bg-current' , DOTS[ name ] ) } />
                            </ToolButton>
                        ) ) }
                    </fieldset>

                    { SHAPES[ kind ] && kind !== ANNOTATION_TYPES.LINE && (
                        <ToolButton icon={ MdFormatColorFill } label={ labels.filled ?? 'Filled' } onClick={ () => onFill( !filled ) } pressed={ filled } />
                    ) }
                </div>
            ) }

            <fieldset aria-label={ labels.zoom ?? 'Zoom' } className={ cn( GROUP , 'ms-auto' ) }>
                <ToolButton hint="−" icon={ MdZoomOut } label={ labels.zoomOut ?? 'Zoom out' } off={ view.whole } onClick={ view.zoomOut } />
                <Button
                    className       = "min-w-16 px-1 tabular-nums"
                    onClick         = { view.real }
                    style           = "ghost"
                    title           = { `${ format( labels.percent ?? '{0} %' , view.percent ) }. ${ labels.realSize ?? 'Real size' }` }
                    tooltip         = { `${ labels.realSize ?? 'Real size' } (1)` }
                    tooltipFloat
                    tooltipPosition = "bottom"
                >
                    { format( labels.percent ?? '{0} %' , view.percent ) }
                </Button>
                <ToolButton hint="+" icon={ MdZoomIn } label={ labels.zoomIn ?? 'Zoom in' } off={ view.scale >= view.most * 0.999 } onClick={ view.zoomIn } />
                <ToolButton hint="0" icon={ MdFitScreen } label={ labels.fit ?? 'See the whole image' } off={ view.whole } onClick={ view.fit } />
            </fieldset>
        </div>

    </div>
) ;

AnnotatorOptions.displayName = 'AnnotatorOptions' ;

export default AnnotatorOptions ;
