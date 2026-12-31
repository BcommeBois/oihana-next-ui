'use client' ;

import { useState } from 'react' ;

import { MdFavorite , MdPlayArrow } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Avatar          from '@/components/avatars/Avatar' ;
import Badge           from '@/components/Badge' ;
import Button          from '@/components/Button' ;
import SortableList    from '@/components/lists/SortableList' ;
import SortableListRow from '@/components/lists/SortableListRow' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code          from '@/demo/Code' ;
import ExampleCard   from '@/demo/ExampleCard' ;
import PropsTable    from '@/demo/PropsTable' ;
import SaveExample   from '@/demo/sortable/SaveExample' ;
import sortableProps from '@/demo/sortable/sortableProps' ;

import Container from '@/display/Container' ;

const SONGS =
[
    { artist : 'Ana Duval'       , id : 'harbour' } ,
    { artist : 'Les Trois Ponts' , id : 'comet' } ,
    { artist : 'Tom Rivière'     , id : 'coffee' } ,
    { artist : 'Nora Lind'       , id : 'lights' } ,
] ;

const TASKS =
[
    { id : 'a' , priority : 'high' } ,
    { id : 'b' , priority : 'medium' } ,
    { id : 'c' , priority : 'high' } ,
    { id : 'd' , priority : 'low' } ,
] ;

const PRIORITY_COLORS = { high : 'error' , low : 'neutral' , medium : 'warning' } ;

const LIST = 'bg-base-100 rounded-box shadow-md' ;

const HANDLE_CODE = `
<SortableList
    defaultItems = { songs }
    renderItem   = { song => <SortableListRow subtitle={ song.artist } title={ song.title } /> }
/>` ;

const ROW_CODE = `<SortableList handle={ false } items={ tasks } onReorder={ setTasks } renderItem={ … } />` ;

/**
 * The picture of a row. The browser must not drag the image itself.
 */
const Picture = ( { id } ) => (
    <Avatar innerClassName="w-10 h-10 rounded-box">
        <img alt="" draggable={ false } src={ `https://i.pravatar.cc/150?u=${ id }` } />
    </Avatar>
) ;

/**
 * Demo of `SortableList`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.lists.sortable'] - Dot notation path to the demo locale.
 * @param {string} [props.sharedPath='demo.shared.sortable'] - Dot notation path to the texts of the sortable demos.
 */
const SortableListDemo = ( { path = 'demo.lists.sortable' , sharedPath = 'demo.shared.sortable' } ) =>
{
    const t      = useI18n( path ) ;
    const shared = useI18n( sharedPath ) ;

    const [ tasks , setTasks ] = useState( TASKS ) ;

    const options = sortableProps( shared ) ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-5xl">

            <ExampleCard text={ t.handle.text } title={ t.handle.title }>
                <div className="w-full max-w-lg">
                    <SortableList
                        className    = { LIST }
                        defaultItems = { SONGS }
                        renderItem   = { ( { artist , id } ) => (
                            <SortableListRow
                                actions  = { [
                                    <Button icon={ MdPlayArrow } key="play" shape="square" size="sm" style="ghost" title={ format( t.play , t.songs[ id ] ) } /> ,
                                    <Button icon={ MdFavorite }  key="like" shape="square" size="sm" style="ghost" title={ format( t.like , t.songs[ id ] ) } /> ,
                                ] }
                                avatar   = { <Picture id={ id } /> }
                                subtitle = { artist }
                                title    = { t.songs[ id ] }
                            />
                        ) }
                    />
                </div>
                <Code>{ HANDLE_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.row.title }>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-base-content/60">{ shared.current }</span>
                    { tasks.map( task => <Badge color="neutral" key={ task.id } size="sm">{ task.id.toUpperCase() }</Badge> ) }
                </div>
                <div className="w-full max-w-lg">
                    <SortableList
                        className  = { LIST }
                        handle     = { false }
                        items      = { tasks }
                        onReorder  = { next => setTasks( next ) }
                        renderItem = { ( { id , priority } ) => (
                            <SortableListRow
                                actions  = { <Badge color={ PRIORITY_COLORS[ priority ] } size="sm">{ t.priorities[ priority ] }</Badge> }
                                subtitle = { format( t.row.task , id.toUpperCase() ) }
                                title    = { t.tasks[ id ] }
                            />
                        ) }
                    />
                </div>
                <Code>{ ROW_CODE }</Code>
            </ExampleCard>

            <SaveExample id="sortable-list-fail">
                { save => (
                    <div className="w-full max-w-lg">
                        <SortableList
                            className    = { LIST }
                            defaultItems = { SONGS }
                            getItemId    = { song => `async-${ song.id }` }
                            onReorder    = { save }
                            renderItem   = { ( { artist , id } ) => <SortableListRow avatar={ <Picture id={ id } /> } subtitle={ artist } title={ t.songs[ id ] } /> }
                        />
                    </div>
                ) }
            </SaveExample>

            <PropsTable
                rows = { [
                    options.items ,
                    options.onReorder ,
                    options.renderItem ,
                    { name : 'handle' , text : t.props.handle , type : 'boolean' } ,
                    options.getItemId ,
                    options.getItemLabel ,
                    options.disabled ,
                ] }
            />

        </Container>
    ) ;
} ;

SortableListDemo.displayName = 'SortableListDemo' ;

export default SortableListDemo ;
