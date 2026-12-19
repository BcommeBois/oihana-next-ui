'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdArchive , MdChecklist , MdFlag , MdInsertDriveFile , MdSwapVert } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import Button   from '@/components/Button' ;
import Checkbox from '@/components/checkboxes/Checkbox' ;

import SelectionBar from '@/components/lists/SelectionBar' ;

import useLongPress from '@/hooks/useLongPress' ;
import useSelection from '@/hooks/useSelection' ;

import selectionIntent , { SELECTION_RANGE , SELECTION_TOGGLE } from '@/helpers/selections/selectionIntent' ;

import useI18n from '@/contexts/locale/useI18n' ;

import cn from '@/themes/helpers/cn' ;

const FILES = [ 'Amber' , 'Basalt' , 'Cedar' , 'Dune' , 'Ember' , 'Fjord' , 'Glacier' , 'Harbor' , 'Island' , 'Juniper' , 'Kelp' , 'Lagoon' ] ;

const TOUCH = [ 'touch' , 'pen' ] ;

const TOUCH_AND_MOUSE = [ 'touch' , 'pen' , 'mouse' ] ;

/**
 * One file : a tile that opens, or ticks during a selection.
 *
 * @param {Object}   props
 * @param {string}   props.name
 * @param {boolean}  props.checked
 * @param {boolean}  props.flagged
 * @param {boolean}  props.picking     - The boxes show : a click ticks.
 * @param {boolean}  props.mouse       - The long press hears the mouse too.
 * @param {string}   props.checkLabel
 * @param {Function} props.onPress     - `( event ) => void`, a click.
 * @param {Function} props.onLongPress - `() => void`.
 * @param {Function} props.onCheck     - `( event ) => void`, the box.
 */
const Tile = ( { name , checked , flagged , picking , mouse , checkLabel , onPress , onLongPress , onCheck } ) =>
{
    const press = useLongPress( onLongPress , { pointerTypes : mouse ? TOUCH_AND_MOUSE : TOUCH , vibrate : true } ) ;

    return (
        <div className="group relative">
            <button
                className = { cn(
                    'flex w-full select-none flex-col items-center gap-2 rounded-box border bg-base-100 p-4 text-sm transition-colors [-webkit-touch-callout:none]' ,
                    checked ? 'border-primary bg-primary/10' : 'border-base-300 hover:bg-base-200' ,
                ) }
                onClick   = { onPress }
                type      = "button"
                { ...press }
            >
                <MdInsertDriveFile aria-hidden="true" className="text-base-content/50" size={ 32 } />
                <span className="flex items-center gap-1 truncate">
                    { flagged && <MdFlag aria-hidden="true" className="text-warning" /> }
                    { name }
                </span>
            </button>
            <div className={ cn( 'absolute left-2 top-2 transition-opacity' , picking || checked ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100' ) }>
                <Checkbox aria-label={ checkLabel } checked={ checked } onChange={ onCheck } size="sm" />
            </div>
        </div>
    ) ;
} ;

/**
 * A grid of files ticked together : `useSelection`, `SelectionBar` and
 * `useLongPress`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.lists.selection'] - Dot notation path to the demo locale.
 */
const SelectionDemo = ( { path = 'demo.lists.selection' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ files   , setFiles   ] = useState( FILES ) ;
    const [ flags   , setFlags   ] = useState( () => new Set() ) ;
    const [ desc    , setDesc    ] = useState( false ) ;
    const [ picking , setPicking ] = useState( false ) ;
    const [ mouse   , setMouse   ] = useState( false ) ;
    const [ last    , setLast    ] = useState( null ) ;

    const selection = useSelection( { resetKey : desc } ) ;

    const keys = desc ? [ ...files ].reverse() : files ;

    const boxes = picking || selection.active ;

    const clear = () =>
    {
        selection.clear() ;
        setPicking( false ) ;
    } ;

    const press = ( event , name ) =>
    {
        const intent = selectionIntent( event , { boxes } ) ;

        if ( intent === SELECTION_RANGE )
        {
            selection.toggleRange( name , keys ) ;
            return ;
        }

        if ( intent === SELECTION_TOGGLE )
        {
            selection.toggle( name ) ;
            return ;
        }

        setLast( format( t.open ?? '“{0}” opened.' , name ) ) ;
    } ;

    const check = ( event , name ) =>
    {
        if ( event.nativeEvent?.shiftKey )
        {
            selection.toggleRange( name , keys ) ;
            return ;
        }

        selection.toggle( name ) ;
    } ;

    const archive = () =>
    {
        const out = selection.selected ;
        setFiles( list => list.filter( name => !out.has( name ) ) ) ;
        setLast( format( t.archived ?? '{0} archived.' , out.size ) ) ;
        clear() ;
    } ;

    const flag = () =>
    {
        const marked = selection.selected ;
        setFlags( previous => new Set( [ ...previous , ...marked ] ) ) ;
        setLast( format( t.flagged ?? '{0} flagged.' , marked.size ) ) ;
        clear() ;
    } ;

    const reset = () =>
    {
        setFiles( FILES ) ;
        setFlags( new Set() ) ;
        setLast( null ) ;
        clear() ;
    } ;

    return (
        <Container className="flex flex-col gap-4 rounded-box bg-base-200/60 p-8" maxWidth="max-w-6xl">

            <h3 className="text-xl font-semibold">{ t.title }</h3>
            <p className="text-sm text-base-content/70">{ t.text }</p>

            { selection.active ? (
                <SelectionBar
                    allState    = { selection.stateOf( keys ) }
                    className   = "bg-base-100"
                    count       = { selection.count }
                    onClear     = { clear }
                    onToggleAll = { () => selection.toggleAll( keys ) }
                >
                    <Button icon={ MdFlag } onClick={ flag } size="sm" style="soft">{ t.flag ?? 'Flag' }</Button>
                    <Button color="error" icon={ MdArchive } onClick={ archive } size="sm" style="soft">{ t.archive ?? 'Archive' }</Button>
                </SelectionBar>
            ) : (
                <div className="flex min-h-10 flex-wrap items-center gap-2">
                    <Button icon={ MdSwapVert } onClick={ () => setDesc( value => !value ) } size="sm" style="ghost">{ desc ? t.sortDesc : t.sortAsc }</Button>
                    <Button active={ picking } icon={ MdChecklist } onClick={ () => setPicking( value => !value ) } size="sm" style="ghost">{ t.select ?? 'Select' }</Button>
                    <Checkbox checked={ mouse } className="ms-auto" label={ t.mouse } onChange={ event => setMouse( event.target.checked ) } size="sm" />
                </div>
            ) }

            { keys.length === 0 ? (
                <p className="text-sm text-base-content/60">{ t.empty }</p>
            ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                    { keys.map( name => (
                        <Tile
                            key         = { name }
                            checkLabel  = { format( t.check ?? 'Tick “{0}”' , name ) }
                            checked     = { selection.has( name ) }
                            flagged     = { flags.has( name ) }
                            mouse       = { mouse }
                            name        = { name }
                            onCheck     = { event => check( event , name ) }
                            onLongPress = { () => selection.toggle( name , true ) }
                            onPress     = { event => press( event , name ) }
                            picking     = { boxes }
                        />
                    ) ) }
                </div>
            ) }

            <div className="flex flex-wrap items-center gap-3">
                <Button onClick={ reset } size="sm" style="outline">{ t.reset }</Button>
                { last && <span className="text-xs text-base-content/60">{ last }</span> }
            </div>
            <p className="text-xs text-base-content/60">{ t.help }</p>

        </Container>
    ) ;
} ;

export default SelectionDemo ;
