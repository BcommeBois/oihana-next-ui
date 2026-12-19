'use client' ;

import { useState } from 'react' ;

import { MdArchive , MdLock , MdStar } from 'react-icons/md' ;

import Button    from '@/components/Button' ;
import Container from '@/display/Container' ;

import { startDrag } from '@/helpers/drag/dragPayload' ;

import useDropTarget from '@/hooks/useDropTarget' ;

import useI18n from '@/contexts/locale/useI18n' ;

import cn from '@/themes/helpers/cn' ;

/**
 * The MIME type the demo's cards carry.
 *
 * @type {string}
 */
const CARDS_TYPE = 'application/x-oihana-demo-cards' ;

/**
 * The cards, and the boxes they can go to.
 */
const CARDS = Object.freeze( [ 'amber' , 'cobalt' , 'jade' , 'ochre' , 'scarlet' ] ) ;

const BOXES = Object.freeze(
[
    { id : 'archive'   , icon : MdArchive } ,
    { id : 'favorites' , icon : MdStar } ,
    { id : 'locked'    , icon : MdLock , disabled : true } ,
] ) ;

/**
 * Where each card sits at the start : nowhere.
 */
const START = Object.freeze( Object.fromEntries( CARDS.map( card => [ card , null ] ) ) ) ;

/**
 * A box the cards are dropped into.
 *
 * @param {Object}   props
 * @param {Object}   props.box     - `{ id , icon , disabled }`.
 * @param {string[]} props.cards   - The cards in it.
 * @param {Function} props.onDrop  - `( ids ) => void`.
 * @param {Object}   props.t       - The demo's words.
 */
const Box = ( { box , cards , onDrop , t } ) =>
{
    const { over , dropProps } = useDropTarget( { type : CARDS_TYPE , onDrop , disabled : box.disabled , accept : id => CARDS.includes( id ) } ) ;

    const Icon = box.icon ;

    return (
        <div
            className = { cn(
                'flex min-h-32 flex-col gap-2 rounded-box border-2 border-dashed p-3 transition-colors' ,
                over ? 'border-primary bg-primary/10' : 'border-base-300 bg-base-100' ,
                box.disabled && 'opacity-60' ,
            ) }
            { ...dropProps }
        >
            <span className="flex items-center gap-2 text-sm font-semibold">
                <Icon aria-hidden />
                { t.boxes?.[ box.id ] ?? box.id }
            </span>
            { cards.length === 0
                ? <span className="text-xs text-base-content/50">{ box.disabled ? t.locked : t.empty }</span>
                : cards.map( card => <span className="badge badge-soft" key={ card }>{ t.items?.[ card ] ?? card }</span> ) }
        </div>
    ) ;
} ;

/**
 * DropTarget demo : cards dragged to three boxes, one of them locked.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.media.dropTarget'] - The demo's locale.
 */
const DropTargetDemo = ( { path = 'demo.media.dropTarget' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ places , setPlaces ] = useState( START ) ;

    const put = boxId => ids => setPlaces( previous => ( { ...previous , ...Object.fromEntries( ids.map( id => [ id , boxId ] ) ) } ) ) ;

    const loose = CARDS.filter( card => !places[ card ] ) ;

    return (
        <Container className="flex flex-col gap-4 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm opacity-70">{ t.description }</p>

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm">{ t.cards }</span>
                { loose.map( card => (
                    <button
                        draggable
                        className   = "badge badge-lg cursor-grab badge-primary"
                        key         = { card }
                        onDragStart = { event => startDrag( event , CARDS_TYPE , card ) }
                        type        = "button"
                    >
                        { t.items?.[ card ] ?? card }
                    </button>
                ) ) }
                <Button onClick={ () => setPlaces( START ) } size="xs" style="soft">{ t.reset }</Button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                { BOXES.map( box => (
                    <Box
                        box    = { box }
                        cards  = { CARDS.filter( card => places[ card ] === box.id ) }
                        key    = { box.id }
                        onDrop = { put( box.id ) }
                        t      = { t }
                    />
                ) ) }
            </div>

        </Container>
    ) ;
} ;

DropTargetDemo.displayName = 'DropTargetDemo' ;

export default DropTargetDemo ;
