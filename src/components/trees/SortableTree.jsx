'use client' ;

import { cloneElement , useCallback , useEffect , useMemo , useRef , useState } from 'react' ;

import { DragDropProvider , KeyboardSensor } from '@dnd-kit/react' ;

import useSortableTree  from '../../hooks/useSortableTree' ;
import useSortableVoice from '../../hooks/useSortableVoice' ;

import useValue from '../../hooks/useValue' ;

import { arrayMove } from '../../hooks/useSortableList' ;

import {
    buildTree ,
    flattenTree ,
    getProjection ,
    removeChildrenOf ,
} from '../../helpers/treeUtils' ;

import itemLabel  from '../../helpers/drag/itemLabel' ;
import moveInTree from '../../helpers/trees/moveInTree' ;
import treePlace  from '../../helpers/trees/treePlace' ;

import { sortableSentence , treePlaceText } from '../../helpers/drag/sortableVoice' ;

import { getTreeClasses , getTreeDropIndicatorClasses } from '../../themes/components/tree' ;

const DEFAULT_INDENT = 24 ;

const LIFT_KEYS = [ ' ' , 'Enter' ] ;
const MOVE_KEYS = [ 'ArrowDown' , 'ArrowLeft' , 'ArrowRight' , 'ArrowUp' ] ;

// The keyboard of the engine moves a row by pixels, towards the nearest row that way :
// a tree has rows and levels, so it handles its own keys.
const withoutKeyboard = ( defaults ) => defaults.filter( sensor => sensor !== KeyboardSensor ) ;

// What takes the focus and the keys of a row : its handle, or the row itself.
const gripOf = ( element ) => element?.closest?.( '[data-tree-grip]' ) ?? null ;
const rowIn  = ( tree , id ) => [ ...( tree?.querySelectorAll( '[data-tree-row]' ) ?? [] ) ].find( row => row.dataset.treeRow === String( id ) ) ;
const gripIn = ( row )     => ( row?.matches( '[data-tree-grip]' ) ? row : row?.querySelector( '[data-tree-grip]' ) ) ;

// What a click may focus by itself, inside a row that is its own grip.
const CONTROLS = 'a[href],button,input,select,textarea,[contenteditable],[tabindex]' ;

/**
 * SortableTree component.
 * A multi-level list whose nodes can be **reordered among siblings** and
 * **reparented** (indent / outdent) by drag and drop. The horizontal position
 * of the pointer during the drag determines the target depth ; the dragged
 * subtree collapses and follows its parent (which also prevents dropping a
 * node into its own descendants).
 *
 * With the keyboard, Space or Enter on a handle lifts the row, Up and Down move it
 * by one row, Left and Right by one level, Space, Enter or Tab drops it and Escape
 * cancels. Screen readers hear each place in the language of the page. A row of your
 * own, without `SortableTreeItem`, takes `data-tree-row={ id }`, and `data-tree-grip={ id }`
 * on what has the focus.
 *
 * The whole tree is **one value** : a nested array `[ { id , children : [...] } ]`.
 * Works controlled (`items` + `onChange`) or uncontrolled (`defaultItems`) ; a
 * move produces a single `onChange( nextTree , change )` with
 * `change = { item , fromParent , toParent , fromIndex , toIndex }`, and in
 * uncontrolled mode a rejected promise restores the previous tree (optimistic).
 *
 * Nodes are declared through `renderNode( item , { depth , collapsed , childCount } )`
 * returning a `SortableTreeItem` (`id` / `index` / `depth` / `indent` /
 * `collapsed` / `childCount` / `onToggle` / `handle` / `disabled` injected).
 * Nodes need a **stable unique id** (`item.id` by default, customizable via
 * `getItemId`).
 *
 * @module components/trees/SortableTree
 *
 * @example
 * ```jsx
 * <SortableTree
 *     defaultItems={ [ { id : 'a' , label : 'A' , children : [ { id : 'a1' , label : 'A1' } ] } ] }
 *     onChange={ ( next , change ) => api.save( next ) }
 *     renderNode={ ( node ) => <SortableTreeItem>{ node.label }</SortableTreeItem> }
 * />
 * ```
 */

