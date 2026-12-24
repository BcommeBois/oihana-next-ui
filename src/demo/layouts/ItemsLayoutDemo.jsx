'use client' ;

/**
 * ItemsLayoutDemo — one collection, three readings, and the card that goes
 * with them.
 *
 * Switch the display : the same items become a list of rows, a grid of cards
 * or a masonry, and `LinkCard` changes shape with them — the thumbnail moves
 * from the left of a row to the top of a card. The last item is
 * `navigable={ false }` : it is shown, it is not opened.
 *
 * @module demo/layouts/ItemsLayoutDemo
 */

import { useState } from 'react' ;

import Button          from '@/components/Button' ;
import DisplayDropDown from '@/components/dropDowns/DisplayDropDown' ;
import ItemsLayout     from '@/components/layouts/ItemsLayout' ;
import LinkCard        from '@/components/links/LinkCard' ;

import Container from '@/display/Container' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * Dot notation path to the demo locale.
 * @type {string}
 */
const PATH = 'demo.layouts.itemsLayout' ;

/**
 * The collection — an imaginary gallery.
 * @type {Object[]}
 */
const ITEMS =
[
    { id : 'aurora'   , accent : '#6366f1' , seed : 401 } ,
    { id : 'dune'     , accent : '#f59e0b' , seed : 402 } ,
    { id : 'alley'    , accent : '#0ea5e9' , seed : 403 } ,
    { id : 'bridge'   , accent : '#64748b' , seed : 404 } ,
    { id : 'forest'   , accent : '#22c55e' , seed : 405 } ,
    { id : 'beacon'   , locked : true      , seed : 406 } ,
] ;

/**
 * One item of the gallery.
 *
 * It receives its value under `item`, and everything `ItemsLayout` hands every
 * row : the display, the motion, the action, the loading hints.
 *
 * @param {Object} props
 * @param {Object} props.item
 * @param {string} [props.path='demo.layouts.itemsLayout'] - Dot notation path to the demo locale.
 */
const GalleryCard = ( { item , path = PATH , ...rest } ) =>
{
    const t = useI18n( path ) ;

    return (
        <LinkCard
            { ...rest }
            accentColor = { item.accent }
            after       = {
                <span className="text-xs text-base-content/50">
                    { item.locked ? t.locked : '1920 × 1080' }
                </span>
            }
            href        = { `/components/layout#${ item.id }` }
            imageUrl    = { `https://picsum.photos/480/360?random=${ item.seed }` }
            navigable   = { !item.locked }
            title       = { t.items[ item.id ] }
        />
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.itemsLayout'] - Dot notation path to the demo locale.
 */
const ItemsLayoutDemo = ( { path = PATH } ) =>
{
    const t = useI18n( path ) ;

    const [ display , setDisplay ] = useState( 'grid' ) ;
    const [ items , setItems ]     = useState( ITEMS ) ;

    const remove = item => setItems( current => current.filter( entry => entry.id !== item.id ) ) ;

    return (
        <Container className="flex flex-col gap-6 rounded-box bg-base-200/60 p-8" maxWidth="max-w-5xl">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-bold"><RichText>{ t.title }</RichText></h3>
                    <p className="text-sm text-base-content/60"><RichText>{ t.text }</RichText></p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="badge badge-neutral font-mono text-xs">{ display }</span>
                    <DisplayDropDown autoPosition value={ display } onChange={ setDisplay } />
                </div>

            </div>

            <ItemsLayout
                ItemComponent = { GalleryCard }
                columns       = { { xs : 1 , md : 2 , xl : 3 } }
                display       = { display }
                gap           = { 3 }
                items         = { items }
                onRemove      = { remove }
            />

            { items.length < ITEMS.length &&
                <Button className="self-start" onClick={ () => setItems( ITEMS ) } size="sm" style="outline">
                    { t.restore }
                </Button>
            }

            <p className="text-xs text-base-content/60"><RichText>{ t.note }</RichText></p>

        </Container>
    ) ;
} ;

export default ItemsLayoutDemo ;
