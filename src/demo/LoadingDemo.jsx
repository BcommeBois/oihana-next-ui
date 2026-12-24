'use client' ;

/**
 * LoadingDemo — `Loading` : its animations, sizes, colours and a few uses.
 *
 * @module demo/LoadingDemo
 */

import Alert   from '@/components/Alert' ;
import Badge   from '@/components/Badge' ;
import Button  from '@/components/Button' ;
import Loading from '@/components/Loading' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;
import PropsTable  from '@/demo/PropsTable' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import { ACCENT , ERROR , INFO , NEUTRAL , PRIMARY , SECONDARY , SUCCESS , WARNING } from '@/themes/colors' ;

import { BALL , BARS , DOTS , INFINITY , RING , SPINNER , sizes } from '@/themes/components/loading' ;

const ANIMATIONS = [ SPINNER , DOTS , RING , BALL , BARS , INFINITY ] ;

const COLORS = [ PRIMARY , SECONDARY , ACCENT , NEUTRAL , INFO , SUCCESS , WARNING , ERROR ] ;

const MIXED =
[
    { animation : SPINNER  , color : PRIMARY   , size : 'xs' } ,
    { animation : DOTS     , color : SECONDARY , size : 'sm' } ,
    { animation : RING     , color : ACCENT    , size : 'md' } ,
    { animation : BALL     , color : INFO      , size : 'lg' } ,
    { animation : BARS     , color : SUCCESS   , size : 'xl' } ,
    { animation : INFINITY , color : WARNING   , size : 'lg' } ,
] ;

/**
 * An animation, its colour and the key of its text, for three alerts.
 * @type {Array<string[]>}
 */
const ALERTS = [ [ SPINNER , INFO , 'syncing' ] , [ DOTS , WARNING , 'working' ] , [ RING , SUCCESS , 'sending' ] ] ;

const BADGES = [ [ SPINNER , PRIMARY , 'working' ] , [ DOTS , INFO , 'syncing' ] , [ RING , SUCCESS , 'sending' ] ] ;

const LINES = [ [ SPINNER , INFO , 'reading' ] , [ DOTS , SUCCESS , 'sending' ] , [ RING , WARNING , 'paying' ] ] ;

const PROP_TYPES = { animation : 'string' , size : 'string' , color : 'string' , className : 'string' } ;

const GRID = 'grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6' ;
const TILE = 'flex flex-col items-center justify-end gap-3 rounded-box bg-base-100 p-4' ;
const NAME = 'font-mono text-xs text-base-content/70' ;

const SNIPPET = `
<Loading animation="dots" />
<Loading animation="ring" color="primary" size="lg" />
` ;

const BUTTON_SNIPPET = `
<Button color="primary">
    <Loading animation="spinner" color="primary-content" size="sm" />
    Loading…
</Button>
` ;

const OVERLAY_SNIPPET = `
<div className="absolute inset-0 z-10 flex items-center justify-center bg-base-100/90 backdrop-blur-sm">
    <Loading animation="infinity" color="primary" size="xl" />
</div>
` ;

/**
 * A list of advice.
 *
 * @param {Object}   props
 * @param {string}   props.color
 * @param {string[]} props.items
 * @param {string}   props.title
 */
const Advice = ( { color , items , title } ) =>
(
    <Alert align="start" level={ color } showCloseButton={ false }>
        <div>
            <h3 className="font-bold">{ title }</h3>
            <ul className="list-disc space-y-1 pl-4 text-xs">
                { items.map( item => <li key={ item }><RichText>{ item }</RichText></li> ) }
            </ul>
        </div>
    </Alert>
) ;

Advice.displayName = 'Advice' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.loading'] - Dot notation path to the demo locale.
 */
