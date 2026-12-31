'use client' ;

import { useState } from 'react' ;

import Avatar           from '@/components/avatars/Avatar' ;
import SortableTable    from '@/components/layouts/SortableTable' ;
import SortableTableRow from '@/components/layouts/SortableTableRow' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code          from '@/demo/Code' ;
import ExampleCard   from '@/demo/ExampleCard' ;
import PropsTable    from '@/demo/PropsTable' ;
import SaveExample   from '@/demo/sortable/SaveExample' ;
import sortableProps from '@/demo/sortable/sortableProps' ;

const NAMES = [ 'Cy Ganderton' , 'Hart Hagerty' , 'Brice Swyre' , 'Marjy Ferencz' , 'Yancy Tear' , 'Irma Vasilik' , 'Icarus Gnosis' , 'Sylvia Plummer' ] ;

/**
 * People : `rank` is their place in the lists of names, jobs and colours.
 */
const makePeople = ( prefix , count ) => Array.from( { length : count } , ( _ , index ) =>
({
    id    : `${ prefix }-${ index + 1 }` ,
    image : `https://i.pravatar.cc/150?u=table-${ prefix }-${ index }` ,
    label : `${ index + 1 }` ,
    name  : NAMES[ index % NAMES.length ] ,
    rank  : index % NAMES.length ,
}) ) ;

// The label is a number : a screen reader gives the name.
const nameOf = person => person.name ;

const HANDLE_PEOPLE = makePeople( 'handle' , 5 ) ;
const PINNED_PEOPLE = makePeople( 'pinned' , 12 ) ;
const SAVED_PEOPLE  = makePeople( 'async' , 4 ) ;

const HANDLE_CODE = `
<SortableTable
    defaultItems = { people }
    head         = { [ 'Name' , 'Job' , 'Favourite colour' ] }
    renderRow    = { person => <SortableTableRow><td>…</td></SortableTableRow> }
/>` ;

const ROW_CODE = `<SortableTable handle={ false } items={ rows } onReorder={ setRows } renderRow={ … } zebra />` ;

const PINNED_CODE = `<SortableTable containerClassName="max-h-72 overflow-y-auto" pinRows renderRow={ … } />` ;

/**
 * Demo of `SortableTable`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.sortableTable'] - Dot notation path to the demo locale.
 * @param {string} [props.sharedPath='demo.shared.sortable'] - Dot notation path to the texts of the sortable demos.
 */
const SortableTableDemo = ( { path = 'demo.layouts.sortableTable' , sharedPath = 'demo.shared.sortable' } ) =>
{
    const t      = useI18n( path ) ;
    const shared = useI18n( sharedPath ) ;

    const [ rows , setRows ] = useState( () => makePeople( 'row' , 5 ) ) ;

    const options = sortableProps( shared ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ t.handle.text } title={ t.handle.title }>
                <SortableTable
                    className    = "bg-base-100"
                    getItemLabel = { nameOf }
                    defaultItems = { HANDLE_PEOPLE }
                    head         = { [ t.name , t.job , t.colour ] }
                    renderRow    = { person => (
                        <SortableTableRow>
                            <td>
                                <div className="flex items-center gap-3">
                                    <Avatar innerClassName="w-8 h-8 rounded-full">
                                        <img alt="" draggable={ false } src={ person.image } />
                                    </Avatar>
                                    <span className="font-semibold">{ person.name }</span>
                                </div>
                            </td>
                            <td>{ t.jobs[ person.rank ] }</td>
                            <td>{ t.colours[ person.rank ] }</td>
                        </SortableTableRow>
                    ) }
                />
                <Code>{ HANDLE_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.row.title }>
                <p className="text-sm">
                    <span className="text-base-content/60">{ shared.current } </span>
                    { rows.map( row => row.label ).join( ' , ' ) }
                </p>
                <SortableTable
                    className    = "bg-base-100"
                    getItemLabel = { nameOf }
                    handle       = { false }
                    head         = { [ t.index , t.name , t.job ] }
                    items        = { rows }
                    onReorder    = { next => setRows( next ) }
                    renderRow    = { ( person , index ) => (
                        <SortableTableRow className="cursor-grab select-none active:cursor-grabbing">
                            <td className="font-bold opacity-40">{ index + 1 }</td>
                            <td>{ person.name }</td>
                            <td>{ t.jobs[ person.rank ] }</td>
                        </SortableTableRow>
                    ) }
                    zebra
                />
                <Code>{ ROW_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.pinned.text } title={ t.pinned.title }>
                <SortableTable
                    className          = "bg-base-100"
                    getItemLabel       = { nameOf }
                    containerClassName = "max-h-72 overflow-y-auto rounded-box"
                    defaultItems       = { PINNED_PEOPLE }
                    head               = { [ t.name , t.job , t.colour ] }
                    pinRows
                    renderRow          = { person => (
                        <SortableTableRow>
                            <td>{ person.name }</td>
                            <td>{ t.jobs[ person.rank ] }</td>
                            <td>{ t.colours[ person.rank ] }</td>
                        </SortableTableRow>
                    ) }
                />
                <Code>{ PINNED_CODE }</Code>
            </ExampleCard>

            <SaveExample id="sortable-table-fail">
                { save => (
                    <SortableTable
                        className    = "bg-base-100"
                        getItemLabel = { nameOf }
                        defaultItems = { SAVED_PEOPLE }
                        head         = { [ t.name , t.job ] }
                        onReorder    = { save }
                        renderRow    = { person => (
                            <SortableTableRow>
                                <td>{ person.name }</td>
                                <td>{ t.jobs[ person.rank ] }</td>
                            </SortableTableRow>
                        ) }
                    />
                ) }
            </SaveExample>

            <PropsTable
                rows = { [
                    options.items ,
                    options.onReorder ,
                    { name : 'renderRow'   , text : t.props.renderRow , type : '( item , index ) => element' } ,
                    { name : 'head / foot' , text : t.props.head      , type : 'Array' } ,
                    { name : 'handle'      , text : t.props.handle    , type : 'boolean' } ,
                    options.getItemId ,
                    options.getItemLabel ,
                    options.disabled ,
                    { name : 'zebra / pinRows / size / …' , text : t.props.rest , type : 'Table' } ,
                ] }
            />

        </div>
    ) ;
} ;

SortableTableDemo.displayName = 'SortableTableDemo' ;

export default SortableTableDemo ;
