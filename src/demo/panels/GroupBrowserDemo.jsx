'use client' ;

/**
 * GroupBrowserDemo — the aisles of a shop : in a page, with a search that crosses
 * them all, then in a dialog, with boxes to tick.
 *
 * Narrow the window under `md` : the list comes first, a group takes its place.
 *
 * @module demo/panels/GroupBrowserDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import
{
    MdEco               as VegetableIcon ,
    MdEmojiFoodBeverage as TeaIcon ,
    MdLocalBar          as JuiceIcon ,
    MdLocalFlorist      as SpiceIcon ,
    MdPieChart          as CheeseIcon ,
    MdRiceBowl          as CerealIcon ,
    MdSpa               as FruitIcon ,
    MdWaterDrop         as WaterIcon ,
}
from 'react-icons/md' ;

import Badge            from '@/components/Badge' ;
import Button           from '@/components/Button' ;
import Checkbox         from '@/components/checkboxes/Checkbox' ;
import InputSearch      from '@/components/inputs/InputSearch' ;
import GroupBrowser , { END , START } from '@/components/panels/GroupBrowser' ;
import Modal            from '@/components/modals/Modal' ;
import ModalFooter      from '@/components/modals/ModalFooter' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import useModal         from '@/components/modals/hooks/useModal' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard from '@/demo/ExampleCard' ;

import rankMatches from '@/helpers/search/rankMatches' ;

const AISLES =
[
    { id : 'fresh'   , groups : [ [ 'fruits' , FruitIcon ] , [ 'vegetables' , VegetableIcon ] , [ 'cheeses' , CheeseIcon ] ] } ,
    { id : 'grocery' , groups : [ [ 'cereals' , CerealIcon ] , [ 'spices' , SpiceIcon ] ] } ,
    { id : 'drinks'  , groups : [ [ 'juices' , JuiceIcon ] , [ 'teas' , TeaIcon ] , [ 'waters' , WaterIcon ] ] } ,
] ;

const ROW = 'flex min-h-11 items-center px-4 py-2 text-sm' ;

/**
 * The products of one group, under its name.
 */
const Products = ( { children , title } ) =>
(
    <section className="mb-6 last:mb-0">
        <h3 className="mb-2 font-semibold">{ title }</h3>
        <div className="divide-y divide-base-300 rounded-box bg-base-100">{ children }</div>
    </section>
) ;

Products.displayName = 'Products' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.panels.groupBrowser'] - Dot notation path to the demo locale.
 */
const GroupBrowserDemo = ( { path = 'demo.panels.groupBrowser' } ) =>
{
    const { description , dialog , groups , page , sections } = useI18n( path ) ;

    const [ align  , setAlign  ] = useState( START ) ;
    const [ basket , setBasket ] = useState( () => new Set() ) ;
    const [ group  , setGroup  ] = useState( null ) ;
    const [ query  , setQuery  ] = useState( '' ) ;

    const { close , modalRef , open } = useModal() ;

    /** The aisles, each group with its count. */
    const aisles = countOf => AISLES.map( ( { groups : items , id } ) =>
    ( {
        id ,
        label  : sections[ id ] ,
        groups : items.map( ( [ key , icon ] ) => ( { count : countOf( key ) , icon , id : key , label : groups[ key ].label } ) ) ,
    } ) ) ;

    const searching = query.trim() !== '' ;

    const found = key => rankMatches( groups[ key ].items.map( label => ( { label } ) ) , query ).map( ( { label } ) => label ) ;

    const keyOf = ( id , item ) => `${ id }/${ item }` ;

    const chosenIn = id => groups[ id ].items.filter( item => basket.has( keyOf( id , item ) ) ).length ;

    const toggle = key => setBasket( before =>
    {
        const next = new Set( before ) ;

        if ( !next.delete( key ) )
        {
            next.add( key ) ;
        }

        return next ;
    } ) ;

    const showGroup = id =>
    (
        <Products key={ id } title={ groups[ id ].label }>
            { found( id ).map( item => <p className={ ROW } key={ item }>{ item }</p> ) }
            { groups[ id ].items.length === 0 && <p className={ `${ ROW } text-base-content/70` }>{ page.empty }</p> }
        </Products>
    ) ;

    const showFound = () =>
    {
        const matching = Object.keys( groups ).filter( id => found( id ).length > 0 ) ;

        return matching.length > 0 ? matching.map( showGroup ) : <p className="py-8 text-center text-sm text-base-content/70">{ page.nothing }</p> ;
    } ;

    return (
        <Container className="flex flex-col gap-6" maxWidth="max-w-6xl">

            <p className="text-sm text-base-content/70">{ description }</p>

            <ExampleCard text={ page.text } title={ page.title }>

                <div className="flex flex-wrap items-center gap-3">
                    <SegmentedControl
                        ariaLabel = { page.side }
                        items     = { [ { key : START , label : page.left } , { key : END , label : page.right } ] }
                        onChange  = { setAlign }
                        value     = { align }
                    />
                    <Badge>{ format( page.chosen , group ?? 'null' ) }</Badge>
                </div>

                <InputSearch onChange={ setQuery } placeholder={ page.search } value={ query } />

                <GroupBrowser
                    align     = { align }
                    label     = { page.label }
                    onChange  = { id => { setGroup( id ) ; setQuery( '' ) ; } }
                    searching = { searching }
                    sections  = { aisles( id => found( id ).length ) }
                    stickyTop = "5rem" // Under the bar of the page.
                    value     = { group }
                >
                    { id => ( id ? showGroup( id ) : showFound() ) }
                </GroupBrowser>

            </ExampleCard>

            <ExampleCard text={ dialog.text } title={ dialog.title }>
                <div><Button color="primary" onClick={ open }>{ dialog.open }</Button></div>
            </ExampleCard>

            <Modal
                fullScreenBreakpoint = "md"
                maxWidth             = "max-w-3xl"
                ref                  = { modalRef }
                title                = { dialog.header }
                footerNode           = {
                    <ModalFooter
                        agree   = { dialog.close }
                        onAgree = { close }
                        status  = { format( dialog.status , basket.size ) }
                    />
                }
            >
                <div className="h-full md:h-[60dvh]">
                    <GroupBrowser fill label={ page.label } sections={ aisles( id => `${ chosenIn( id ) }/${ groups[ id ].items.length }` ) }>
                        { id => (
                            <Products title={ groups[ id ].label }>
                                { groups[ id ].items.map( item => (
                                    <div className={ ROW } key={ item }>
                                        <Checkbox checked={ basket.has( keyOf( id , item ) ) } label={ item } onChange={ () => toggle( keyOf( id , item ) ) } size="sm" />
                                    </div>
                                ) ) }
                                { groups[ id ].items.length === 0 && <p className={ `${ ROW } text-base-content/70` }>{ page.empty }</p> }
                            </Products>
                        ) }
                    </GroupBrowser>
                </div>
            </Modal>

        </Container>
    ) ;
} ;

GroupBrowserDemo.displayName = 'GroupBrowserDemo' ;

export default GroupBrowserDemo ;
