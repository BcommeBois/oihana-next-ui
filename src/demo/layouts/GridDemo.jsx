'use client' ;

import Grid     from '@/components/layouts/Grid' ;
import GridItem from '@/components/layouts/GridItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import Box           from './Box' ;
import numberedBoxes from './numberedBoxes' ;

const COLUMNS = 'grid grid-cols-1 gap-6 lg:grid-cols-2' ;

const FRAME = 'bg-base-300 rounded-lg p-4' ;

const SHADOWS = [ 'sm' , 'md' , 'lg' , 'xl' ] ;

const SQUARE = 'flex size-16 items-center justify-center' ;

/**
 * Demo of `Grid`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.grid'] - Dot notation path to the demo locale.
 */
const GridDemo = ( { path = 'demo.layouts.grid' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard title={ t.cols }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title="`cols={ 2 }`">
                        <Grid className={ FRAME } cols={ 2 } gap={ 3 }>{ numberedBoxes( 4 ) }</Grid>
                    </Sample>
                    <Sample title="`cols={ 3 }`">
                        <Grid className={ FRAME } cols={ 3 } gap={ 3 }>{ numberedBoxes( 6 ) }</Grid>
                    </Sample>
                    <Sample title="`cols={ 4 }`">
                        <Grid className={ FRAME } cols={ 4 } gap={ 3 }>{ numberedBoxes( 8 ) }</Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.rows }>
                <div className={ COLUMNS }>
                    <Sample title="`rows={ 2 } cols={ 2 }`">
                        <Grid className={ FRAME } cols={ 2 } gap={ 3 } rows={ 2 }>{ numberedBoxes( 4 ) }</Grid>
                    </Sample>
                    <Sample title="`rows={ 3 } cols={ 3 }`">
                        <Grid className={ FRAME } cols={ 3 } gap={ 2 } rows={ 3 }>{ numberedBoxes( 9 ) }</Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.flow }>
                <div className={ COLUMNS }>
                    <Sample title={ t.flowRow }>
                        <Grid className={ FRAME } cols={ 3 } gap={ 2 }>{ numberedBoxes( 5 ) }</Grid>
                    </Sample>
                    <Sample title={ t.flowCol }>
                        <Grid className={ FRAME } flow="col" gap={ 2 } rows={ 3 }>{ numberedBoxes( 5 ) }</Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.align }>
                <div className={ COLUMNS }>
                    <Sample title='`placeItems="center"`'>
                        <Grid className={ `${ FRAME } min-h-48` } cols={ 2 } gap={ 3 } placeItems="center">{ numberedBoxes( 4 , SQUARE ) }</Grid>
                    </Sample>
                    <Sample title='`alignItems="stretch"`'>
                        <Grid alignItems="stretch" className={ FRAME } cols={ 2 } gap={ 3 }>
                            <Box className="flex items-center justify-center">1</Box>
                            <Box className="flex items-center justify-center py-12">2</Box>
                            <Box className="flex items-center justify-center">3</Box>
                            <Box className="flex items-center justify-center">4</Box>
                        </Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.gap }>
                <div className={ COLUMNS }>
                    <Sample title={ t.none }>
                        <Grid className={ FRAME } cols={ 3 }>{ numberedBoxes( 6 ) }</Grid>
                    </Sample>
                    <Sample title="`gap={ 6 }`">
                        <Grid className={ FRAME } cols={ 3 } gap={ 6 }>{ numberedBoxes( 6 ) }</Grid>
                    </Sample>
                    <Sample title="`gapX={ 6 } gapY={ 2 }`">
                        <Grid className={ FRAME } cols={ 3 } gapX={ 6 } gapY={ 2 }>{ numberedBoxes( 6 ) }</Grid>
                    </Sample>
                    <Sample title="`gap={ 4 } padding={ 6 }`">
                        <Grid className="rounded-lg bg-base-300" cols={ 2 } gap={ 4 } padding={ 6 } placeItems="center">{ numberedBoxes( 4 , SQUARE ) }</Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.surface }>
                <div className={ COLUMNS }>
                    <Sample title="`shadow`">
                        <Grid className="rounded-lg bg-base-300" cols={ 4 } gap={ 4 } padding={ 6 }>
                            { SHADOWS.map( shadow => (
                                <Grid className="h-20 rounded-lg bg-base-100 font-mono text-sm" key={ shadow } placeItems="center" shadow={ shadow }>{ shadow }</Grid>
                            ) ) }
                        </Grid>
                    </Sample>
                    <Sample title={ t.hover }>
                        <Grid className="rounded-lg bg-base-300" cols={ 2 } gap={ 4 } padding={ 6 }>
                            <Grid className="h-20 rounded-lg bg-base-100 text-center text-xs transition-shadow" placeItems="center" shadow={ { value : 'sm' , hover : '2xl' } }>{ t.over }</Grid>
                        </Grid>
                    </Sample>
                    <Sample title='`backgroundPattern="circuit-board"`'>
                        <Grid backgroundPattern="circuit-board" className="rounded-lg bg-base-100" cols={ 2 } gap={ 4 } padding={ 6 }>{ numberedBoxes( 2 ) }</Grid>
                    </Sample>
                    <Sample title={ t.both }>
                        <Grid backgroundPattern={ { pattern : 'hexagons' , baseColor : 'secondary' } } className="rounded-lg bg-base-100" cols={ 2 } gap={ 4 } padding={ 6 } shadow="xl">{ numberedBoxes( 2 ) }</Grid>
                    </Sample>
                </div>
            </ExampleCard>

            <ExampleCard title={ t.as }>
                <Grid
                    as        = "article"
                    className = "rounded-lg border-2 border-dashed border-accent/30 bg-linear-to-br from-accent/10 to-info/10"
                    cols      = { 3 }
                    gap       = { 4 }
                    padding   = { 6 }
                >
                    <GridItem><Box className="border-info bg-info/20">{ t.header }</Box></GridItem>
                    <GridItem colSpan={ 2 }><Box className="border-accent bg-accent/20">{ t.main }</Box></GridItem>
                    <GridItem><Box className="border-warning bg-warning/20">{ t.aside }</Box></GridItem>
                    <GridItem colSpan={ 2 }><Box className="border-success bg-success/20">{ t.article }</Box></GridItem>
                    <GridItem colSpan="full"><Box className="border-info bg-info/20">{ t.footer }</Box></GridItem>
                </Grid>
            </ExampleCard>

        </div>
    ) ;
} ;

GridDemo.displayName = 'GridDemo' ;

export default GridDemo ;