/**
 * @param {Object} props
 * @param {(draggedItem: *, parentItem: *|null) => boolean} [props.canNest] - Whether a node may become a child of a given parent (null = top level) ; when it rejects the projected parent, the drop walks up to the nearest valid ancestor
 * @param {string} [props.className] - Additional classes for the container
 * @param {Array<string|number>} [props.collapsed] - Controlled set of collapsed node ids
 * @param {boolean} [props.collapsible=true] - Allow expanding/collapsing nodes (when false, no chevrons, all nodes stay expanded)
 * @param {Array<string|number>} [props.defaultCollapsed] - Ids of nodes collapsed initially (uncontrolled)
 * @param {Array} [props.defaultItems] - The initial tree for uncontrolled mode
 * @param {boolean} [props.disabled=false] - Disable dragging for all nodes
 * @param {(item: *) => (string|number)} [props.getItemId] - Accessor for the unique identifier of a node (defaults to `item.id`)
 * @param {(item: *) => string} [props.getItemLabel] - The name of a node for screen readers (defaults to its `label`, `name` or `title`, else the text of its row)
 * @param {boolean} [props.handle=true] - Show a drag handle on each row (when false, whole rows are draggable)
 * @param {number} [props.indent=24] - Indentation width per depth level, in pixels
 * @param {Array} [props.items] - The controlled tree from props
 * @param {number} [props.maxDepth] - Maximum nesting depth (accounts for the dragged subtree height)
 * @param {(tree: Array, change: Object) => (void|Promise)} [props.onChange] - Callback invoked with the updated tree
 * @param {(collapsed: Array<string|number>) => void} [props.onCollapsedChange] - Callback invoked with the new collapsed ids
 * @param {string} [props.path='components.sortable'] - i18n path of the texts for screen readers
 * @param {(item: *, meta: { depth: number, collapsed: boolean, childCount: number }) => React.ReactElement} props.renderNode - Renders a SortableTreeItem for a node
 */
