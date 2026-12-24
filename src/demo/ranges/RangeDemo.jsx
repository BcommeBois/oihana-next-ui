'use client' ;

/**
 * RangeDemo — `Range` and `DualRange`, to choose a value by moving a handle.
 *
 * @module demo/ranges/RangeDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge     from '@/components/Badge' ;
import Button    from '@/components/Button' ;
import DualRange from '@/components/ranges/DualRange' ;
import Range     from '@/components/ranges/Range' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

const POSITIONS =
[
    { color : 'primary'   , position : 'top'    } ,
    { color : 'secondary' , position : 'inline' } ,
    { color : 'accent'    , position : 'bottom' } ,
] ;

const QUARTERS = [ '0' , '25' , '50' , '75' , '100' ] ;
const RATINGS  = [ '0' , '1' , '2' , '3' , '4' , '5' ] ;
const SCORES   = [ '0' , '1' , '2' , '3' , '4' , '5' , '6' , '7' , '8' , '9' , '10' ] ;

const MAX_VOLUME  = 100 ;
const VOLUME_STEP = 10 ;

const MIN_BUDGET = 500 ;

/** The values the reset button puts back. */
const RESET_PRICES = [ 250 , 500 ] ;

const VERTICAL =
[
    { id : 'plain'  , value : 40 } ,
    { color : 'primary'   , id : 'primary' , value : 60 } ,
    { color : 'secondary' , id : 'large'   , size : 'lg' , value : 30 } ,
    { color : 'accent'    , height : 'h-40' , id : 'short' , size : 'sm' , value : 80 } ,
] ;

const FRAME = 'flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.range'] - Dot notation path to the demo locale.
 */
