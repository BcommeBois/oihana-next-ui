'use client' ;

/**
 * KanbanDemo — `Kanban`, a board of cards to move from one column to another.
 *
 * @module demo/kanban/KanbanDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdAdd , MdClose } from 'react-icons/md' ;

import Avatar     from '@/components/avatars/Avatar' ;
import Badge      from '@/components/Badge' ;
import Button     from '@/components/Button' ;
import Checkbox   from '@/components/checkboxes/Checkbox' ;
import Kanban     from '@/components/kanban/Kanban' ;
import KanbanCard from '@/components/kanban/KanbanCard' ;

import useLang from '@/contexts/lang/useLang' ;
import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

/** The colour of each priority. */
const PRIORITY_COLORS = { high : 'error' , medium : 'warning' , low : 'neutral' } ;

const NEW_PRIORITY = 'low' ;

/**
 * The tasks of each column, by the key of their name, with their priority.
 * @type {Object<string, Object<string, string>>}
 */
const BOARD =
{
    backlog : { landing : 'medium' , docs : 'low' , login : 'high' , deps : 'low' } ,
    todo    : { theme : 'medium' , keys : 'low' } ,
    doing   : { board : 'high' } ,
    done    : {} ,
} ;

/** The tasks of the project, column by column. */
const PROJECT =
{
    todo :
    [
        { due : '2026-07-12' , id : 'home' , tags : [ 'ui' , 'urgent' ] } ,
        { due : '2026-07-18' , id : 'base' , tags : [ 'infra' ] } ,
    ] ,
    doing  : [ { due : '2026-07-05' , id : 'export' , tags : [ 'infra' , 'ui' ] } ] ,
    review : [ { due : '2026-07-04' , id : 'modal'  , tags : [ 'fix' ] } ] ,
} ;

const AVATAR = 'https://i.pravatar.cc/150?u=' ;

/** How long the fake save takes, in milliseconds. */
const SAVE_DELAY = 800 ;

/** The states of the fake save, and their colours. */
const REVERTED = 'reverted' ;
const SAVED    = 'saved' ;
const SAVING   = 'saving' ;

const SAVE_COLORS = { [ REVERTED ] : 'error' , [ SAVED ] : 'success' , [ SAVING ] : 'warning' } ;

/** The type of a change that moved a column. */
const COLUMN = 'column' ;

const FAIL_ID = 'kanban-fail' ;

const BASIC_CODE = `
<Kanban
    defaultColumns = { [ { id , title , items : [ … ] } , … ] }
    renderCard     = { card => <KanbanCard title={ card.title } /> }
/>
` ;

const REORDER_CODE = `
<Kanban
    defaultColumns = { columns }
    onChange       = { ( next , change ) => … }
    renderCard     = { renderCard }
    reorderableColumns
/>
` ;

const RICH_CODE = `
renderCard = { card => (
    <KanbanCard>
        <Avatar … />
        <Badge … />
    </KanbanCard>
) }
` ;

const EDIT_CODE = `
<Kanban
    columns      = { board }
    onChange     = { next => setBoard( next ) }
    renderCard   = { renderCard }
    renderFooter = { column => <Button onClick={ () => addCard( column.id ) }>…</Button> }
/>
` ;

const CONTROLLED_CODE = `
<Kanban
    columns    = { board }
    onChange   = { ( next , change ) => setBoard( next ) }
    renderCard = { renderCard }
/>
` ;

const SAVE_CODE = `
<Kanban
    defaultColumns = { columns }
    onChange       = { ( next , change ) => api.moveCard( change ) }
    renderCard     = { renderCard }
/>
` ;

/**
 * The columns of a board, named in the reader's language.
 *
 * @param {string} prefix - Keeps the identifiers of two boards apart.
 * @param {Object} t - The demo locale.
 * @returns {Object[]}
 */
