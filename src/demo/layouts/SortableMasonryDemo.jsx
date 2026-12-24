'use client' ;

import { useState } from 'react' ;

import { MdLock } from 'react-icons/md' ;

import Checkbox         from '@/components/checkboxes/Checkbox' ;
import SortableGridItem from '@/components/layouts/SortableGridItem' ;
import SortableMasonry  from '@/components/layouts/SortableMasonry' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code          from '@/demo/Code' ;
import ExampleCard   from '@/demo/ExampleCard' ;
import PropsTable    from '@/demo/PropsTable' ;
import SaveExample   from '@/demo/sortable/SaveExample' ;
import sortableProps from '@/demo/sortable/sortableProps' ;

const HEIGHTS = [ 'h-24' , 'h-40' , 'h-28' , 'h-52' , 'h-32' , 'h-44' , 'h-24' , 'h-36' , 'h-48' , 'h-28' ] ;

const COLORS = [ 'bg-primary' , 'bg-secondary' , 'bg-accent' , 'bg-info' , 'bg-success' , 'bg-warning' ] ;

/**
 * The places of the cards that never move.
 * @type {number[]}
 */
const LOCKED = [ 1 , 4 ] ;

const makeCards = ( prefix , count ) => Array.from( { length : count } , ( _ , index ) =>
({
    color  : COLORS[ index % COLORS.length ] ,
    height : HEIGHTS[ index % HEIGHTS.length ] ,
    id     : `${ prefix }-${ index + 1 }` ,
    label  : `${ index + 1 }` ,
}) ) ;

const BASIC_CARDS = makeCards( 'basic' , 10 ) ;

const LOCKED_CARDS = makeCards( 'locked' , 6 ).map( ( card , index ) => ( { ...card , locked : LOCKED.includes( index ) } ) ) ;

const SAVED_CARDS = makeCards( 'async' , 6 ) ;

const CODE = `
<SortableMasonry
    columns      = { { xs : 2 , md : 3 } }
    defaultItems = { cards }
    gap          = { 4 }
    renderItem   = { card => <SortableGridItem>…</SortableGridItem> }
/>` ;

const renderCard = ( { color , height , label , locked } ) => (
    <SortableGridItem
        className = { `${ color } ${ height } flex select-none items-center justify-center gap-2 rounded-box text-3xl font-bold text-primary-content ${ locked ? 'opacity-50 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing' }` }
        disabled  = { locked ? true : undefined }
    >
        { label }
        { locked && <MdLock size={ 22 } /> }
    </SortableGridItem>
) ;

/**
 * Demo of `SortableMasonry`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.sortableMasonry'] - Dot notation path to the demo locale.
 * @param {string} [props.sharedPath='demo.shared.sortable'] - Dot notation path to the texts of the sortable demos.
 */
const SortableMasonryDemo = ( { path = 'demo.layouts.sortableMasonry' , sharedPath = 'demo.shared.sortable' } ) =>
{
    const t      = useI18n( path ) ;
    const shared = useI18n( sharedPath ) ;

    const [ blocked , setBlocked ] = useState( false ) ;
    const [ cards   , setCards   ] = useState( () => makeCards( 'items' , 8 ) ) ;

    const options = sortableProps( shared ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ t.basic.text } title={ t.basic.title }>
                <SortableMasonry columns={ { xs : 2 , md : 3 } } defaultItems={ BASIC_CARDS } gap={ 4 } renderItem={ renderCard } />
                <Code>{ CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.items.title }>
                <p className="text-sm">
                    <span className="text-base-content/60">{ shared.current } </span>
                    { cards.map( card => card.label ).join( ' , ' ) }
                </p>
                <SortableMasonry columns={ { xs : 2 , md : 4 } } gap={ 4 } items={ cards } onReorder={ next => setCards( next ) } renderItem={ renderCard } />
            </ExampleCard>

            <ExampleCard text={ t.locked.text } title={ t.locked.title }>
                <label className="flex cursor-pointer items-center gap-2 text-sm" htmlFor="sortable-masonry-disabled">
                    <Checkbox checked={ blocked } color="warning" id="sortable-masonry-disabled" onChange={ event => setBlocked( event.target.checked ) } />
                    { t.locked.all }
                </label>
                <SortableMasonry columns={ { xs : 2 , md : 3 } } defaultItems={ LOCKED_CARDS } disabled={ blocked } gap={ 4 } renderItem={ renderCard } />
            </ExampleCard>

            <SaveExample id="sortable-masonry-fail">
                { save => <SortableMasonry columns={ { xs : 2 , md : 3 } } defaultItems={ SAVED_CARDS } gap={ 4 } onReorder={ save } renderItem={ renderCard } /> }
            </SaveExample>

            <PropsTable
                rows = { [
                    options.items ,
                    options.onReorder ,
                    options.renderItem ,
                    { name : 'columns' , text : t.props.columns , type : 'number | object' } ,
                    { name : 'handle'  , text : t.props.handle  , type : 'boolean' } ,
                    { name : 'getItemId / disabled / gap / …' , text : t.props.rest , type : 'SortableGrid' } ,
                ] }
            />

        </div>
    ) ;
} ;

SortableMasonryDemo.displayName = 'SortableMasonryDemo' ;

export default SortableMasonryDemo ;
