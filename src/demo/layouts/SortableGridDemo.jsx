'use client' ;

import { useState } from 'react' ;

import { MdFavorite } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge            from '@/components/Badge' ;
import Button           from '@/components/Button' ;
import SortableGrid     from '@/components/layouts/SortableGrid' ;
import SortableGridItem from '@/components/layouts/SortableGridItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code          from '@/demo/Code' ;
import ExampleCard   from '@/demo/ExampleCard' ;
import PropsTable    from '@/demo/PropsTable' ;
import SaveExample   from '@/demo/sortable/SaveExample' ;
import sortableProps from '@/demo/sortable/sortableProps' ;

const PHOTOS = Array.from( { length : 8 } , ( _ , index ) => ( { id : index + 1 , image : `https://i.pravatar.cc/300?u=grid-${ index + 1 }` } ) ) ;

const LETTERS =
[
    { id : 'a' , label : 'A' , color : 'bg-primary' } ,
    { id : 'b' , label : 'B' , color : 'bg-secondary' } ,
    { id : 'c' , label : 'C' , color : 'bg-accent' } ,
    { id : 'd' , label : 'D' , color : 'bg-info' } ,
    { id : 'e' , label : 'E' , color : 'bg-success' } ,
    { id : 'f' , label : 'F' , color : 'bg-warning' } ,
] ;

const CARD = 'rounded-box overflow-hidden shadow-md bg-base-100' ;

const GRAB = 'cursor-grab active:cursor-grabbing' ;

const PHOTOS_CODE = `
<SortableGrid
    cols         = { { xs : 2 , md : 3 , xl : 4 } }
    defaultItems = { photos }
    gap          = { 4 }
    renderItem   = { photo => <SortableGridItem><img draggable={ false } … /></SortableGridItem> }
/>` ;

const ITEMS_CODE = `<SortableGrid cols={ 3 } items={ cards } onReorder={ setCards } renderItem={ … } />` ;

/**
 * One photo : the browser must not drag the image itself.
 */
const Photo = ( { image , title } ) => <img alt={ title } className="aspect-square w-full select-none object-cover" draggable={ false } src={ image } /> ;

/**
 * Demo of `SortableGrid`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.sortableGrid'] - Dot notation path to the demo locale.
 * @param {string} [props.sharedPath='demo.shared.sortable'] - Dot notation path to the texts of the sortable demos.
 */
const SortableGridDemo = ( { path = 'demo.layouts.sortableGrid' , sharedPath = 'demo.shared.sortable' } ) =>
{
    const t      = useI18n( path ) ;
    const shared = useI18n( sharedPath ) ;

    const [ letters , setLetters ] = useState( LETTERS ) ;

    const options = sortableProps( shared ) ;

    const nameOf = photo => format( t.photos.photo , photo.id ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard text={ t.photos.text } title={ t.photos.title }>
                <SortableGrid
                    cols         = { { xs : 2 , md : 3 , xl : 4 } }
                    defaultItems = { PHOTOS }
                    gap          = { 4 }
                    renderItem   = { photo => (
                        <SortableGridItem className={ `${ CARD } ${ GRAB }` }>
                            <Photo image={ photo.image } title={ nameOf( photo ) } />
                            <p className="p-2 text-center text-sm font-semibold">{ nameOf( photo ) }</p>
                        </SortableGridItem>
                    ) }
                />
                <Code>{ PHOTOS_CODE }</Code>
            </ExampleCard>

            <ExampleCard title={ t.items.title }>
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-base-content/60">{ shared.current }</span>
                    { letters.map( letter => <Badge color="neutral" key={ letter.id } size="sm">{ letter.label }</Badge> ) }
                </div>
                <div className="w-full max-w-lg">
                    <SortableGrid
                        cols       = { 3 }
                        gap        = { 4 }
                        items      = { letters }
                        onReorder  = { next => setLetters( next ) }
                        renderItem = { letter => (
                            <SortableGridItem className={ `${ letter.color } ${ GRAB } flex h-24 select-none items-center justify-center rounded-box text-3xl font-bold text-primary-content` }>
                                { letter.label }
                            </SortableGridItem>
                        ) }
                    />
                </div>
                <Code>{ ITEMS_CODE }</Code>
            </ExampleCard>

            <ExampleCard text={ t.handle.text } title={ t.handle.title }>
                <div className="w-full max-w-2xl">
                    <SortableGrid
                        cols         = { 3 }
                        defaultItems = { PHOTOS.slice( 0 , 6 ) }
                        gap          = { 4 }
                        getItemId    = { photo => `handle-${ photo.id }` }
                        handle
                        renderItem   = { photo => (
                            <SortableGridItem className={ CARD }>
                                <Photo image={ photo.image } title={ nameOf( photo ) } />
                                <div className="flex items-center justify-between p-2">
                                    <span className="text-sm font-semibold">{ nameOf( photo ) }</span>
                                    <Button icon={ MdFavorite } shape="square" size="xs" style="ghost" title={ format( t.photos.like , photo.id ) } />
                                </div>
                            </SortableGridItem>
                        ) }
                    />
                </div>
            </ExampleCard>

            <SaveExample id="sortable-grid-fail">
                { save => (
                    <div className="w-full max-w-lg">
                        <SortableGrid
                            cols         = { 3 }
                            defaultItems = { PHOTOS.slice( 0 , 6 ) }
                            gap          = { 4 }
                            getItemId    = { photo => `async-${ photo.id }` }
                            onReorder    = { save }
                            renderItem   = { photo => (
                                <SortableGridItem className={ `${ CARD } ${ GRAB }` }>
                                    <Photo image={ photo.image } title={ nameOf( photo ) } />
                                </SortableGridItem>
                            ) }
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
                    { name : 'cols / gap / …' , text : t.props.rest , type : 'Grid' } ,
                ] }
            />

        </div>
    ) ;
} ;

SortableGridDemo.displayName = 'SortableGridDemo' ;

export default SortableGridDemo ;