const makeBoard = ( prefix , t ) => Object.entries( BOARD ).map( ( [ column , tasks ] ) => (
{
    id    : `${ prefix }-${ column }` ,
    items : Object.entries( tasks ).map( ( [ task , priority ] ) => ( { id : `${ prefix }-${ task }` , priority , title : t.tasks[ task ] } ) ) ,
    title : t.columns[ column ] ,
} ) ) ;

/**
 * The boards. Their cards hold their names, so they are made again when the
 * language changes.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.kanban'] - Dot notation path to the demo locale.
 */
const Boards = ( { path = 'demo.kanban' } ) =>
{
    const t = useI18n( path ) ;

    const { basic , controlled , edit , priorities , project , props : options , reorder , rich , save } = t ;

    const { locale } = useNumberFormat() ;

    const [ board      , setBoard      ] = useState( () => makeBoard( 'controlled' , t ) ) ;
    const [ counter    , setCounter    ] = useState( 1 ) ;
    const [ editable   , setEditable   ] = useState( () => makeBoard( 'edit' , t ) ) ;
    const [ fail       , setFail       ] = useState( false ) ;
    const [ lastChange , setLastChange ] = useState( null ) ;
    const [ status     , setStatus     ] = useState( null ) ;

    const showDay = day => new Date( day ).toLocaleDateString( locale , { day : 'numeric' , month : 'short' , timeZone : 'UTC' } ) ;

    // An identifier ends with the key of its column : `basic-todo`.
    const nameOf = id => t.columns[ id.split( '-' ).pop() ] ;

    const describe = change => ( change.type === COLUMN
        ? format( reorder.column , change.column.title , change.fromIndex + 1 , change.toIndex + 1 )
        : format( reorder.card , change.item.title , nameOf( change.fromColumn ) , nameOf( change.toColumn ) )
    ) ;

    // --------- Editable board

    const addCard = columnId =>
    {
        const card = { id : `edit-new-${ counter }` , priority : NEW_PRIORITY , title : format( edit.new , counter ) } ;
        setEditable( columns => columns.map( column => ( column.id === columnId ? { ...column , items : [ ...column.items , card ] } : column ) ) ) ;
        setCounter( counter + 1 ) ;
    } ;

    const removeCard = cardId =>
    {
        setEditable( columns => columns.map( column => ( { ...column , items : column.items.filter( card => card.id !== cardId ) } ) ) ) ;
    } ;

    // --------- A server that saves a move after a delay, and fails on demand

    const saveMove = ( _columns , change ) =>
    {
        setStatus( { state : SAVING } ) ;

        return new Promise( ( resolve , reject ) =>
        {
            setTimeout( () =>
            {
                if ( fail )
                {
                    setStatus( { state : REVERTED } ) ;
                    reject( new Error( 'The save failed' ) ) ;
                }
                else
                {
                    setStatus( { change , state : SAVED } ) ;
                    resolve() ;
                }
            } , SAVE_DELAY ) ;
        } ) ;
    } ;

    const statusText = status && ( status.state === SAVED
        ? format( save.saved , status.change.item.title , nameOf( status.change.fromColumn ) , nameOf( status.change.toColumn ) )
        : save[ status.state ]
    ) ;

    // --------- Cards

    const renderCard = card => (
        <KanbanCard>
            <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold">{ card.title }</span>
                <Badge color={ PRIORITY_COLORS[ card.priority ] } size="xs">{ priorities[ card.priority ] }</Badge>
            </div>
        </KanbanCard>
    ) ;

    const projectColumns = Object.entries( PROJECT ).map( ( [ column , items ] ) => ( { id : `project-${ column }` , items , title : t.columns[ column ] } ) ) ;

    const rows =
    [
        { name : 'columns / defaultColumns'    , text : options.columns      , type : 'array'    } ,
        { name : 'onChange'                    , text : options.onChange     , type : 'function' } ,
        { name : 'renderCard'                  , text : options.renderCard   , type : 'function' } ,
        { name : 'renderHeader / renderFooter' , text : options.renderHeader , type : 'function' } ,
        { name : 'getColumnId / getItemId'     , text : options.getColumnId  , type : 'function' } ,
        { name : 'getItemLabel'                , text : options.getItemLabel , type : 'function' } ,
        { name : 'reorderableColumns'          , text : options.reorderable  , type : 'boolean'  } ,
        { name : 'disabled'                    , text : options.disabled     , type : 'boolean'  } ,
    ] ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ basic.text } title={ basic.title }>
                <Kanban defaultColumns={ makeBoard( 'basic' , t ) } renderCard={ renderCard } />
                <Code>{ BASIC_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ reorder.text } title={ reorder.title }>
                { lastChange && (
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span>{ reorder.last }</span>
                        <Badge color={ lastChange.type === COLUMN ? 'warning' : 'info' } size="sm">{ describe( lastChange ) }</Badge>
                    </div>
                ) }
                <Kanban
                    defaultColumns = { makeBoard( 'reorder' , t ) }
                    onChange       = { ( _next , change ) => setLastChange( change ) }
                    renderCard     = { renderCard }
                    reorderableColumns
                />
                <Code>{ REORDER_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ rich.text } title={ rich.title }>
                <Kanban
                    defaultColumns = { projectColumns }
                    renderCard     = { card => (
                        <KanbanCard>
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold">{ project[ card.id ] }</span>
                                <div className="flex flex-wrap gap-1">
                                    { card.tags.map( tag => <Badge key={ tag } size="xs" style="ghost">{ project[ tag ] }</Badge> ) }
                                </div>
                                <div className="flex items-center justify-between">
                                    <Avatar innerClassName="w-6 h-6 rounded-full">
                                        <img alt={ project.assignee } draggable={ false } src={ `${ AVATAR }${ card.id }` } />
                                    </Avatar>
                                    <Badge color="neutral" size="xs">{ showDay( card.due ) }</Badge>
                                </div>
                            </div>
                        </KanbanCard>
                    ) }
                />
                <Code>{ RICH_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ edit.text } title={ edit.title }>
                <Kanban
                    columns      = { editable }
                    onChange     = { next => setEditable( next ) }
                    renderCard   = { card => (
                        <KanbanCard>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold">{ card.title }</span>
                                <Button aria-label={ format( edit.remove , card.title ) } onClick={ () => removeCard( card.id ) } shape="circle" size="xs" style="ghost">
                                    <MdClose aria-hidden="true" size={ 12 } />
                                </Button>
                            </div>
                        </KanbanCard>
                    ) }
                    renderFooter = { column => <Button icon={ MdAdd } onClick={ () => addCard( column.id ) } size="sm" style="ghost">{ edit.add }</Button> }
                />
                <Code>{ EDIT_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ controlled.text } title={ controlled.title }>
                <div className="flex flex-wrap gap-2">
                    { board.map( column => <Badge color="neutral" key={ column.id } size="sm">{ column.title } : { column.items.length }</Badge> ) }
                </div>
                <Kanban columns={ board } onChange={ next => setBoard( next ) } renderCard={ renderCard } />
                <Code>{ CONTROLLED_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ save.text } title={ save.title }>
                <div className="flex flex-wrap items-center gap-4">
                    <label className="flex cursor-pointer items-center gap-2 text-sm" htmlFor={ FAIL_ID }>
                        <Checkbox checked={ fail } color="error" id={ FAIL_ID } onChange={ event => setFail( event.target.checked ) } />
                        { save.fail }
                    </label>
                    { status && <Badge color={ SAVE_COLORS[ status.state ] }>{ statusText }</Badge> }
                </div>
                <Kanban defaultColumns={ makeBoard( 'save' , t ) } onChange={ saveMove } renderCard={ renderCard } />
                <Code>{ SAVE_CODE }</Code>
            </ExampleCard>

            <PropsTable rows={ rows } />

        </div>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path] - Dot notation path to the demo locale.
 */
const KanbanDemo = ( { path } ) =>
{
    const { lang } = useLang() ;

    return <Boards key={ lang } path={ path } /> ;
} ;

KanbanDemo.displayName = 'KanbanDemo' ;

export default KanbanDemo ;
