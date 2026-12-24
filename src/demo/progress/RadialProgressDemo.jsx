'use client' ;

/**
 * RadialProgressDemo — `RadialProgress`, a circle that shows how far an action
 * has come.
 *
 * @module demo/progress/RadialProgressDemo
 */

import { useEffect , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge          from '@/components/Badge' ;
import Button         from '@/components/Button' ;
import RadialProgress from '@/components/progress/RadialProgress' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;

const COMPLETE = 100 ;

/** What the moving value adds at each tick, and the time between two ticks. */
const STEP  = 5 ;
const DELAY = 200 ;

const VALUES = [ 0 , 20 , 60 , 80 , COMPLETE ] ;

const SURFACES = [ [ 'primary' , 70 ] , [ 'success' , 85 ] , [ 'warning' , 45 ] ] ;

const SIZES = [ [ '3rem' , 'primary' ] , [ '5rem' , 'secondary' ] , [ '8rem' , 'accent' ] , [ '12rem' , 'info' ] ] ;

const THICKNESSES = [ [ '2px' , 'primary' ] , [ '0.5rem' , 'secondary' ] , [ '1rem' , 'accent' ] , [ '2rem' , 'success' ] ] ;

const FIGURES =
[
    { color : 'primary' , id : 'tasks'   , value : 85 } ,
    { color : 'success' , id : 'storage' , value : 62 } ,
    { color : 'warning' , id : 'battery' , value : 45 } ,
    { color : 'info'    , id : 'cpu'     , value : 92 } ,
] ;

const SKILLS = [ [ 'React' , 90 , 'primary' ] , [ 'JS' , 85 , 'secondary' ] , [ 'Node' , 75 , 'accent' ] , [ 'Python' , 60 , 'info' ] ] ;

const GOALS =
[
    { color : 'success' , id : 'sport'   , value : COMPLETE } ,
    { color : 'primary' , id : 'books'   , value : 80 } ,
    { color : 'warning' , id : 'savings' , value : 45 } ,
] ;

const ROW = 'flex flex-wrap items-center gap-4' ;

const FRAME = 'rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * Two lines in the middle of a circle.
 *
 * @param {Object} props
 * @param {string} props.main
 * @param {string} props.text
 */
const Center = ( { main , text } ) =>
(
    <div className="text-center">
        <div className="text-xl font-bold">{ main }</div>
        <div className="text-xs">{ text }</div>
    </div>
) ;

Center.displayName = 'Center' ;

/**
 * A value that moves on by itself.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const AnimatedExample = ( { t } ) =>
{
    const [ progress , setProgress ] = useState( 0 ) ;

    useEffect( () =>
    {
        const timer = setInterval( () => setProgress( value => ( value >= COMPLETE ? 0 : value + STEP ) ) , DELAY ) ;

        return () => clearInterval( timer ) ;
    }
    , [] ) ;

    return (
        <ExampleCard title={ t.title }>
            <div className={ ROW }>
                <RadialProgress color="primary" size="8rem" value={ progress } />
                <div className="flex flex-col gap-2">
                    <Badge color="primary">{ format( t.current , progress ) }</Badge>
                    <Button color="primary" onClick={ () => setProgress( 0 ) } size="sm">{ t.reset }</Button>
                </div>
            </div>
        </ExampleCard>
    ) ;
} ;

AnimatedExample.displayName = 'AnimatedExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.radialProgress'] - Dot notation path to the demo locale.
 */
const RadialProgressDemo = ( { path = 'demo.display.radialProgress' } ) =>
{
    const t = useI18n( path ) ;

    const { content , units , uses } = t ;

    const { formatPercent } = useNumberFormat() ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.simple }>
                <div className={ ROW }>
                    { VALUES.map( value => <RadialProgress key={ value } value={ value } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                <div className={ ROW }>
                    { COLORS.map( color => <RadialProgress color={ color } key={ color } value={ 70 } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                <div className={ ROW }>
                    { SIZES.map( ( [ size , color ] ) => <RadialProgress color={ color } key={ size } size={ size } value={ 70 } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.thickness }>
                <div className={ ROW }>
                    { THICKNESSES.map( ( [ thickness , color ] ) => <RadialProgress color={ color } key={ thickness } size="8rem" thickness={ thickness } value={ 70 } /> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.surface }>
                <div className={ ROW }>
                    { SURFACES.map( ( [ color , value ] ) => (
                        <RadialProgress bgColor={ color } borderColor={ color } borderWidth={ 4 } color={ `${ color }-content` } key={ color } value={ value } />
                    ) ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.format }>
                <div className={ ROW }>
                    <RadialProgress color="info"    formatValue={ value => format( units.gb , value ) } value={ 45 } />
                    <RadialProgress color="success" formatValue={ ( value , max ) => `${ value }/${ max }` } max={ 10 } value={ 7 } />
                    <RadialProgress color="warning" formatValue={ value => format( units.points , value ) } max={ 1000 } value={ 850 } />
                </div>
            </ExampleCard>

            <ExampleCard title={ content.title }>
                <div className={ ROW }>
                    <RadialProgress color="primary" value={ 75 }><Center main={ formatPercent( 0.75 ) } text={ content.done } /></RadialProgress>
                    <RadialProgress color="success" value={ 60 }><Center main="✓"  text={ content.finished } /></RadialProgress>
                    <RadialProgress color="warning" value={ 90 }><Center main="A+" text={ content.grade } /></RadialProgress>
                </div>
            </ExampleCard>

            <AnimatedExample t={ t.animated } />

            <ExampleCard className="lg:col-span-2" title={ uses.title }>

                <Sample title={ uses.figures }>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        { FIGURES.map( ( { color , id , value } ) => (
                            <div className={ `flex flex-col items-center gap-2 ${ FRAME }` } key={ id }>
                                <RadialProgress color={ color } size="8rem" value={ value } />
                                <p className="mt-2 text-sm font-semibold">{ uses[ id ] }</p>
                                <p className="text-xs text-base-content/70">{ uses[ `${ id }Text` ] }</p>
                            </div>
                        ) ) }
                    </div>
                </Sample>

                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ uses.skills }>
                        <div className={ `flex flex-wrap justify-center gap-6 ${ FRAME }` }>
                            { SKILLS.map( ( [ name , value , color ] ) => (
                                <RadialProgress color={ color } key={ name } size="6rem" value={ value }><Center main={ value } text={ name } /></RadialProgress>
                            ) ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.goals }>
                        <div className={ `flex flex-col gap-4 ${ FRAME }` }>
                            { GOALS.map( ( { color , id , value } ) => (
                                <div className="flex items-center gap-4" key={ id }>
                                    <RadialProgress color={ color } size="4rem" value={ value }>{ value === COMPLETE ? '✓' : undefined }</RadialProgress>
                                    <div className="flex-1">
                                        <p className="font-semibold">{ uses[ id ] }</p>
                                        <p className="text-xs text-base-content/70">{ uses[ `${ id }Text` ] }</p>
                                    </div>
                                </div>
                            ) ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.score }>
                        <div className={ `flex flex-col items-center gap-4 ${ FRAME }` }>
                            <RadialProgress bgColor="success" borderColor="success" borderWidth={ 8 } color="success-content" size="12rem" value={ 88 }>
                                <Center main="88" text={ uses.excellent } />
                            </RadialProgress>
                            <p className="text-center text-sm text-base-content/70">{ uses.scoreText }</p>
                        </div>
                    </Sample>

                </div>

            </ExampleCard>

        </div>
    ) ;
} ;

RadialProgressDemo.displayName = 'RadialProgressDemo' ;

export default RadialProgressDemo ;
