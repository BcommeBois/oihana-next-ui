'use client' ;

/**
 * ToggleDemo — `Toggle`, a switch for a setting that is on or off.
 *
 * @module demo/checkboxes/ToggleDemo
 */

import { useState } from 'react' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;
import Toggle from '@/components/checkboxes/Toggle' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

/**
 * The settings the page keeps, by the key of their name.
 * @type {Object<string, boolean>}
 */
const SETTINGS = { autosave : true , analytics : false , marketing : false } ;

const FEATURES =
[
    { color : 'primary' , name : 'dark'       , on : true  } ,
    { color : 'primary' , name : 'compact'    , on : false } ,
    { color : 'primary' , name : 'animations' , on : true  } ,
    { color : 'primary' , name : 'sounds'     , on : false } ,
    { color : 'warning' , name : 'beta'       , on : false } ,
    { color : 'error'   , name : 'developer'  , on : false } ,
] ;

/**
 * The settings of the account, by the key of their name.
 * @type {Object<string, boolean>}
 */
const ACCOUNT = { email : true , dark : true , videos : false } ;

const QUICK =
[
    { color : 'primary' , icon : '🌙' , name : 'dark'   , on : true  } ,
    { color : 'success' , icon : '🔔' , name : 'alerts' , on : true  } ,
    { color : 'accent'  , icon : '🔊' , name : 'sound'  , on : false } ,
    { color : 'warning' , icon : '✈️' , name : 'plane'  , on : false } ,
] ;

const PRIVACY = { location : true , camera : true , microphone : false , contacts : false } ;

const FIELDSET = 'fieldset rounded-box border border-base-300 bg-base-100 p-4' ;
const FRAME    = 'flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.toggle'] - Dot notation path to the demo locale.
 */
const ToggleDemo = ( { path = 'demo.forms.toggle' } ) =>
{
    const t = useI18n( path ) ;

    const { controlled , disabled , error , grid , group , helper , inline , partial , position , simple , uses } = t ;

    const [ checked  , setChecked  ] = useState( false ) ;
    const [ settings , setSettings ] = useState( SETTINGS ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ simple.title }>
                <Toggle defaultChecked label={ simple.dark } />
                <Toggle label={ simple.alerts } />
            </ExampleCard>

            <ExampleCard title={ position.title }>
                <Toggle defaultChecked label={ position.left }  labelPosition="left" />
                <Toggle defaultChecked label={ position.right } labelPosition="right" />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" text={ inline.text } title={ inline.title }>
                <Toggle defaultChecked label={ inline.spread } />
                <Toggle defaultChecked inline label={ inline.left } />
                <Toggle defaultChecked inline label={ inline.right } labelPosition="right" />
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( size => <Toggle defaultChecked key={ size } label={ size } size={ size } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { COLORS.map( color => <Toggle color={ color } defaultChecked key={ color } label={ color } /> ) }
            </ExampleCard>

            <ExampleCard title={ helper.title }>
                <Toggle helper={ helper.autosaveHelp } label={ helper.autosave } />
                <Toggle color="success" helper={ helper.twoStepsHelp } label={ helper.twoSteps } />
            </ExampleCard>

            <ExampleCard title={ error.title }>
                <Toggle error={ error.cookiesError }  label={ error.cookies } />
                <Toggle error={ error.locationError } label={ error.location } />
            </ExampleCard>

            <ExampleCard title={ disabled.title }>
                <Toggle disabled label={ disabled.off } />
                <Toggle defaultChecked disabled label={ disabled.on } />
            </ExampleCard>

            <ExampleCard text={ partial.text } title={ partial.title }>
                <Toggle color="primary" indeterminate label={ partial.label } />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ controlled.title }>
                <Toggle checked={ checked } color="primary" inline label={ controlled.label } onChange={ event => setChecked( event.target.checked ) } />
                <div className="flex items-center gap-2 text-sm">
                    <span>{ controlled.state }</span>
                    <Badge color={ checked ? 'success' : 'neutral' }>{ checked ? controlled.on : controlled.off }</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button onClick={ () => setChecked( true ) } size="sm">{ controlled.check }</Button>
                    <Button onClick={ () => setChecked( false ) } size="sm">{ controlled.uncheck }</Button>
                    <Button color="primary" onClick={ () => setChecked( !checked ) } size="sm">{ controlled.toggle }</Button>
                </div>
            </ExampleCard>

            <ExampleCard title={ group.title }>
                <fieldset className={ FIELDSET }>
                    <legend className="fieldset-legend">{ group.legend }</legend>
                    <div className="flex flex-col gap-2">
                        { Object.keys( SETTINGS ).map( name => (
                            <Toggle
                                checked  = { settings[ name ] }
                                color    = "primary"
                                key      = { name }
                                label    = { group[ name ] }
                                onChange = { event => setSettings( { ...settings , [ name ] : event.target.checked } ) }
                            />
                        ) ) }
                    </div>
                </fieldset>
            </ExampleCard>

            <ExampleCard title={ grid.title }>
                <fieldset className={ FIELDSET }>
                    <legend className="fieldset-legend">{ grid.legend }</legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        { FEATURES.map( ( { color , name , on } ) => (
                            <Toggle color={ color } defaultChecked={ on } key={ name } label={ grid[ name ] } />
                        ) ) }
                    </div>
                </fieldset>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-3">

                    <Sample title={ uses.account.title }>
                        <div className={ FRAME }>
                            { Object.entries( ACCOUNT ).map( ( [ name , on ] ) => (
                                <Toggle color="primary" defaultChecked={ on } helper={ uses.account[ `${ name }Text` ] } key={ name } label={ uses.account[ name ] } />
                            ) ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.quick.title }>
                        <div className="grid grid-cols-2 gap-3">
                            { QUICK.map( ( { color , icon , name , on } ) => (
                                <div className="flex flex-col items-center gap-2 rounded-box bg-base-100 p-4 text-center shadow-sm" key={ name }>
                                    <span className="text-2xl">{ icon }</span>
                                    <span className="text-sm font-semibold">{ uses.quick[ name ] }</span>
                                    <Toggle aria-label={ uses.quick[ name ] } color={ color } defaultChecked={ on } size="sm" />
                                </div>
                            ) ) }
                        </div>
                    </Sample>

                    <Sample title={ uses.privacy.title }>
                        <div className={ FRAME }>
                            { Object.entries( PRIVACY ).map( ( [ name , on ] ) => (
                                <Toggle color="primary" defaultChecked={ on } key={ name } label={ uses.privacy[ name ] } size="sm" />
                            ) ) }
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

ToggleDemo.displayName = 'ToggleDemo' ;

export default ToggleDemo ;
