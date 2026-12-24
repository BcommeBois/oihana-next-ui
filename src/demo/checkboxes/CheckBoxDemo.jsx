'use client' ;

/**
 * CheckBoxDemo — `Checkbox`, to choose one answer, several or none.
 *
 * @module demo/checkboxes/CheckBoxDemo
 */

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge    from '@/components/Badge' ;
import Button   from '@/components/Button' ;
import Checkbox from '@/components/checkboxes/Checkbox' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

/**
 * The messages a reader may receive, by the key of their name.
 * @type {Object<string, boolean>}
 */
const MESSAGES = { notifications : true , updates : false , marketing : false } ;

/**
 * The features of the grid, by the key of their name.
 * @type {Object<string, boolean>}
 */
const FEATURES = { dark : true , analytics : false , autosave : true , twoSteps : false , api : false , export : true } ;

const CATEGORIES = { electronics : true , furniture : false , clothing : true } ;

const LOW_PRICE  = 50 ;
const HIGH_PRICE = 100 ;

const FIELDSET = 'fieldset rounded-box border border-base-300 bg-base-100 p-4' ;
const FRAME    = 'flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.checkbox'] - Dot notation path to the demo locale.
 */
const CheckBoxDemo = ( { path = 'demo.forms.checkbox' } ) =>
{
    const t = useI18n( path ) ;

    const { controlled , disabled , error , grid , group , helper , partial , position , simple , uses } = t ;

    const { formatNumber } = useNumberFormat() ;

    const [ checked  , setChecked  ] = useState( true ) ;
    const [ messages , setMessages ] = useState( MESSAGES ) ;
    const [ terms    , setTerms    ] = useState( false ) ;

    const euros = value => formatNumber( value , { currency : 'EUR' , maximumFractionDigits : 0 , style : 'currency' } ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ simple.title }>
                <Checkbox defaultChecked label={ simple.remember } />
                <Checkbox label={ simple.terms } />
            </ExampleCard>

            <ExampleCard title={ position.title }>
                <Checkbox defaultChecked label={ position.right } labelPosition="right" />
                <Checkbox defaultChecked label={ position.left }  labelPosition="left" />
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( size => <Checkbox defaultChecked key={ size } label={ size } size={ size } /> ) }
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                { COLORS.map( color => <Checkbox color={ color } defaultChecked key={ color } label={ color } /> ) }
            </ExampleCard>

            <ExampleCard title={ helper.title }>
                <Checkbox helper={ helper.newsHelp } label={ helper.news } />
                <Checkbox color="info" helper={ helper.alertsHelp } label={ helper.alerts } />
            </ExampleCard>

            <ExampleCard title={ error.title }>
                <Checkbox error={ error.termsError } label={ error.terms } />
                <Checkbox error={ error.joinError }  label={ error.join } />
            </ExampleCard>

            <ExampleCard title={ disabled.title }>
                <Checkbox disabled label={ disabled.off } />
                <Checkbox defaultChecked disabled label={ disabled.on } />
            </ExampleCard>

            <ExampleCard text={ partial.text } title={ partial.title }>
                <Checkbox color="primary" indeterminate label={ partial.all } />
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ controlled.title }>
                <Checkbox checked={ checked } color="primary" label={ controlled.label } onChange={ event => setChecked( event.target.checked ) } />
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
                        { Object.keys( MESSAGES ).map( name => (
                            <Checkbox
                                checked  = { messages[ name ] }
                                key      = { name }
                                label    = { group[ name ] }
                                onChange = { event => setMessages( { ...messages , [ name ] : event.target.checked } ) }
                            />
                        ) ) }
                    </div>
                </fieldset>
            </ExampleCard>

            <ExampleCard title={ grid.title }>
                <fieldset className={ FIELDSET }>
                    <legend className="fieldset-legend">{ grid.legend }</legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        { Object.entries( FEATURES ).map( ( [ name , on ] ) => (
                            <Checkbox color="primary" defaultChecked={ on } key={ name } label={ grid[ name ] } />
                        ) ) }
                    </div>
                </fieldset>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>
                <div className="grid items-start gap-8 md:grid-cols-3">

                    <Sample title={ uses.login.title }>
                        <div className={ FRAME }>
                            <input aria-label={ uses.login.email }    className="input input-primary w-full" placeholder={ uses.login.email }    type="email" />
                            <input aria-label={ uses.login.password } className="input input-primary w-full" placeholder={ uses.login.password } type="password" />
                            <Checkbox label={ uses.login.remember } size="sm" />
                            <Button color="primary">{ uses.login.submit }</Button>
                        </div>
                    </Sample>

                    <Sample title={ uses.signup.title }>
                        <div className={ FRAME }>
                            <Checkbox
                                checked  = { terms }
                                color    = "primary"
                                error    = { terms ? '' : uses.signup.error }
                                label    = { uses.signup.terms }
                                onChange = { event => setTerms( event.target.checked ) }
                            />
                            <Button color="primary" disabled={ !terms }>{ uses.signup.submit }</Button>
                        </div>
                    </Sample>

                    <Sample title={ uses.filters.title }>
                        <div className={ FRAME }>
                            <div className="flex flex-col gap-2">
                                <p className="font-semibold">{ uses.filters.category }</p>
                                { Object.entries( CATEGORIES ).map( ( [ name , on ] ) => (
                                    <Checkbox defaultChecked={ on } key={ name } label={ uses.filters[ name ] } size="sm" />
                                ) ) }
                            </div>
                            <div className="flex flex-col gap-2">
                                <p className="font-semibold">{ uses.filters.price }</p>
                                <Checkbox label={ format( uses.filters.under , euros( LOW_PRICE ) ) } size="sm" />
                                <Checkbox defaultChecked label={ format( uses.filters.between , euros( LOW_PRICE ) , euros( HIGH_PRICE ) ) } size="sm" />
                                <Checkbox label={ format( uses.filters.over , euros( HIGH_PRICE ) ) } size="sm" />
                            </div>
                            <Button color="primary" size="sm">{ uses.filters.apply }</Button>
                        </div>
                    </Sample>

                </div>
            </ExampleCard>

        </div>
    ) ;
} ;

CheckBoxDemo.displayName = 'CheckBoxDemo' ;

export default CheckBoxDemo ;
