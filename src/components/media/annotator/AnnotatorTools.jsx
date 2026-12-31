import { MdDeleteOutline , MdLayersClear , MdRedo , MdUndo } from 'react-icons/md' ;

import useApplePlatform from '../../../hooks/useApplePlatform' ;

import ToolButton from './ToolButton' ;

import { SHAPE , SHAPES , TOOLS , nameFor } from './tools' ;

/**
 * The tools, and the way back : on the side of the image, or under it when the annotator
 * is narrow.
 *
 * @module components/media/annotator/AnnotatorTools
 *
 * @param {Object} props
 * @param {boolean} props.canClear
 * @param {boolean} props.canRedo
 * @param {boolean} props.canRemove
 * @param {boolean} props.canUndo
 * @param {Object} props.labels
 * @param {Function} props.onClear
 * @param {Function} props.onRedo
 * @param {Function} props.onRemove
 * @param {Function} props.onTool
 * @param {Function} props.onUndo
 * @param {string} props.shape - The one the tool of the shapes draws.
 * @param {string[]} props.shapes
 * @param {string} props.tool
 * @param {string[]} props.tools
 */
const AnnotatorTools = ( { canClear , canRedo , canRemove , canUndo , labels , onClear , onRedo , onRemove , onTool , onUndo , shape , shapes , tool , tools } ) =>
{
    const apple = useApplePlatform() ;

    return (
        <div
            aria-label = { labels.toolbar ?? 'Tools' }
            className  = "flex flex-wrap items-center justify-center border-t border-base-300 bg-base-100 py-1 @xl:flex-col @xl:gap-1 @xl:flex-nowrap @xl:justify-start @xl:border-t-0 @xl:border-e @xl:p-2"
            role       = "toolbar"
        >
            { tools.map( name =>
            {
                const { Icon , key } = name === SHAPE ? SHAPES[ shape ] : TOOLS[ name ] ;

                return (
                    <ToolButton
                        hint    = { key.toUpperCase() }
                        icon    = { Icon }
                        key     = { name }
                        label   = { nameFor( name === SHAPE && shapes.length === 1 ? shape : name , labels ) }
                        onClick = { () => onTool( name ) }
                        pressed = { tool === name }
                    />
                ) ;
            } ) }

            <span aria-hidden="true" className="mx-0.5 h-6 border-s border-base-300 @xl:mx-0 @xl:my-1 @xl:h-0 @xl:w-6 @xl:border-s-0 @xl:border-t" />

            <ToolButton hint={ apple ? '⌘Z' : 'Ctrl+Z' } icon={ MdUndo } label={ labels.undo ?? 'Undo' } off={ !canUndo } onClick={ onUndo } />
            <ToolButton hint={ apple ? '⇧⌘Z' : 'Ctrl+Y' } icon={ MdRedo } label={ labels.redo ?? 'Redo' } off={ !canRedo } onClick={ onRedo } />
            <ToolButton icon={ MdDeleteOutline } label={ labels.remove ?? 'Remove' } off={ !canRemove } onClick={ onRemove } />
            <ToolButton icon={ MdLayersClear } label={ labels.clear ?? 'Remove everything' } off={ !canClear } onClick={ onClear } />
        </div>
    ) ;
} ;

AnnotatorTools.displayName = 'AnnotatorTools' ;

export default AnnotatorTools ;
