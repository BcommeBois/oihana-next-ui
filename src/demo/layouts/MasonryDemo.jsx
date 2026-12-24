'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Masonry from '@/components/layouts/Masonry' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import Box from './Box' ;

const COLUMNS = 'grid grid-cols-1 gap-6 lg:grid-cols-2' ;

const FRAME = 'bg-base-300 rounded-lg p-4' ;

/**
 * The heights of the boxes. In `UNEVEN`, one out of three is tall : dealing in turn spreads them badly.
 */
const HEIGHTS = [ 120 , 180 , 90 , 150 , 100 , 200 , 130 , 160 , 110 , 140 , 170 , 95 ] ;
const UNEVEN  = [ 260 , 80 , 110 , 240 , 90 , 120 , 280 , 70 , 100 , 250 , 105 , 95 ] ;

const PHOTO_HEIGHTS = [ 300 , 500 , 400 , 350 , 450 , 300 , 400 , 350 ] ;

const PHOTOS = PHOTO_HEIGHTS.map( ( height , index ) => ( { height , id : index + 1 } ) ) ;

const boxes = heights => heights.map( ( height , index ) => <Box height={ height } key={ height }>{ index + 1 }</Box> ) ;

/**
 * Demo of `Masonry`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.masonry'] - Dot notation path to the demo locale.
 */
const MasonryDemo = ( { path = 'demo.layouts.masonry' } ) =>
{
    const t = useI18n( path ) ;

    const few = boxes( HEIGHTS.slice( 0 , 6 ) ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.photos.title }>
                <Masonry columns={ { xs : 2 , md : 3 , lg : 4 } } gap={ 4 }>
                    { PHOTOS.map( ( { height , id } ) => (
                        // `block` : daisyUI lays out in a row every figure inside a card, and the example is one.
                        <figure className="block overflow-hidden rounded-box bg-base-300 shadow-md" key={ id }>
                            <img alt="" className="h-auto w-full object-cover" src={ `https://picsum.photos/seed/${ id }/400/${ height }` } />
                            <figcaption className="p-3 text-sm font-semibold">{ format( t.photos.photo , id ) }</figcaption>
                        </figure>
                    ) ) }
                </Masonry>
            </ExampleCard>

            <ExampleCard title={ t.cards.title }>
                <Masonry columns={ { xs : 1 , sm : 2 , lg : 3 } } gap={ 4 }>
                    { t.cards.texts.map( ( text , index ) => (
                        <div className="card bg-base-300 shadow-md" key={ text }>
                            <div className="card-body">
                                <h3 className="card-title">{ format( t.cards.card , index + 1 ) }</h3>
                                <p>{ text }</p>
                            </div>
                        </div>
                    ) ) }
                </Masonry>
            </ExampleCard>

            <ExampleCard text={ t.balanced.text } title={ t.balanced.title }>
                <div className={ COLUMNS }>
                    <Sample title={ t.balanced.turn }>
                        <Masonry className={ FRAME } columns={ 3 } gap={ 3 }>{ boxes( UNEVEN ) }</Masonry>
                    </Sample>
                    <Sample title="`itemHeights`">
                        <Masonry className={ FRAME } columns={ 3 } gap={ 3 } itemHeights={ UNEVEN }>{ boxes( UNEVEN ) }</Masonry>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.columns.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title="`columns={ 2 }`">
                        <Masonry className={ FRAME } columns={ 2 } gap={ 3 }>{ few }</Masonry>
                    </Sample>
                    <Sample title="`columns={ 3 }`">
                        <Masonry className={ FRAME } columns={ 3 } gap={ 3 }>{ boxes( HEIGHTS.slice( 0 , 9 ) ) }</Masonry>
                    </Sample>
                    <Sample title="`columns={ 4 }`">
                        <Masonry className={ FRAME } columns={ 4 } gap={ 2 }>{ boxes( HEIGHTS.slice( 0 , 8 ) ) }</Masonry>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.responsive.text } title={ t.responsive.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title="`columns={ { xs : 1 , sm : 2 , md : 3 , xl : 4 } }`">
                        <Masonry className={ FRAME } columns={ { xs : 1 , sm : 2 , md : 3 , xl : 4 } } gap={ 3 }>{ boxes( HEIGHTS ) }</Masonry>
                    </Sample>
                    <Sample title="`columns={ { xs : 2 , md : 3 , xxl : 4 } } gap={ { xs : 2 , md : 4 } }`">
                        <Masonry className={ FRAME } columns={ { xs : 2 , md : 3 , xxl : 4 } } gap={ { xs : 2 , md : 4 } }>{ boxes( HEIGHTS.slice( 0 , 8 ) ) }</Masonry>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.gap.title }>
                <div className={ COLUMNS }>
                    <Sample title="`gap={ 1 }`">
                        <Masonry className={ FRAME } columns={ 3 } gap={ 1 }>{ few }</Masonry>
                    </Sample>
                    <Sample title="`gap={ 6 }`">
                        <Masonry className={ FRAME } columns={ 3 } gap={ 6 }>{ few }</Masonry>
                    </Sample>
                    <Sample title="`gapX={ 6 } gapY={ 2 }`">
                        <Masonry className={ FRAME } columns={ 3 } gapX={ 6 } gapY={ 2 }>{ few }</Masonry>
                    </Sample>
                    <Sample title="`gap={ { xs : 1 , sm : 2 , md : 4 , lg : 6 } }`">
                        <Masonry className={ FRAME } columns={ { xs : 2 , md : 3 } } gap={ { xs : 1 , sm : 2 , md : 4 , lg : 6 } }>{ few }</Masonry>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.column.title }>
                <Masonry className={ FRAME } columnClassName="bg-base-100 rounded-lg p-3 shadow-sm" columns={ 3 } gap={ 4 }>{ few }</Masonry>
            </ExampleCard>

        </div>
    ) ;
} ;

MasonryDemo.displayName = 'MasonryDemo' ;

export default MasonryDemo ;