const SortableTree =
({
    canNest ,
    className ,
    collapsed ,
    collapsible = true ,
    defaultCollapsed ,
    defaultItems ,
    disabled = false ,
    getItemId ,
    getItemLabel ,
    handle = true ,
    indent = DEFAULT_INDENT ,
    items ,
    maxDepth ,
    onBlur ,
    onChange ,
    onClick ,
    onCollapsedChange ,
    onKeyDown ,
    path ,
    renderNode ,
    ...rest
}) =>
{
    const { tree , moveNode } = useSortableTree({ defaultItems , items , onChange }) ;

    const getIdRef = useCallback( item => ( getItemId ? getItemId( item ) : ( item?.id ?? item ) ) , [ getItemId ] ) ;

    const accessors = useMemo( () => ( {
        getId       : getIdRef ,
        getChildren : item => item?.children ?? [] ,
    } ) , [ getIdRef ] ) ;

    const [ collapsedList , setCollapsedList ] = useValue( defaultCollapsed ?? [] , collapsed , onCollapsedChange ) ;
    const collapsedIds = useMemo( () => ( collapsible ? new Set( collapsedList ) : new Set() ) , [ collapsedList , collapsible ] ) ;

    const [ activeId   , setActiveId ]   = useState( null ) ;
    const [ overId     , setOverId ]     = useState( null ) ;
    const [ offsetLeft , setOffsetLeft ] = useState( 0 ) ;
    const offsetLeftRef = useRef( 0 ) ;

    // The level wanted while a row is moved with the keyboard, `null` otherwise.
    const [ keyDepth , setKeyDepth ] = useState( null ) ;
    const [ message  , setMessage ]  = useState( '' ) ;

    const focusedRef   = useRef( null ) ;
    const liveRef      = useRef( null ) ;
    const landedRef    = useRef( null ) ;
    const indicatorRef = useRef( null ) ;

    const { plugins , texts } = useSortableVoice({ instructions : 'treeInstructions' , path }) ;

    const flattened = useMemo( () => flattenTree( tree , accessors ) , [ tree , accessors ] ) ;

    const visible = useMemo( () =>
    {
        const hiddenParents = [ ...collapsedIds , ...( activeId != null ? [ activeId ] : [] ) ] ;
        return removeChildrenOf( flattened , hiddenParents ) ;
    } , [ flattened , collapsedIds , activeId ] ) ;

    // Height of the dragged subtree, so a folder dropped near the limit doesn't push its children past maxDepth.
    const activeSubtreeHeight = useMemo( () =>
    {
        if ( activeId == null )
        {
            return 0 ;
        }
        const startIndex = flattened.findIndex( entry => entry.id === activeId ) ;
        if ( startIndex === -1 )
        {
            return 0 ;
        }
        const baseDepth = flattened[ startIndex ].depth ;
        let deepest = baseDepth ;
        for ( let i = startIndex + 1 ; i < flattened.length && flattened[ i ].depth > baseDepth ; i++ )
        {
            deepest = Math.max( deepest , flattened[ i ].depth ) ;
        }
        return deepest - baseDepth ;
    } , [ flattened , activeId ] ) ;

    const rowOf = ( id ) => rowIn( liveRef.current?.parentElement , id ) ;

    const projectionOptions = {
        canNest ,
        maxDepth : typeof maxDepth === 'number' ? Math.max( 0 , maxDepth - activeSubtreeHeight ) : undefined ,
    } ;

    const lifted      = keyDepth !== null ;
    const activeEntry = visible.find( entry => entry.id === activeId ) ;
    const activeDepth = activeEntry?.depth ?? 0 ;

    // The row under the lifted one may leave the tree.
    const overNodeId = lifted && !visible.some( entry => entry.id === overId ) ? activeId : overId ?? activeId ;

    // The pointer gives pixels, the keyboard levels.
    const projected = activeId == null ? null
        : lifted ? getProjection( visible , activeId , overNodeId , keyDepth - activeDepth , 1 , projectionOptions )
        : getProjection( visible , activeId , overNodeId , offsetLeft , indent , projectionOptions ) ;

    // biome-ignore lint/correctness/useExhaustiveDependencies: the line follows each move
    useEffect( () =>
    {
        if ( lifted )
        {
            indicatorRef.current?.scrollIntoView( { block : 'nearest' } ) ;
        }
    } , [ keyDepth , lifted , overId ] ) ;

    // The engine knows nothing of this lift : it leaves the handle « not pressed ».
    useEffect( () =>
    {
        const grip = lifted ? gripIn( rowIn( liveRef.current?.parentElement , activeId ) ) : null ;

        if ( !grip )
        {
            return undefined ;
        }

        const press = pressed => { grip.setAttribute( 'aria-pressed' , String( pressed ) ) ; } ;
        const frame = requestAnimationFrame( () => press( true ) ) ;

        return () =>
        {
            cancelAnimationFrame( frame ) ;
            press( false ) ;
        } ;
    } , [ activeId , lifted ] ) ;

    const toggle = ( id ) =>
    {
        if ( !collapsible )
        {
            return ;
        }
        const next = new Set( collapsedIds ) ;
        next.has( id ) ? next.delete( id ) : next.add( id ) ;
        setCollapsedList( [ ...next ] ) ;
    } ;

    const resetDragState = () =>
    {
        setActiveId( null ) ;
        setOverId( null ) ;
        setOffsetLeft( 0 ) ;
        setKeyDepth( null ) ;
        landedRef.current     = null ;
        offsetLeftRef.current = 0 ;
    } ;

    // The lifted row has left the tree, or a folder folded over it.
    useEffect( () =>
    {
        if ( lifted && !activeEntry )
        {
            resetDragState() ;
        }
    }) ;

    // Dropped in a folded folder, the row would go out of sight with the focus. The folder waits
    // for the row to be there, as the page may refuse the move, and the focus for the folder.
    useEffect( () =>
    {
        const landed = landedRef.current ;

        if ( !landed || flattened.find( entry => entry.id === landed.id )?.parentId !== landed.parentId )
        {
            return ;
        }

        if ( collapsedIds.has( landed.parentId ) )
        {
            if ( !landed.opened )
            {
                landed.opened = true ;
                toggle( landed.parentId ) ;
            }
            return ;
        }

        landedRef.current = null ;

        if ( !landed.leaving )
        {
            const row = rowOf( landed.id ) ;

            if ( document.activeElement === document.body )
            {
                gripIn( row )?.focus( { preventScroll : true } ) ;
            }

            row?.scrollIntoView( { block : 'nearest' } ) ;
        }
    }) ;

    const nameOf = ( item ) => itemLabel( item , { getItemLabel , getElement : () => rowOf( getIdRef( item ) ) } ) ;

    // The same sentence twice in a row is not read again, unless it changes.
    const speak = ( text ) => setMessage( before => ( before === text ? `${ text }\u00a0` : text ) ) ;

    const say = ( kind , id , target , overNodeId = id ) =>
    {
        const entry = visible.find( row => row.id === id ) ;
        // Among all the rows : a folded folder has some too.
        const place = entry && target ? treePlace( flattened , id , overNodeId , target ) : null ;

        if ( place )
        {
            speak( sortableSentence( texts , target.allowed === false ? 'refused' : kind , nameOf( entry.item ) , treePlaceText( texts , place , nameOf ) ) ) ;
        }
    } ;

    const sayCancelled = ( id ) => say( 'cancelled' , id , visible.find( entry => entry.id === id ) ) ;

    const onDragStart = ( event ) =>
    {
        const id = event?.operation?.source?.id ?? null ;

        focusedRef.current = document.activeElement ;

        resetDragState() ;
        setActiveId( id ) ;
        say( 'picked' , id , visible.find( entry => entry.id === id ) ) ;
    } ;

    const onDragMove = ( event ) =>
    {
        // The event's operation is a plain snapshot : Position's `.delta` getter is
        // stripped, so we read the applied `transform` (cumulative from drag start).
        const x = event?.operation?.transform?.x ?? 0 ;
        offsetLeftRef.current = x ;
        setOffsetLeft( x ) ;
    } ;

    const onDragOver = ( event ) =>
    {
        const source = event?.operation?.source ;
        const target = event?.operation?.target ;

        setOverId( target?.id ?? null ) ;

        if ( source && target )
        {
            say( 'moved' , source.id , getProjection( visible , source.id , target.id , offsetLeftRef.current , indent , projectionOptions ) , target.id ) ;
        }
    } ;

    const commitMove = ( id , overNodeId , projection ) =>
    {
        const full        = flattenTree( tree , accessors ) ;
        const overIndex   = full.findIndex( entry => entry.id === overNodeId ) ;
        const activeIndex = full.findIndex( entry => entry.id === id ) ;

        if ( overIndex === -1 || activeIndex === -1 )
        {
            return ;
        }

        const moved = full[ activeIndex ] ;

        if ( projection.parentId === moved.parentId && overIndex === activeIndex )
        {
            return ;
        }

        const updated = full.map( ( entry , i ) =>
            i === activeIndex
                ? { ...entry , depth : projection.depth , parentId : projection.parentId }
                : entry
        ) ;

        const sorted   = arrayMove( updated , activeIndex , overIndex ) ;
        const nextTree = buildTree( sorted , { setChildren : ( item , children ) => ( { ...item , children } ) } ) ;

        const toIndex = sorted
            .filter( entry => entry.parentId === projection.parentId )
            .findIndex( entry => entry.id === id ) ;

        moveNode( nextTree ,
        {
            item       : moved.item ,
            fromParent : moved.parentId ,
            toParent   : projection.parentId ,
            fromIndex  : moved.index ,
            toIndex ,
        }) ;
    } ;

    const onDragEnd = ( event ) =>
    {
        const source = event?.operation?.source ;
        const target = event?.operation?.target ;

        // A purely horizontal drag may leave `target` unset : fall back to the active node.
        const overNodeId = target?.id ?? source?.id ;

        const projection = source
            ? getProjection( visible , source.id , overNodeId , offsetLeftRef.current , indent , projectionOptions )
            : null ;

        resetDragState() ;

        if ( !source )
        {
            return ;
        }

        // For the engine a press on a handle is a drag, however short : the click never comes, nor the focus.
        requestAnimationFrame( () =>
        {
            if ( [ document.body , focusedRef.current ].includes( document.activeElement ) )
            {
                gripIn( rowOf( source.id ) )?.focus( { preventScroll : true } ) ;
            }
        }) ;

        if ( event.canceled || !projection || projection.allowed === false )
        {
            sayCancelled( source.id ) ;
            return ;
        }

        say( 'dropped' , source.id , projection , overNodeId ) ;
        commitMove( source.id , overNodeId , projection ) ;
    } ;

    // ----- Keyboard

    const lift = ( id ) =>
    {
        const entry = visible.find( row => row.id === id ) ;

        if ( !entry )
        {
            return ;
        }

        resetDragState() ;
        setActiveId( id ) ;
        setOverId( id ) ;
        setKeyDepth( entry.depth ) ;
        say( 'picked' , id , entry ) ;
    } ;

    const cancelKeys = () =>
    {
        sayCancelled( activeId ) ;
        resetDragState() ;
    } ;

    const moveKeys = ( key ) =>
    {
        const next = moveInTree( visible , activeId , { overId : overNodeId , depth : keyDepth } , key , projectionOptions ) ;

        if ( !next )
        {
            speak( texts.blocked ) ;
            return ;
        }

        setOverId( next.overId ) ;
        setKeyDepth( next.depth ) ;
        say( 'moved' , activeId , getProjection( visible , activeId , next.overId , next.depth - activeDepth , 1 , projectionOptions ) , next.overId ) ;
    } ;

    const dropKeys = ( leaving = false ) =>
    {
        say( 'dropped' , activeId , projected , overNodeId ) ;

        if ( !projected || projected.allowed === false )
        {
            return ;
        }

        resetDragState() ;
        landedRef.current = { id : activeId , leaving , parentId : projected.parentId } ;
        commitMove( activeId , overNodeId , projected ) ;
    } ;

    const handleKeyDown = ( event ) =>
    {
        onKeyDown?.( event ) ;

        const { key , target } = event ;
        const grip = gripOf( target ) ;

        if ( event.defaultPrevented || grip !== target || event.altKey || event.ctrlKey || event.metaKey )
        {
            return ;
        }

        if ( !lifted || grip.dataset.treeGrip !== String( activeId ) )
        {
            // The pointer holds a row already.
            if ( !lifted && activeId !== null )
            {
                return ;
            }

            const entry = LIFT_KEYS.includes( key ) ? visible.find( row => String( row.id ) === grip.dataset.treeGrip ) : null ;

            if ( entry )
            {
                event.preventDefault() ;
                !event.repeat && lift( entry.id ) ;
            }
            return ;
        }

        if ( key === 'Tab' )
        {
            projected?.allowed === false ? cancelKeys() : dropKeys( true ) ;
            return ;
        }

        if ( key === 'Escape' )
        {
            event.preventDefault() ;
            event.stopPropagation() ;
            cancelKeys() ;
        }
        else if ( LIFT_KEYS.includes( key ) )
        {
            event.preventDefault() ;
            !event.repeat && dropKeys() ;
        }
        else if ( MOVE_KEYS.includes( key ) )
        {
            event.preventDefault() ;

            const mirrored = getComputedStyle( grip ).direction === 'rtl' ;

            moveKeys( mirrored && key === 'ArrowLeft' ? 'ArrowRight' : mirrored && key === 'ArrowRight' ? 'ArrowLeft' : key ) ;
        }
    } ;

    const handleBlur = ( event ) =>
    {
        onBlur?.( event ) ;

        // The page itself losing the focus leaves the row lifted.
        if ( lifted && event.target.dataset.treeGrip === String( activeId ) && document.activeElement !== event.target )
        {
            cancelKeys() ;
        }
    } ;

    const handleClick = ( event ) =>
    {
        onClick?.( event ) ;

        const grip = gripOf( event.target ) ;

        if ( grip && event.target.closest( CONTROLS ) === grip )
        {
            grip.focus( { preventScroll : true } ) ;
        }
    } ;

    const overVisibleIndex = visible.findIndex( entry => entry.id === overNodeId ) ;
    const showIndicator    = activeId != null && projected != null && overVisibleIndex !== -1 ;
    const indicatorAfter   = visible.findIndex( entry => entry.id === activeId ) < overVisibleIndex ;

    const dropIndicator = showIndicator ? (
        <div
            key        = "tree-drop-indicator"
            aria-hidden = "true"
            className  = { getTreeDropIndicatorClasses({ denied : projected.allowed === false }) }
            ref        = { indicatorRef }
            style      = {{ marginInlineStart : projected.depth * indent }}
        />
    ) : null ;

    return (
        <DragDropProvider
            onDragStart = { onDragStart }
            onDragMove  = { onDragMove }
            onDragOver  = { onDragOver }
            onDragEnd   = { onDragEnd }
            plugins     = { plugins }
            sensors     = { withoutKeyboard }
        >
            { /* biome-ignore lint/a11y/noStaticElementInteractions: the handles of the rows are the controls, their keys are read here */ }
            <div
                className = { getTreeClasses({ className }) }
                { ...rest }
                onBlur    = { handleBlur }
                onClick   = { handleClick }
                onKeyDown = { handleKeyDown }
            >
                <span aria-atomic="true" aria-live="assertive" className="sr-only" ref={ liveRef }>{ message }</span>
                { /* One flat list : a row put in an array with the line would be mounted again, and lose the focus. */ }
                { visible.flatMap( ( entry , index ) =>
                {
                    const isLifted     = lifted && entry.id === activeId ;
                    // Lifted with the keyboard, the row stays where it is : its indent follows on the spot only.
                    const displayDepth = entry.id === activeId && projected && ( !isLifted || overNodeId === activeId ) ? projected.depth : entry.depth ;
                    const isCollapsed  = collapsedIds.has( entry.id ) ;

                    const element = typeof renderNode === 'function'
                        ? renderNode( entry.item , { depth : displayDepth , collapsed : isCollapsed , childCount : entry.childCount } )
                        : null ;

                    if ( !element )
                    {
                        return [] ;
                    }

                    const row = cloneElement( element ,
                    {
                        key         : entry.id ,
                        id          : entry.id ,
                        index ,
                        depth       : displayDepth ,
                        indent ,
                        collapsed   : isCollapsed ,
                        collapsible ,
                        childCount  : entry.childCount ,
                        onToggle    : () => toggle( entry.id ) ,
                        disabled    : element.props.disabled ?? disabled ,
                        handle      : element.props.handle   ?? handle ,
                        ...( isLifted ? { lifted : true } : {} ) ,
                    }) ;

                    if ( showIndicator && entry.id === overNodeId )
                    {
                        return indicatorAfter ? [ row , dropIndicator ] : [ dropIndicator , row ] ;
                    }

                    return row ;
                })}
            </div>
        </DragDropProvider>
    ) ;
} ;

SortableTree.displayName = 'SortableTree' ;

export default SortableTree ;
