'use client' ;

import Card     from '@/components/Card' ;
import Grid     from '@/components/layouts/Grid' ;
import GridItem from '@/components/layouts/GridItem' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import cn from '@/themes/helpers/cn' ;

import Box from './Box' ;

const FRAME = 'bg-base-300 rounded-lg p-4' ;

const TILE = 'bg-base-100 rounded-lg p-4' ;

const PROPS =
[
    { id : 'alignSelf'   , name : 'alignSelf'   , type : 'string | object' } ,
    { id : 'as'          , name : 'as'          , type : 'ElementType' } ,
    { id : 'colSpan'     , name : 'colSpan'     , type : '1–12 | full | auto | object' } ,
    { id : 'colStart'    , name : 'colStart'    , type : '1–13 | auto | object' } ,
    { id : 'container'   , name : 'container'   , type : 'boolean' } ,
    { id : 'justifySelf' , name : 'justifySelf' , type : 'string | object' } ,
    { id : 'placeSelf'   , name : 'placeSelf'   , type : 'string | object' } ,
    { id : 'rowSpan'     , name : 'rowSpan'     , type : '1–6 | full | auto | object' } ,
    { id : 'rowStart'    , name : 'rowStart'    , type : '1–7 | auto | object' } ,
    { id : 'spacing'     , name : 'padding* / margin*' , type : 'number | string | object' } ,
    { id : 'size'        , name : 'width / height / min* / max* / size' , type : 'number | string | object' } ,
    { id : 'color'       , name : 'backgroundColor / borderColor / borderRadius' , type : 'string' } ,
    { id : 'pattern'     , name : 'backgroundPattern' , type : 'string | object' } ,
    { id : 'shadow'      , name : 'shadow'      , type : 'string | true | object' } ,
    { id : 'stack'       , name : 'overflow / position / zIndex' , type : 'string | number' } ,
] ;

/**
 * A box centred in its cell.
 */
const Cell = ( { className , ...props } ) => <Box className={ cn( 'flex items-center justify-center' , className ) } { ...props } /> ;

/**
 * The same six cells : `flow` alone changes.
 */
const HoleGrid = ( { flow } ) => (
    <Grid className={ FRAME } cols={ 3 } flow={ flow } gap={ 3 }>
        <GridItem colSpan={ 2 }><Cell>1</Cell></GridItem>
        <GridItem><Cell>2</Cell></GridItem>
        <GridItem colSpan={ 3 }><Cell>3</Cell></GridItem>
        <GridItem colSpan={ 2 }><Cell>4</Cell></GridItem>
        <GridItem colSpan={ 2 }><Cell>5</Cell></GridItem>
        <GridItem><Cell className="border-success bg-success/30">6</Cell></GridItem>
    </Grid>
) ;

/**
 * Demo of `GridItem`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.gridItem'] - Dot notation path to the demo locale.
 */