const RangeDemo = ( { path = 'demo.forms.range' } ) =>
{
    const t = useI18n( path ) ;

    const { controlled , dual , error , helper , steps , uses , vertical , words } = t ;
    const { audio , filter , image , survey } = uses ;

    const { formatNumber , formatPercent } = useNumberFormat() ;

    const [ price       , setPrice       ] = useState( 500 ) ;
    const [ prices      , setPrices      ] = useState( [ 200 , 750 ] ) ;
    const [ rating      , setRating      ] = useState( 3 ) ;
    const [ released    , setReleased    ] = useState( [ 20 , 80 ] ) ;
    const [ temperature , setTemperature ] = useState( 20 ) ;
    const [ volume      , setVolume      ] = useState( 50 ) ;
    const [ years       , setYears       ] = useState( [ 2010 , 2020 ] ) ;

    const degrees = value => `${ formatNumber( value ) } °C` ;
    const euros   = value => formatNumber( value , { currency : 'EUR' , maximumFractionDigits : 0 , style : 'currency' } ) ;
    const percent = value => formatPercent( value / 100 , { maximumFractionDigits : 0 } ) ;
    const pixels  = value => `${ value } px` ;
    const signed  = value => formatNumber( value , { signDisplay : 'exceptZero' } ) ;

    const balance = value =>
    {
        if ( value === 0 )
        {
            return audio.center ;
        }

        return format( value < 0 ? audio.left : audio.right , Math.abs( value ) ) ;
    } ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.simple }>
                <Range defaultValue={ 40 } />
            </ExampleCard>

            <ExampleCard title={ t.label }>
                <Range defaultValue={ 50 } label={ words.volume } />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ t.value }>
                { POSITIONS.map( ( { color , position } ) => (
                    <Range color={ color } key={ position } label={ `${ words.volume } (${ position })` } onChange={ setVolume } showValue value={ volume } valuePosition={ position } />
                ) ) }
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( size => <Range defaultValue={ 50 } key={ size } label={ size } size={ size } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { COLORS.map( color => <Range color={ color } defaultValue={ 40 } key={ color } label={ color } /> ) }
            </ExampleCard>

            <ExampleCard title={ steps.title }>
                <Range color="warning" label={ words.rating } markerLabels={ RATINGS } max={ 5 } min={ 0 } onChange={ setRating } showMarkers showValue step={ 1 } value={ rating } />
                <Range color="primary" defaultValue={ 25 } label={ steps.quarters } markerLabels={ QUARTERS } max={ 100 } min={ 0 } showMarkers step={ 25 } />
            </ExampleCard>

            <ExampleCard title={ t.format.title }>
                <Range color="success" formatValue={ euros }   label={ words.price }       max={ 1000 } min={ 0 }   onChange={ setPrice }       showValue step={ 50 } value={ price } />
                <Range color="error"   formatValue={ degrees } label={ words.temperature } max={ 40 }   min={ -10 } onChange={ setTemperature } showValue step={ 1 }  value={ temperature } />
                <Range color="info"    defaultValue={ 75 } formatValue={ percent } label={ t.format.done } max={ 100 } min={ 0 } showValue step={ 5 } />
            </ExampleCard>

            <ExampleCard title={ helper.title }>
                <Range color="primary"   defaultValue={ 80 } helper={ helper.brightness } label={ words.brightness } showValue />
                <Range color="secondary" defaultValue={ 50 } helper={ helper.volume }     label={ words.volume }     showValue valuePosition="inline" />
            </ExampleCard>

            <ExampleCard title={ error.title }>
                <Range defaultValue={ 200 } error={ format( error.text , euros( MIN_BUDGET ) ) } formatValue={ euros } label={ words.budget } max={ 1000 } min={ 0 } showValue />
            </ExampleCard>

            <ExampleCard title={ t.disabled }>
                <Range defaultValue={ 50 } disabled label={ words.volume } />
            </ExampleCard>

            <ExampleCard title={ controlled.title }>
                <Range color="primary" label={ words.volume } onChange={ setVolume } showValue value={ volume } valuePosition="inline" />
                <div className="flex items-center gap-2 text-sm">
                    <span>{ controlled.current }</span>
                    <Badge color="primary">{ volume }</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button onClick={ () => setVolume( Math.max( 0 , volume - VOLUME_STEP ) ) } size="sm">− { VOLUME_STEP }</Button>
                    <Button onClick={ () => setVolume( Math.min( MAX_VOLUME , volume + VOLUME_STEP ) ) } size="sm">+ { VOLUME_STEP }</Button>
                    <Button color="error" onClick={ () => setVolume( 0 ) } size="sm">{ controlled.mute }</Button>
                    <Button color="success" onClick={ () => setVolume( MAX_VOLUME ) } size="sm">{ controlled.max }</Button>
                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ audio.title }>
                        <div className={ FRAME }>
                            <Range color="primary"   defaultValue={ 70 } formatValue={ percent } label={ audio.volume }  max={ 100 } min={ 0 }   showValue valuePosition="inline" />
                            <Range color="success"   defaultValue={ 0 }  formatValue={ signed }  label={ audio.bass }    max={ 10 }  min={ -10 } showValue valuePosition="inline" />
                            <Range color="info"      defaultValue={ 0 }  formatValue={ signed }  label={ audio.treble }  max={ 10 }  min={ -10 } showValue valuePosition="inline" />
                            <Range color="secondary" defaultValue={ 0 }  formatValue={ balance } label={ audio.balance } max={ 10 }  min={ -10 } showValue valuePosition="inline" />
                        </div>
                    </Sample>

                    <Sample title={ filter.title }>
                        <div className={ FRAME }>
                            <Range color="success" defaultValue={ 2500 } formatValue={ euros } helper={ filter.helper } label={ filter.price } max={ 5000 } min={ 0 } showValue step={ 100 } />
                            <Range color="warning" defaultValue={ 3 } formatValue={ value => format( filter.stars , value ) } label={ filter.rating } markerLabels={ RATINGS } max={ 5 } min={ 0 } showMarkers showValue step={ 1 } />
                            <Button color="primary">{ filter.apply }</Button>
                        </div>
                    </Sample>

                    <Sample title={ survey.title }>
                        <div className={ FRAME }>
                            <Range color="primary" defaultValue={ 7 } label={ survey.happy } markerLabels={ SCORES } max={ 10 } min={ 0 } showMarkers showValue step={ 1 } />
                            <Range color="success" defaultValue={ 8 } helper={ survey.helper } label={ survey.recommend } max={ 10 } min={ 0 } showMarkers showValue step={ 1 } />
                            <Button color="primary">{ survey.submit }</Button>
                        </div>
                    </Sample>

                    <Sample title={ image.title }>
                        <div className={ FRAME }>
                            <Range color="warning"   defaultValue={ 0 }   label={ words.brightness } max={ 100 } min={ -100 } showValue valuePosition="inline" />
                            <Range color="info"      defaultValue={ 0 }   label={ image.contrast }   max={ 100 } min={ -100 } showValue valuePosition="inline" />
                            <Range color="secondary" defaultValue={ 100 } formatValue={ percent } label={ image.saturation } max={ 200 } min={ 0 } showValue valuePosition="inline" />
                            <Range color="accent"    defaultValue={ 0 }   formatValue={ pixels }  label={ image.blur }       max={ 20 }  min={ 0 } showValue step={ 1 } valuePosition="inline" />
                            <div className="flex gap-2">
                                <Button className="flex-1" color="primary" size="sm">{ image.apply }</Button>
                                <Button color="info" size="sm">{ image.reset }</Button>
                            </div>
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ dual.text } title={ dual.title }>
                <div className="grid items-start gap-8 md:grid-cols-2">

                    <Sample title={ dual.simple }>
                        <Range defaultValue={ [ 30 , 70 ] } label={ words.volume } range />
                    </Sample>

                    <Sample title={ dual.alone }>
                        <DualRange color="secondary" defaultValue={ [ 25 , 65 ] } label={ words.volume } max={ 100 } min={ 0 } showValue />
                    </Sample>

                    <Sample title={ dual.names }>
                        <p className="text-xs text-base-content/70"><RichText>{ dual.namesText }</RichText></p>
                        <DualRange
                            color          = "info"
                            defaultValue   = { [ 5 , 25 ] }
                            endAriaLabel   = { dual.hottest }
                            formatValue    = { degrees }
                            label          = { words.temperature }
                            max            = { 40 }
                            min            = { -10 }
                            showValue
                            startAriaLabel = { dual.coldest }
                            step           = { 1 }
                        />
                    </Sample>

                    <Sample title={ dual.gap }>
                        <p className="text-xs text-base-content/70">{ dual.gapText }</p>
                        <DualRange color="primary" defaultValue={ [ 30 , 60 ] } formatValue={ euros } label={ words.price } max={ 100 } min={ 0 } minGap={ 10 } showValue step={ 1 } />
                    </Sample>

                    <Sample title={ dual.rail }>
                        <p className="text-xs text-base-content/70">{ dual.railText }</p>
                        <DualRange color="success" defaultValue={ [ 30 , 70 ] } label={ words.volume } max={ 100 } min={ 0 } showValue />
                    </Sample>

                    <Sample title={ dual.release }>
                        <p className="text-xs text-base-content/70"><RichText>{ dual.releaseText }</RichText></p>
                        <DualRange color="accent" defaultValue={ [ 20 , 80 ] } label={ words.volume } max={ 100 } min={ 0 } onChangeEnd={ setReleased } showValue />
                        <div className="flex items-center gap-2 text-sm">
                            <span>{ dual.released }</span>
                            <Badge color="accent">{ released[ 0 ] } → { released[ 1 ] }</Badge>
                        </div>
                    </Sample>

                    <Sample title={ dual.controlled }>
                        <Range color="primary" formatValue={ euros } label={ words.price } max={ 1000 } min={ 0 } onChange={ setPrices } range showValue step={ 10 } value={ prices } valuePosition="top" />
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span>{ dual.chosen }</span>
                            <Badge color="primary">{ euros( prices[ 0 ] ) } → { euros( prices[ 1 ] ) }</Badge>
                            <Button onClick={ () => setPrices( RESET_PRICES ) } size="sm">{ format( dual.reset , ...RESET_PRICES.map( euros ) ) }</Button>
                        </div>
                    </Sample>

                    <Sample title={ dual.year }>
                        <Range color="accent" label={ dual.years } max={ 2026 } min={ 2000 } onChange={ setYears } range showValue step={ 1 } value={ years } valuePosition="inline" />
                    </Sample>

                    <Sample title={ dual.looks }>
                        { COLORS.slice( 4 ).map( color => <Range color={ color } defaultValue={ [ 30 , 70 ] } key={ color } label={ color } range /> ) }
                        { SIZES.map( size => <Range color="primary" defaultValue={ [ 30 , 70 ] } key={ size } label={ size } range size={ size } /> ) }
                    </Sample>

                    <Sample title={ dual.states }>
                        <Range color="success" defaultValue={ [ 1000 , 3500 ] } formatValue={ euros } helper={ dual.helper } label={ words.budget } max={ 5000 } min={ 0 } range showValue step={ 100 } />
                        <Range defaultValue={ [ 100 , 400 ] } error={ format( dual.error , euros( MIN_BUDGET ) ) } formatValue={ euros } label={ words.price } max={ 1000 } min={ 0 } range showValue />
                        <Range defaultValue={ [ 30 , 70 ] } disabled label={ dual.off } range />
                    </Sample>

                </div>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ vertical.text } title={ vertical.title }>
                <div className="flex flex-wrap items-end gap-10">
                    { VERTICAL.map( ( { id , value , ...rest } ) => (
                        <Range aria-label={ words.volume } defaultValue={ value } key={ id } orientation="vertical" { ...rest } />
                    ) ) }
                    <Range color="success" defaultValue={ 55 } formatValue={ percent } label={ words.volume } orientation="vertical" showValue valuePosition="bottom" />
                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

RangeDemo.displayName = 'RangeDemo' ;

export default RangeDemo ;
