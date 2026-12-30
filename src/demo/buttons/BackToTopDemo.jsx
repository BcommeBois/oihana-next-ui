'use client' ;

/**
 * BackToTopDemo — a long list in a frame, and the button that goes back to its top.
 *
 * @module demo/buttons/BackToTopDemo
 */

import { useRef , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import BackToTopButton  from '@/components/buttons/BackToTopButton' ;
import SegmentedControl from '@/components/SegmentedControl' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const DISTANCES = [ 0.5 , 1 , 1.5 , 3 ].map( key => ( { key , label : String( key ) } ) ) ;

const COLORS = [ 'neutral' , 'primary' , 'secondary' , 'accent' , 'info' , 'success' , 'warning' , 'error' ] ;

const FEW = 5 ;

/** The number of each lighthouse. */
const MANY = Array.from( { length : 60 } , ( _ , rank ) => rank + 1 ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.buttons.backToTop'] - Dot notation path to the demo locale.
 */
const BackToTopDemo = ( { path = 'demo.buttons.backToTop' } ) =>
{
    const t = useI18n( path ) ;

    const frame = useRef( null ) ;
    const title = useRef( null ) ;

    const [ color     , setColor     ] = useState( 'neutral' ) ;
    const [ distance  , setDistance  ] = useState( 1.5 ) ;
    const [ few       , setFew       ] = useState( false ) ;
    const [ showLabel , setShowLabel ] = useState( true ) ;
    const [ soft      , setSoft      ] = useState( false ) ;

    return (
        <ExampleCard text={ t.text } title={ t.title }>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                    <span>{ t.distance }</span>
                    <SegmentedControl ariaLabel={ t.distance } items={ DISTANCES } onChange={ setDistance } value={ distance } />
                </div>
                <label className="flex items-center gap-2">
                    { t.color }
                    <select className="select select-sm w-32" onChange={ event => setColor( event.target.value ) } value={ color }>
                        { COLORS.map( name => <option key={ name } value={ name }>{ name }</option> ) }
                    </select>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                    <input checked={ soft } className="toggle toggle-sm" onChange={ () => setSoft( !soft ) } type="checkbox" />
                    { t.soft }
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                    <input checked={ showLabel } className="toggle toggle-sm" onChange={ () => setShowLabel( !showLabel ) } type="checkbox" />
                    { t.label }
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                    <input checked={ few } className="toggle toggle-sm" onChange={ () => setFew( !few ) } type="checkbox" />
                    { t.few }
                </label>
            </div>

            { /* biome-ignore lint/a11y/noNoninteractiveTabindex: the arrows of the keyboard scroll it. */ }
            <section aria-label={ t.list } className="flex h-72 flex-col overflow-y-auto rounded-box bg-base-100 p-4" ref={ frame } tabIndex={ 0 }>

                <h3 className="font-semibold" ref={ title }>{ t.list }</h3>

                <ul className="divide-y divide-base-content/10">
                    { MANY.slice( 0 , few ? FEW : undefined ).map( number => <li className="py-2 text-sm" key={ number }>{ format( t.item , number ) }</li> ) }
                </ul>

                <BackToTopButton
                    className = "sticky bottom-0 mt-3 self-end"
                    color     = { color }
                    distance  = { distance }
                    focusRef  = { title }
                    scrollRef = { frame }
                    showLabel = { showLabel }
                    style     = { soft ? 'soft' : undefined }
                />

            </section>

        </ExampleCard>
    ) ;
} ;

BackToTopDemo.displayName = 'BackToTopDemo' ;

export default BackToTopDemo ;