const GridItemDemo = ( { path = 'demo.layouts.gridItem' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-8">

            <ExampleCard text={ t.spans.text } title={ t.spans.title }>
                <Grid className={ FRAME } cols={ 4 } gap={ 3 }>
                    <GridItem colSpan={ 2 } rowSpan={ 2 }><Cell className="h-full">colSpan 2<br />rowSpan 2</Cell></GridItem>
                    <GridItem colSpan={ 2 }><Cell>colSpan 2</Cell></GridItem>
                    <GridItem><Cell>1</Cell></GridItem>
                    <GridItem><Cell>1</Cell></GridItem>
                    <GridItem colSpan="full"><Cell className="border-accent bg-accent/20">colSpan full</Cell></GridItem>
                </Grid>
            </ExampleCard>

            <ExampleCard text={ t.place.text } title={ t.place.title }>
                <div className="grid grid-cols-1 gap-6">
                    <Sample title={ t.place.sidebar }>
                        <Grid className={ FRAME } cols={ 12 } gap={ 3 }>
                            <GridItem colSpan={ 9 }><Cell>{ t.place.main }</Cell></GridItem>
                            <GridItem colSpan={ 3 } colStart={ 10 }><Cell className="border-info bg-info/20">{ t.place.aside }</Cell></GridItem>
                        </Grid>
                    </Sample>
                    <Sample title={ t.place.overlap }>
                        <Grid className={ FRAME } cols={ 4 } gap={ 3 } rows={ 2 }>
                            <GridItem colSpan={ 3 } colStart={ 1 } rowSpan={ 2 } rowStart={ 1 }><Cell className="h-full">1</Cell></GridItem>
                            <GridItem className="translate-y-2" colSpan={ 2 } colStart={ 3 } rowStart={ 2 } zIndex={ 10 }><Cell className="border-warning bg-warning/30 shadow-lg">2</Cell></GridItem>
                        </Grid>
                    </Sample>
                </div>
                <div className="alert alert-warning" role="note">
                    <span><RichText>{ t.place.note }</RichText></span>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.responsive.text } title={ t.responsive.title }>
                <Grid className={ FRAME } cols={ { xs : 1 , sm : 2 , lg : 4 } } gap={ 3 }>
                    <GridItem colSpan={ { xs : 1 , sm : 2 } } rowSpan={ { lg : 2 } }>
                        <Cell className="h-full border-secondary bg-secondary/20">colSpan { '{ xs : 1 , sm : 2 }' }<br />rowSpan { '{ lg : 2 }' }</Cell>
                    </GridItem>
                    <GridItem colSpan={ { lg : 2 } }><Cell>colSpan { '{ lg : 2 }' }</Cell></GridItem>
                    <GridItem><Cell>1</Cell></GridItem>
                    <GridItem><Cell>1</Cell></GridItem>
                    <GridItem colSpan={ { sm : 2 , lg : 1 } }><Cell>colSpan { '{ sm : 2 , lg : 1 }' }</Cell></GridItem>
                </Grid>
            </ExampleCard>

            <ExampleCard text={ t.dense.text } title={ t.dense.title }>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Sample title={ t.dense.usual }><HoleGrid /></Sample>
                    <Sample title={ t.dense.filled }><HoleGrid flow="dense" /></Sample>
                </div>
            </ExampleCard>

            <ExampleCard text={ t.align.text } title={ t.align.title }>
                <Grid className={ `${ FRAME } min-h-52` } cols={ 4 } gap={ 3 } rows={ 1 }>
                    <GridItem alignSelf="start"><Cell className="h-16">alignSelf start</Cell></GridItem>
                    <GridItem alignSelf="center"><Cell className="h-16">alignSelf center</Cell></GridItem>
                    <GridItem alignSelf="end"><Cell className="h-16">alignSelf end</Cell></GridItem>
                    <GridItem alignSelf="center" justifySelf="center"><Cell className="h-16 w-28">justifySelf center</Cell></GridItem>
                </Grid>
            </ExampleCard>

            <ExampleCard text={ t.bento.text } title={ t.bento.title }>
                <Grid cols={ { xs : 1 , md : 4 } } flow="dense" gap={ 4 }>
                    <GridItem as={ Card } className="bg-primary/10 shadow-sm" colSpan={ { md : 2 } } rowSpan={ { md : 2 } } title={ t.bento.lead }>
                        <p>{ t.bento.leadText }</p>
                    </GridItem>
                    <GridItem as={ Card } className="bg-base-100 shadow-sm" colSpan={ { md : 2 } } title={ t.bento.wide }>
                        <p>{ t.bento.wideText }</p>
                    </GridItem>
                    <GridItem as={ Card } className="bg-base-100 shadow-sm" title={ t.bento.one }>
                        <p>{ t.bento.oneText }</p>
                    </GridItem>
                    <GridItem as={ Card } className="bg-base-100 shadow-sm" title={ t.bento.two }>
                        <p>{ t.bento.twoText }</p>
                    </GridItem>
                    <GridItem as={ Card } className="bg-accent/10 shadow-sm" colSpan="full" title={ t.bento.footer }>
                        <p>{ t.bento.footerText }</p>
                    </GridItem>
                </Grid>
            </ExampleCard>

            <ExampleCard text={ t.container.text } title={ t.container.title }>
                <Grid className={ FRAME } cols={ 4 } gap={ 3 }>
                    <GridItem colSpan={ 3 } container>
                        <div className="flex flex-col gap-3 rounded-lg bg-base-100 p-4 @md:flex-row">
                            <div className="flex-1 rounded border-2 border-info bg-info/20 p-3">{ t.container.wide }</div>
                            <div className="flex-1 rounded border-2 border-info bg-info/20 p-3">{ t.container.wideText }</div>
                        </div>
                    </GridItem>
                    <GridItem container>
                        <div className="flex flex-col gap-3 rounded-lg bg-base-100 p-4 @md:flex-row">
                            <div className="flex-1 rounded border-2 border-warning bg-warning/20 p-3">{ t.container.narrow }</div>
                            <div className="flex-1 rounded border-2 border-warning bg-warning/20 p-3">{ t.container.narrowText }</div>
                        </div>
                    </GridItem>
                </Grid>
            </ExampleCard>

            <ExampleCard text={ t.surface.text } title={ t.surface.title }>
                <Grid className={ FRAME } cols={ 4 } gap={ 4 }>
                    <GridItem className={ `${ TILE } h-32 transition-shadow` } colSpan={ 2 } rowSpan={ 2 } shadow={ { value : 'md' , hover : '2xl' } }>
                        <span className="font-semibold">{ t.surface.lead }</span>
                        <span className="block font-mono text-xs opacity-70">{ "{ value : 'md' , hover : '2xl' }" }</span>
                    </GridItem>
                    <GridItem backgroundPattern="topography" className={ TILE } colSpan={ 2 }>
                        <span className="font-mono text-xs">topography</span>
                    </GridItem>
                    <GridItem backgroundPattern={ { pattern : 'hexagons' , baseColor : 'primary' } } className={ TILE } shadow="sm">
                        <span className="font-mono text-xs">hexagons</span>
                    </GridItem>
                    <GridItem className={ TILE } shadow="xl">
                        <span className="font-mono text-xs">shadow xl</span>
                    </GridItem>
                </Grid>
            </ExampleCard>

            <PropsTable rows={ PROPS.map( ( { id , ...row } ) => ( { ...row , text : t.props[ id ] } ) ) } />

        </div>
    ) ;
} ;

GridItemDemo.displayName = 'GridItemDemo' ;

export default GridItemDemo ;
