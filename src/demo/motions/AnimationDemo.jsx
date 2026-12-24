'use client' ;

/**
 * AnimationDemo — the ready-made animations : fading, bouncing, sliding,
 * leaning, one after the other, letter by letter, on scroll.
 *
 * @module demo/motions/AnimationDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import FadeIn       from '@/motions/FadeIn' ;
import Jump         from '@/motions/Jump' ;
import LetterReveal from '@/motions/LetterReveal' ;
import Motion       from '@/motions/Motion' ;
import ScrollReveal from '@/motions/ScrollReveal' ;
import SlideDown    from '@/motions/SlideDown' ;
import SlideLeft    from '@/motions/SlideLeft' ;
import SlideRight   from '@/motions/SlideRight' ;
import SlideUp      from '@/motions/SlideUp' ;
import StaggerList  from '@/motions/StaggerList' ;
import Tilt         from '@/motions/Tilt' ;
import WordReveal   from '@/motions/WordReveal' ;

import cn from '@/themes/helpers/cn' ;

/** The classes of a tile, by colour. */
const TONES =
{
    accent    : 'bg-accent text-accent-content' ,
    base      : 'bg-base-100' ,
    error     : 'bg-error text-error-content' ,
    primary   : 'bg-primary text-primary-content' ,
    secondary : 'bg-secondary text-secondary-content' ,
    success   : 'bg-success text-success-content' ,
    warning   : 'bg-warning text-warning-content' ,
} ;

const SLIDES =
[
    { Animation : SlideDown  , delay : 0   , name : 'SlideDown'  , tone : 'base' } ,
    { Animation : SlideUp    , delay : 0.1 , name : 'SlideUp'    , tone : 'primary' } ,
    { Animation : SlideLeft  , delay : 0.2 , name : 'SlideLeft'  , tone : 'secondary' } ,
    { Animation : SlideRight , delay : 0.3 , name : 'SlideRight' , tone : 'accent' } ,
] ;

const ITEMS = [ 1 , 2 , 3 , 4 ] ;

const BADGES = { primary : 'badge-primary' , secondary : 'badge-secondary' , accent : 'badge-accent' , neutral : 'badge-neutral' } ;

/**
 * A tile to animate.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {string} [props.tone='base']
 */
const Tile = ( { children , className , tone = 'base' } ) => (
    <div className={ cn( 'rounded-box p-4 text-center shadow' , TONES[ tone ] , className ) }>{ children }</div>
) ;

/**
 * An example that plays again on a click.
 *
 * @param {Object} props
 * @param {Function} props.children - Draws the example from the number of the round, to put in the keys.
 * @param {string} props.replay - The text of the button.
 * @param {string} [props.text]
 * @param {string} props.title
 */
