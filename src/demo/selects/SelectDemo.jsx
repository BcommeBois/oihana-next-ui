'use client' ;

/**
 * SelectDemo — `Select`, the browser's own list, with a name, a help text, an error or a button.
 *
 * @module demo/selects/SelectDemo
 */

import { useMemo , useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import { MdClose } from 'react-icons/md' ;

import Button from '@/components/Button' ;
import Select from '@/components/selects/Select' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import Sample      from '@/demo/Sample' ;

import useNumberFormat from '@/hooks/useNumberFormat' ;

import styles from '@/components/inputs/styles/InputActions.module.css' ;

const COLORS = [ 'primary' , 'secondary' , 'accent' , 'neutral' , 'info' , 'success' , 'warning' , 'error' ] ;
const SIZES  = [ 'xs' , 'sm' , 'md' , 'lg' , 'xl' ] ;

const BROWSERS  = [ 'Chrome' , 'Firefox' , 'Safari' , 'Edge' ] ;
const COUNTRIES = [ 'FR' , 'US' , 'JP' , 'CA' ] ;
const FONTS     = [ 'Inter' , 'Poppins' , 'Raleway' ] ;
const LANGUAGES = [ 'JavaScript' , 'TypeScript' , 'Python' , 'Rust' , 'Go' ] ;
const NUMBERS   = [ 1 , 2 , 3 ] ;
const SPEECHES  = [ 'English' , 'Français' , '日本語' ] ;
const STATUSES  = [ 'active' , 'pending' , 'done' ] ;
const ZONES     = [ 'UTC-8 (PST)' , 'UTC+0 (GMT)' , 'UTC+1 (CET)' , 'UTC+9 (JST)' ] ;

/**
 * The options of a list, after a first one that names what to choose.
 *
 * @param {string} first
 * @param {Array<[ string , string ]>} entries - The value and the text of each option.
 * @param {boolean} [disabled=true] - Whether the first one may not be chosen again.
 * @returns {React.ReactNode}
 */
const toOptions = ( first , entries , disabled = true ) => (
    <>
        <option disabled={ disabled } value="">{ first }</option>
        { entries.map( ( [ value , text ] ) => <option key={ value } value={ value }>{ text }</option> ) }
    </>
) ;

/**
 * Entries whose text is the value itself.
 *
 * @param {string[]} values
 * @returns {Array<[ string , string ]>}
 */
const asIs = values => values.map( value => [ value , value ] ) ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.forms.select'] - Dot notation path to the demo locale.
 */
const SelectDemo = ( { path = 'demo.forms.select' } ) =>
{
    const t = useI18n( path ) ;

    const { actions , controlled , disabled , error , fieldset , ghost , helper , label , native , pick , uses , validator } = t ;
    const { profile , sort } = uses ;

    const { locale } = useNumberFormat() ;

    const [ language , setLanguage ] = useState( '' ) ;
    const [ status   , setStatus   ] = useState( '' ) ;

    const countries = useMemo( () =>
    {
        const names = new Intl.DisplayNames( [ locale ] , { type : 'region' } ) ;
        return COUNTRIES.map( code => [ code , names.of( code ) ] ) ;
    }
    , [ locale ] ) ;

    const colors = toOptions( pick.color , Object.entries( t.colorNames ) ) ;
    const fruits = toOptions( pick.fruit , Object.entries( t.fruits ) ) ;
    const themes = toOptions( pick.theme , Object.entries( t.themes ) ) ;

    return (
        <div className="grid items-start gap-6 lg:grid-cols-2">

            <ExampleCard title={ t.simple }>
                <Select defaultValue="">{ colors }</Select>
            </ExampleCard>

            <ExampleCard title={ label.title }>
                <Select defaultValue="" label={ label.label }>{ colors }</Select>
            </ExampleCard>

            <ExampleCard title={ ghost.title }>
                <Select defaultValue="" label={ ghost.label } style="ghost">{ toOptions( pick.font , asIs( FONTS ) ) }</Select>
            </ExampleCard>

            <ExampleCard title={ fieldset.title }>
                <Select defaultValue="" helper={ fieldset.helper } legend={ fieldset.legend } useFieldset>{ toOptions( pick.browser , asIs( BROWSERS ) ) }</Select>
            </ExampleCard>

            <ExampleCard title={ t.colors }>
                <div className="grid gap-4 sm:grid-cols-2">
                    { COLORS.map( color => <Select color={ color } defaultValue="" key={ color } label={ color }>{ fruits }</Select> ) }
                </div>
            </ExampleCard>

            <ExampleCard title={ t.sizes }>
                { SIZES.map( size => <Select defaultValue="" key={ size } label={ size } size={ size }>{ fruits }</Select> ) }
            </ExampleCard>

            <ExampleCard title={ disabled.title }>
                <Select disabled label={ disabled.label }>
                    <option>{ disabled.option }</option>
                </Select>
            </ExampleCard>

            <ExampleCard title={ error.title }>
                <Select defaultValue="" error={ error.text } label={ error.label } required>{ toOptions( pick.country , countries ) }</Select>
            </ExampleCard>

            <ExampleCard title={ helper.title }>
                <Select defaultValue="" helper={ helper.text } label={ helper.label }>{ themes }</Select>
            </ExampleCard>

            <ExampleCard title={ actions.title }>
                <Select
                    actions  =
                    {
                        <Button aria-label={ actions.clear } className={ styles.btnInput } onClick={ () => setStatus( '' ) } shape="square">
                            <MdClose aria-hidden="true" />
                        </Button>
                    }
                    label    = { actions.label }
                    onChange = { event => setStatus( event.target.value ) }
                    value    = { status }
                >
                    { toOptions( pick.status , STATUSES.map( name => [ name , actions[ name ] ] ) ) }
                </Select>
            </ExampleCard>

            <ExampleCard title={ controlled.title }>
                <Select
                    helper   = { language ? format( controlled.chosen , language ) : controlled.none }
                    label    = { controlled.label }
                    onChange = { event => setLanguage( event.target.value ) }
                    value    = { language }
                >
                    { toOptions( pick.language , asIs( LANGUAGES ) , false ) }
                </Select>
            </ExampleCard>

            <ExampleCard title={ validator.title }>
                <Select label={ validator.label } required useValidator validatorHint={ validator.hint }>
                    { toOptions( pick.option , NUMBERS.map( value => [ String( value ) , format( validator.option , value ) ] ) , false ) }
                </Select>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ native.title }>
                <Select className="[&_select]:appearance-none" defaultValue="" label={ native.label }>{ colors }</Select>
            </ExampleCard>

            <ExampleCard className="lg:col-span-2" title={ uses.title }>

                <Sample title={ profile.title }>
                    <div className="flex flex-col gap-4 rounded-box bg-base-100 p-6 shadow-sm">
                        <div className="grid gap-4 md:grid-cols-2">
                            <Select label={ profile.country } required>{ toOptions( pick.country , countries , false ) }</Select>
                            <Select color="primary" label={ profile.language }>{ toOptions( pick.speech , asIs( SPEECHES ) , false ) }</Select>
                            <Select color="secondary" label={ profile.zone }>{ toOptions( pick.zone , asIs( ZONES ) , false ) }</Select>
                            <Select color="accent" defaultValue="auto" label={ profile.theme }>{ themes }</Select>
                        </div>
                        <Button className="self-end" color="primary">{ profile.save }</Button>
                    </div>
                </Sample>

                <Sample title={ sort.title }>
                    <div className="flex flex-wrap items-end gap-4">
                        <Select className="w-48" label={ sort.by } size="sm">
                            <option value="name">{ sort.name }</option>
                            <option value="date">{ sort.date }</option>
                            <option value="size">{ sort.size }</option>
                        </Select>
                        <Select className="w-40" label={ sort.order } size="sm">
                            <option value="asc">{ sort.asc }</option>
                            <option value="desc">{ sort.desc }</option>
                        </Select>
                        <Button color="primary" size="sm">{ sort.apply }</Button>
                    </div>
                </Sample>

            </ExampleCard>

        </div>
    ) ;
} ;

SelectDemo.displayName = 'SelectDemo' ;

export default SelectDemo ;
