'use client' ;

/**
 * SettingsPanelDemo — `SettingsPanel`, as it comes, composed, and in a sheet.
 *
 * @module demo/settings/SettingsPanelDemo
 */

import { useState } from 'react' ;

import { MdDensitySmall , MdVibration , MdViewModule } from 'react-icons/md' ;

import Button           from '@/components/Button' ;
import BottomSheet      from '@/components/modals/BottomSheet' ;
import SegmentedControl from '@/components/SegmentedControl' ;
import SettingRow       from '@/components/settings/SettingRow' ;
import SettingsPanel    from '@/components/settings/SettingsPanel' ;
import ThemeSetting     from '@/components/settings/ThemeSetting' ;

import useFeedback from '@/contexts/feedback/useFeedback' ;
import useI18n     from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

const VIEWS = [ 'list' , 'grid' ] ;

/** The ground of a sheet or of a window. */
const GROUND = 'rounded-box bg-base-100 px-2 py-4' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.settings.panel'] - Dot notation path to the demo locale.
 */
const SettingsPanelDemo = ( { path = 'demo.settings.panel' } ) =>
{
    const { own , sheet , whole } = useI18n( path ) ;

    const feedback = useFeedback() ;

    const [ dense , setDense ] = useState( false ) ;
    const [ open  , setOpen  ] = useState( false ) ;
    const [ view  , setView  ] = useState( 'list' ) ;

    const hide = () => setOpen( false ) ;

    return (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

            <ExampleCard className="lg:row-span-2" text={ whole.text } title={ whole.title }>
                <SettingsPanel className={ GROUND } />
            </ExampleCard>

            <ExampleCard text={ own.text } title={ own.title }>
                <SettingsPanel className={ GROUND }>
                    <ThemeSetting />
                    { feedback && <SettingRow checked={ feedback.vibration } icon={ MdVibration } label={ own.vibration } onChange={ feedback.setVibration } /> }
                    <SettingRow checked={ dense } helper={ own.denseHelp } icon={ MdDensitySmall } label={ own.dense } onChange={ setDense } />
                    <SettingRow icon={ MdViewModule } label={ own.view }>
                        <SegmentedControl ariaLabel={ own.view } items={ VIEWS.map( key => ( { key , label : own[ key ] } ) ) } onChange={ setView } value={ view } />
                    </SettingRow>
                </SettingsPanel>
            </ExampleCard>

            <ExampleCard text={ sheet.text } title={ sheet.title }>
                <div>
                    <Button color="primary" onClick={ () => setOpen( true ) }>{ sheet.open }</Button>
                </div>
            </ExampleCard>

            { open && (
                <BottomSheet ariaLabel={ sheet.heading } onClose={ hide }>
                    <SettingsPanel onClose={ hide } title={ sheet.heading } />
                </BottomSheet>
            ) }

        </div>
    ) ;
} ;

SettingsPanelDemo.displayName = 'SettingsPanelDemo' ;

export default SettingsPanelDemo ;
