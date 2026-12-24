'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Layout , { FLEX , GRID , MASONRY , NONE } from '@/components/layouts/Layout' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import Box           from './Box' ;
import numberedBoxes from './numberedBoxes' ;

const CARDS = [ 1 , 2 , 3 ] ;

const COLUMNS = 'grid grid-cols-1 gap-6 lg:grid-cols-2' ;

const FRAME = 'bg-base-300 rounded-lg p-4' ;

/**
 * The heights of the boxes of a mosaic.
 */
const HEIGHTS = [ 60 , 110 , 70 , 90 , 65 , 140 , 80 , 75 , 100 ] ;

const boxes = count => HEIGHTS.slice( 0 , count ).map( ( height , index ) => <Box height={ height } key={ height }>{ index + 1 }</Box> ) ;

/**
 * Demo of `Layout`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.layout'] - Dot notation path to the demo locale.
 */
const LayoutDemo = ( { path = 'demo.layouts.layout' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.modes.title }>
                <div className={ COLUMNS }>
                    <Sample title={ t.modes.flex }>
                        <Layout className={ FRAME } display={ FLEX } gap={ 3 }>{ numberedBoxes( 4 ) }</Layout>
                    </Sample>
                    <Sample title={ t.modes.grid }>
                        <Layout className={ FRAME } cols={ 3 } display={ GRID } gap={ 3 }>{ numberedBoxes( 6 ) }</Layout>
                    </Sample>
                    <Sample title={ t.modes.masonry }>
                        <Layout className={ FRAME } columns={ 3 } display={ MASONRY } gap={ 3 }>{ boxes( 6 ) }</Layout>
                    </Sample>
                    <Sample title={ t.modes.none }>
                        <Layout className={ FRAME } display={ NONE }>
                            <div className="space-y-2">{ numberedBoxes( 3 ) }</div>
                        </Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.flex.title }>
                <div className={ COLUMNS }>
                    <Sample title={ t.flex.wrap }>
                        <Layout className={ FRAME } gap={ 2 } wrap>{ numberedBoxes( 6 , 'min-w-24' ) }</Layout>
                    </Sample>
                    <Sample title={ t.flex.column }>
                        <Layout className={ FRAME } direction="col" gap={ 2 }>{ numberedBoxes( 3 ) }</Layout>
                    </Sample>
                    <Sample title={ t.flex.center }>
                        <Layout alignItems="center" className={ `${ FRAME } min-h-32` } gap={ 3 } justifyContent="center">{ numberedBoxes( 3 ) }</Layout>
                    </Sample>
                    <Sample title={ t.flex.between }>
                        <Layout className={ FRAME } gap={ 2 } justifyContent="between">{ numberedBoxes( 3 ) }</Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.grid.title }>
                <div className={ COLUMNS }>
                    <Sample title={ t.grid.two }>
                        <Layout className={ FRAME } cols={ 2 } display={ GRID } gap={ 3 }>{ numberedBoxes( 4 ) }</Layout>
                    </Sample>
                    <Sample title={ t.grid.four }>
                        <Layout className={ FRAME } cols={ 4 } display={ GRID } gap={ 2 }>{ numberedBoxes( 8 ) }</Layout>
                    </Sample>
                    <Sample title={ t.grid.rows }>
                        <Layout className={ FRAME } cols={ 3 } display={ GRID } gap={ 3 } rows={ 2 }>{ numberedBoxes( 6 ) }</Layout>
                    </Sample>
                    <Sample title={ t.grid.center }>
                        <Layout className={ `${ FRAME } min-h-32` } cols={ 2 } display={ GRID } gap={ 3 } placeItems="center">
                            { numberedBoxes( 4 , 'flex size-20 items-center justify-center' ) }
                        </Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.masonry.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.masonry.fixed }>
                        <Layout className={ FRAME } columns={ 3 } display={ MASONRY } gap={ 3 }>{ boxes( 9 ) }</Layout>
                    </Sample>
                    <Sample title={ t.masonry.responsive }>
                        <Layout className={ FRAME } columns={ { xs : 1 , sm : 2 , lg : 3 , xl : 4 } } display={ MASONRY } gap={ 4 }>{ boxes( 8 ) }</Layout>
                    </Sample>
                    <Sample title={ t.masonry.column }>
                        <Layout className={ FRAME } columnClassName="bg-base-200 rounded-lg p-2" columns={ { xs : 1 , md : 2 , xl : 3 } } display={ MASONRY } gap={ 4 }>{ boxes( 6 ) }</Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.compare.title }>
                <div className={ COLUMNS }>
                    <Sample title={ t.compare.grid }>
                        <Layout className={ FRAME } cols={ 2 } display={ GRID } gap={ 3 }>{ boxes( 4 ) }</Layout>
                    </Sample>
                    <Sample title={ t.compare.masonry }>
                        <Layout className={ FRAME } columns={ 2 } display={ MASONRY } gap={ 3 }>{ boxes( 4 ) }</Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.responsive.text } title={ t.responsive.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.responsive.grid }>
                        <Layout className={ FRAME } cols={ { xs : 1 , sm : 2 , lg : 3 , xl : 4 } } display={ GRID } gap={ { xs : 2 , md : 3 , xl : 4 } }>{ numberedBoxes( 8 ) }</Layout>
                    </Sample>
                    <Sample title={ t.responsive.direction }>
                        <Layout className={ FRAME } direction={ { xs : 'col' , md : 'row' } } gap={ { xs : 2 , md : 4 } }>{ numberedBoxes( 3 , 'flex-1' ) }</Layout>
                    </Sample>
                    <Sample title={ t.responsive.space }>
                        <Layout
                            className = "rounded-lg bg-base-300"
                            cols      = { { xs : 2 , lg : 3 } }
                            display   = { GRID }
                            gap       = { { xs : 1 , md : 3 , lg : 6 } }
                            padding   = { { xs : 2 , md : 4 , lg : 8 } }
                        >
                            { numberedBoxes( 6 ) }
                        </Layout>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.pages.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.pages.page }>
                        <Layout
                            as        = "section"
                            className = "rounded-lg border-2 border-dashed border-primary/30 bg-linear-to-br from-primary/10 to-secondary/10"
                            cols      = { 4 }
                            display   = { GRID }
                            gap       = { 4 }
                            padding   = { 6 }
                        >
                            <Box className="col-span-4 border-info bg-info/20">{ t.pages.header }</Box>
                            <Box className="col-span-1 border-warning bg-warning/20">{ t.pages.aside }</Box>
                            <Box className="col-span-3 border-success bg-success/20 py-12">{ t.pages.main }</Box>
                            <Box className="col-span-4 border-info bg-info/20">{ t.pages.footer }</Box>
                        </Layout>
                    </Sample>
                    <Sample title={ t.pages.cards }>
                        <Layout className="*:rounded-lg *:bg-base-300 *:p-4 *:shadow" cols={ { xs : 1 , sm : 2 , md : 3 } } display={ GRID } gap={ 4 }>
                            { CARDS.map( number => (
                                <div className="card" key={ number }>
                                    <h4 className="font-bold">{ format( t.pages.card , number ) }</h4>
                                    <p className="text-sm opacity-70">{ t.pages.cardText }</p>
                                </div>
                            ) ) }
                        </Layout>
                    </Sample>
                    <Sample title={ t.pages.auto }>
                        <Layout autoCols="minmax(200px, 1fr)" className={ `${ FRAME } overflow-x-auto` } display={ GRID } flow="col" gap={ 3 }>{ numberedBoxes( 5 ) }</Layout>
                    </Sample>
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

LayoutDemo.displayName = 'LayoutDemo' ;

export default LayoutDemo ;
