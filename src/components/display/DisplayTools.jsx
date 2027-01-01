'use client' ;

/**
 * DisplayTools — smaller, the size, larger, and the contrast of one block of the page. A press on
 * the size goes back to 100 %.
 *
 * {@link module:components/display/DisplayScope} draws it above its content. With `tools={ false }`,
 * put it where you want inside the scope. Out of one, it draws nothing.
 *
 * The contrast is not there when the page is already in more contrast.
 *
 * @module components/display/DisplayTools
 *
 * @param {Object} props
 * @param {string} [props.className]
 * @param {import('./useBlockDisplay').BlockDisplay} [props.display] - What it changes, in place of the scope around.
 * @param {string} [props.path='components.displayTools'] - i18n path of the texts : `contrast`, `enlarge`, `reduce`, `reset`, `title`.
 * @param {boolean} [props.showContrast=true]
 * @param {boolean} [props.showTextSize=true]
 * @param {import('../../themes/components/tooltip').TooltipPosition} [props.tooltipPosition='bottom']
 *
 * @returns {?React.ReactElement}
 */

import { use } from 'react' ;

import { MdAdd , MdContrast , MdRemove } from 'react-icons/md' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import useNumberFormat from '../../hooks/useNumberFormat' ;

import cn from '../../themes/helpers/cn' ;

import Button from '../Button' ;

import DisplayScopeContext from './context' ;

const DisplayTools = ( { className , display : given , path = 'components.displayTools' , showContrast = true , showTextSize = true , tooltipPosition = 'bottom' } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatNumber } = useNumberFormat() ;

    const scope   = use( DisplayScopeContext ) ;
    const display = given ?? scope ;

    const hasContrast = showContrast && !display?.isPageContrasted ;

    if ( !display || ( !hasContrast && !showTextSize ) )
    {
        return null ;
    }

    const { canEnlarge , canReduce , enlarge , isContrasted , reduce , reset , text , toggleContrast } = display ;

    const size = formatNumber( text / 100 , { style : 'percent' } ) ;

    const shared = { size : 'sm' , style : 'ghost' , tooltipPosition } ;

    const contrast = labels.contrast ?? 'More contrast' ;
    const larger   = labels.enlarge ?? 'Enlarge the text' ;
    const normal   = labels.reset ?? 'Normal size' ;
    const smaller  = labels.reduce ?? 'Reduce the text' ;

    return (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset is for the fields of a form.
        <div aria-label={ labels.title ?? 'Display' } className={ cn( 'flex items-center gap-1' , className ) } role="group">
            { showTextSize && (
                <>
                    <Button { ...shared } disabled={ !canReduce } icon={ MdRemove } onClick={ reduce } shape="square" title={ smaller } tooltip={ smaller } />
                    <Button { ...shared } aria-label={ `${ size }, ${ normal }` } className="w-14 px-0 font-normal tabular-nums" onClick={ reset } tooltip={ normal }>{ size }</Button>
                    <Button { ...shared } disabled={ !canEnlarge } icon={ MdAdd } onClick={ enlarge } shape="square" title={ larger } tooltip={ larger } />
                    <span aria-live="polite" className="sr-only">{ size }</span>
                </>
            ) }
            { hasContrast && (
                <Button
                    { ...shared }
                    aria-pressed = { isContrasted }
                    className    = { isContrasted ? 'btn-active' : undefined }
                    icon         = { MdContrast }
                    onClick      = { toggleContrast }
                    shape        = "square"
                    title        = { contrast }
                    tooltip      = { contrast }
                />
            ) }
        </div>
    ) ;
} ;

DisplayTools.displayName = 'DisplayTools' ;

export default DisplayTools ;
