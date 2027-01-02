import {
    MdFlip ,
    MdRestartAlt ,
    MdRotateLeft ,
    MdRotateRight ,
    MdStraighten ,
} from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { TOOLBAR_SELECT } from '../../../themes/components/select' ;

import cn from '../../../themes/helpers/cn' ;

import Button from '../../Button' ;

/**
 * One button of the bar : an icon, its name, and the name again as a tooltip.
 */
const ToolButton = ( { label , ...rest } ) => (
    <Button shape="square" size="sm" style="ghost" title={ label } tooltip={ label } tooltipPosition="bottom" { ...rest } />
) ;

const FREE = 'free' ;

const keyOf = value => value ? String( value ) : FREE ;

/**
 * The bar of the cropper : the turns, the mirror, the proportions, the numbers.
 *
 * @module components/media/cropper/CropToolbar
 *
 * @param {Object} props
 * @param {Array<{ label? : string , value? : ?number }>} [props.aspects]
 * @param {string} props.fieldsId
 * @param {boolean} props.fieldsShown
 * @param {Object} props.labels
 * @param {Function} props.onFields
 * @param {Object} [props.show] - `showAspects`, `showFields`, `showMirror`, `showReset`, `showSize`, `showTurn`.
 * @param {Object} props.state - From {@link module:components/media/cropper/useCropState}.
 */
const CropToolbar =
({
    aspects ,
    fieldsId ,
    fieldsShown ,
    labels ,
    onFields ,
    show : { showAspects = true , showFields = true , showMirror = true , showReset = true , showSize = true , showTurn = true } = {} ,
    state : { aspect , choose , mirror , reset , rounded , turn } ,
}) => (
    <div
        aria-label = { labels.toolbar ?? 'Crop tools' }
        className  = "flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-base-300 bg-base-100 px-2 py-1"
        role       = "toolbar"
    >
        { showTurn && (
            <div className="flex items-center gap-1">
                <ToolButton icon={ MdRotateLeft } label={ labels.turnLeft ?? 'Turn left' } onClick={ () => turn( false ) } tooltipAlign="start" />
                <ToolButton icon={ MdRotateRight } label={ labels.turnRight ?? 'Turn right' } onClick={ () => turn( true ) } tooltipAlign="start" />
            </div>
        ) }

        { showMirror && <ToolButton icon={ MdFlip } label={ labels.mirror ?? 'Mirror' } onClick={ mirror } /> }

        { showAspects && aspects?.length > 1 && (
            <select
                aria-label = { labels.aspect ?? 'Proportions' }
                className  = { cn( TOOLBAR_SELECT , 'w-32' ) }
                onChange   = { event => choose( aspects.find( ( { value } ) => keyOf( value ) === event.target.value )?.value ) }
                value      = { keyOf( aspect ) }
            >
                { aspects.map( ( { label , value } ) => (
                    <option key={ keyOf( value ) } value={ keyOf( value ) }>{ label ?? ( value ? String( value ) : labels.free ?? 'Free' ) }</option>
                ) ) }
            </select>
        ) }

        <div className="ms-auto flex items-center gap-1">
            { showSize && <span className="px-1 text-sm tabular-nums text-muted">{ format( labels.size ?? '{0} × {1} px' , rounded.width , rounded.height ) }</span> }
            { showFields && <ToolButton aria-controls={ fieldsShown ? fieldsId : undefined } aria-expanded={ fieldsShown } icon={ MdStraighten } label={ labels.exact ?? 'Exact place and size' } onClick={ onFields } tooltipAlign="end" /> }
            { showReset && <ToolButton icon={ MdRestartAlt } label={ labels.reset ?? 'Back to the whole image' } onClick={ reset } tooltipAlign="end" /> }
        </div>
    </div>
) ;

CropToolbar.displayName = 'CropToolbar' ;

export default CropToolbar ;