const LoadingDemo = ( { path = 'demo.display.loading' } ) =>
{
    const { advice , animations , colors , mixed , props , sizes : scale , uses , words } = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-6">

            <ExampleCard title={ animations }>
                <div className={ GRID }>
                    { ANIMATIONS.map( animation => (
                        <div className={ TILE } key={ animation }>
                            <Loading animation={ animation } />
                            <span className={ NAME }>{ animation }</span>
                        </div>
                    ) ) }
                </div>
                <Code>{ SNIPPET }</Code>
            </ExampleCard>

            <ExampleCard title={ scale }>
                { ANIMATIONS.map( animation => (
                    <div className="flex flex-wrap items-end gap-6" key={ animation }>
                        <span className={ `w-16 ${ NAME }` }>{ animation }</span>
                        { sizes.map( size => (
                            <div className="flex flex-col items-center gap-2" key={ size }>
                                <Loading animation={ animation } size={ size } />
                                <span className={ NAME }>{ size }</span>
                            </div>
                        ) ) }
                    </div>
                ) ) }
            </ExampleCard>

            <ExampleCard title={ colors }>
                { ANIMATIONS.map( animation => (
                    <div className="flex flex-wrap items-end gap-6" key={ animation }>
                        <span className={ `w-16 ${ NAME }` }>{ animation }</span>
                        { COLORS.map( color => (
                            <div className="flex flex-col items-center gap-2" key={ color }>
                                <Loading animation={ animation } color={ color } />
                                <span className={ NAME }>{ color }</span>
                            </div>
                        ) ) }
                    </div>
                ) ) }
            </ExampleCard>

            <ExampleCard title={ mixed }>
                <div className={ GRID }>
                    { MIXED.map( ( { animation , color , size } ) => (
                        <div className={ TILE } key={ animation }>
                            <Loading animation={ animation } color={ color } size={ size } />
                            <span className={ NAME }>{ size } · { color }</span>
                        </div>
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ uses.title }>
                <div className="grid gap-8 lg:grid-cols-2">

                    <Sample title={ uses.buttons }>
                        <div className="flex flex-wrap gap-3">
                            <Button color={ PRIMARY }>
                                <Loading animation={ SPINNER } color="primary-content" size="sm" />
                                { words.loading }
                            </Button>
                            <Button color={ SECONDARY }>
                                <Loading animation={ DOTS } color="secondary-content" size="sm" />
                                { words.working }
                            </Button>
                            <Button aria-label={ words.loading } color={ ACCENT } shape="square">
                                <Loading animation={ RING } color="accent-content" size="md" />
                            </Button>
                            <Button disabled style="ghost">
                                <Loading animation={ BARS } size="sm" />
                                { words.disabled }
                            </Button>
                        </div>
                        <Code>{ BUTTON_SNIPPET }</Code>
                    </Sample>

                    <Sample title={ uses.overlay }>
                        <div className="relative h-64 overflow-hidden rounded-box bg-base-300">
                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-base-100/90 backdrop-blur-sm">
                                <Loading animation={ INFINITY } color={ PRIMARY } size="xl" />
                                <p className="font-semibold">{ words.app }</p>
                                <p className="text-sm text-base-content/70">{ words.soon }</p>
                            </div>
                            <div aria-hidden className="p-6">
                                <p className="text-lg font-bold">{ words.page }</p>
                                <p>{ words.pageText }</p>
                            </div>
                        </div>
                        <Code>{ OVERLAY_SNIPPET }</Code>
                    </Sample>

                    <Sample title={ uses.card }>
                        <div className="flex flex-col items-center gap-4 rounded-box bg-base-100 p-8 shadow-sm">
                            <Loading animation={ SPINNER } color={ PRIMARY } size="xl" />
                            <p className="font-medium">{ words.content }</p>
                            <p className="text-sm text-base-content/70">{ words.wait }</p>
                        </div>
                    </Sample>

                    <Sample title={ uses.table }>
                        <div className="overflow-x-auto rounded-box bg-base-100">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>{ words.name }</th>
                                        <th>{ words.status }</th>
                                        <th>{ words.actions }</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="py-12 text-center" colSpan="3">
                                            <div className="flex flex-col items-center gap-3">
                                                <Loading animation={ BARS } color={ PRIMARY } size="lg" />
                                                <span className="font-medium">{ words.reading }</span>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </Sample>

                    <Sample title={ uses.alerts }>
                        { ALERTS.map( ( [ animation , color , text ] ) => (
                            <Alert color={ color } key={ color } showCloseButton={ false } showIcon={ false }>
                                <span className="flex items-center gap-3">
                                    <Loading animation={ animation } color={ `${ color }-content` } size="sm" />
                                    { words[ text ] }
                                </span>
                            </Alert>
                        ) ) }
                    </Sample>

                    <Sample title={ uses.inline }>
                        { LINES.map( ( [ animation , color , text ] ) => (
                            <div className="flex items-center gap-2" key={ color }>
                                <Loading animation={ animation } color={ color } size="sm" />
                                <span>{ words[ text ] }</span>
                            </div>
                        ) ) }
                    </Sample>

                    <Sample title={ uses.badges }>
                        <div className="flex flex-wrap gap-3">
                            { BADGES.map( ( [ animation , color , text ] ) => (
                                <Badge className="gap-2 px-4 py-3" color={ color } key={ color }>
                                    <Loading animation={ animation } color={ `${ color }-content` } size="xs" />
                                    { words[ text ] }
                                </Badge>
                            ) ) }
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

            <PropsTable rows={ Object.entries( PROP_TYPES ).map( ( [ name , type ] ) => ( { name , text : props[ name ] , type } ) ) } />

            <ExampleCard title={ advice.title }>
                <div className="grid gap-4 md:grid-cols-2">
                    <Advice color={ SUCCESS } items={ advice.good } title={ advice.do } />
                    <Advice color={ ERROR }   items={ advice.bad }  title={ advice.avoid } />
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

LoadingDemo.displayName = 'LoadingDemo' ;

export default LoadingDemo ;