const Replayed = ( { children , replay , text , title } ) =>
{
    const [ round , setRound ] = useState( 0 ) ;

    return (
        <ExampleCard text={ text } title={ title }>
            { children( round ) }
            <Button className="self-start" onClick={ () => setRound( count => count + 1 ) } size="sm" style="outline">{ replay }</Button>
        </ExampleCard>
    ) ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.motions.animation'] - Dot notation path to the demo locale.
 */
const AnimationDemo = ( { path = 'demo.motions.animation' } ) =>
{
    const t = useI18n( path ) ;

    const { fade , jump , motion , scroll , slide , stagger , text , tilt } = t ;

    return (
        <div className="flex flex-col gap-6">

            <Replayed replay={ t.replay } title={ fade.title }>
                { round => (
                    <div className="flex flex-wrap gap-6">
                        <FadeIn key={ `default-${ round }` }><Tile className="w-40">{ t.usual }</Tile></FadeIn>
                        <FadeIn delay={ 0.3 } duration={ 2 } key={ `slow-${ round }` }><Tile className="w-40" tone="primary">{ fade.slow }</Tile></FadeIn>
                        <FadeIn delay={ 0.6 } duration={ 1.5 } key={ `tween-${ round }` } type="tween"><Tile className="w-40" tone="secondary"><RichText>{ fade.tween }</RichText></Tile></FadeIn>
                    </div>
                ) }
            </Replayed>

            <Replayed replay={ t.replay } title={ jump.title }>
                { round => (
                    <div className="flex flex-wrap gap-6">
                        <Jump key={ `default-${ round }` }><Tile className="w-40">{ t.usual }</Tile></Jump>
                        <Jump bounce={ 0.8 } delay={ 0.2 } key={ `bounce-${ round }` }><Tile className="w-40" tone="accent">{ jump.bounce }</Tile></Jump>
                        <Jump delay={ 0.4 } finish={ { opacity : 1 , scale : 1 } } key={ `scale-${ round }` } start={ { opacity : 0 , scale : 0 } }>
                            <Tile className="w-40" tone="success">{ jump.scale }</Tile>
                        </Jump>
                    </div>
                ) }
            </Replayed>

            <Replayed replay={ t.replay } title={ slide.title }>
                { round => (
                    <div className="flex flex-wrap gap-6">
                        { SLIDES.map( ( { Animation , delay , name , tone } ) => (
                            <Animation delay={ delay } key={ `${ name }-${ round }` }><Tile className="w-40 font-mono text-sm" tone={ tone }>{ name }</Tile></Animation>
                        ) ) }
                    </div>
                ) }
            </Replayed>

            <ExampleCard text={ motion.text } title={ motion.title }>
                <div className="flex flex-wrap gap-6">
                    <Motion whileHover={ { scale : 1.05 } } whileTap={ { scale : 0.95 } }>
                        <Tile className="w-40 cursor-pointer">{ motion.grow }</Tile>
                    </Motion>
                    <Motion initial={ { rotate : 0 } } whileHover={ { rotate : 10 } } whileTap={ { rotate : -10 } }>
                        <Tile className="w-40 cursor-pointer" tone="warning">{ motion.turn }</Tile>
                    </Motion>
                    <Motion transition={ { stiffness : 300 , type : 'spring' } } whileHover={ { y : -8 } }>
                        <Tile className="w-40 cursor-pointer" tone="success">{ motion.float }</Tile>
                    </Motion>
                </div>
            </ExampleCard>

            <ExampleCard title={ tilt.title }>
                <div className="flex flex-wrap gap-6">
                    <Tilt><Tile className="w-40 cursor-pointer">{ tilt.usual }</Tile></Tilt>
                    <Tilt intensity={ 8 } scale={ 1.02 }><Tile className="w-40 cursor-pointer" tone="primary">{ tilt.subtle }</Tile></Tilt>
                    <Tilt intensity={ 25 } perspective={ 600 } scale={ 1.08 }><Tile className="w-40 cursor-pointer" tone="error">{ tilt.strong }</Tile></Tilt>
                </div>
            </ExampleCard>

            <Replayed replay={ t.replay } text={ stagger.text } title={ stagger.title }>
                { round => (
                    <div className="flex flex-wrap gap-8">
                        <Sample title={ stagger.list }>
                            <StaggerList as="ul" className="flex flex-col gap-2" key={ `list-${ round }` }>
                                { ITEMS.map( item => <li className="rounded-box bg-base-100 px-4 py-2 shadow" key={ item }>{ format( stagger.item , item ) }</li> ) }
                            </StaggerList>
                        </Sample>
                        <Sample title={ stagger.grid }>
                            <StaggerList className="grid grid-cols-2 gap-2" key={ `grid-${ round }` } stagger={ 150 }>
                                { Object.entries( BADGES ).map( ( [ color , className ] ) => <div className={ cn( 'badge badge-lg p-4' , className ) } key={ color }>{ color }</div> ) }
                            </StaggerList>
                        </Sample>
                    </div>
                ) }
            </Replayed>

            <Replayed replay={ t.replay } title={ text.title }>
                { round => (
                    <>
                        <Sample title={ text.letters }>
                            <LetterReveal as="p" className="text-2xl font-bold text-primary" delay={ 0.1 } key={ `letters-${ text.letterText }-${ round }` } text={ text.letterText } />
                        </Sample>
                        <Sample title={ text.words }>
                            <WordReveal as="p" className="text-xl text-secondary" delay={ 0.2 } key={ `words-${ text.wordText }-${ round }` } stagger={ 0.1 } text={ text.wordText } />
                        </Sample>
                    </>
                ) }
            </Replayed>

            <ExampleCard text={ scroll.text } title={ scroll.title }>
                <ScrollReveal><Tile>{ scroll.up }</Tile></ScrollReveal>
                <ScrollReveal delay={ 0.1 } x={ -60 } y={ 0 }><Tile tone="primary">{ scroll.left }</Tile></ScrollReveal>
                <ScrollReveal delay={ 0.2 } x={ 60 } y={ 0 }><Tile tone="secondary">{ scroll.right }</Tile></ScrollReveal>
                <ScrollReveal amount={ 0.5 } delay={ 0.1 } once={ false }><Tile tone="accent"><RichText>{ scroll.again }</RichText></Tile></ScrollReveal>
            </ExampleCard>

        </div>
    ) ;
} ;

AnimationDemo.displayName = 'AnimationDemo' ;

export default AnimationDemo ;
