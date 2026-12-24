/**
 * FlagMenu demo component.
 *
 * @module demo/menus/FlagMenuDemo
 */

import { useState } from 'react' ;

import FlagMenu from '@/components/menus/FlagMenu' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.menus.flagMenu'] - Dot notation path to the demo locale.
 */
const FlagMenuDemo = ( { path = 'demo.menus.flagMenu' } ) =>
{
    const t = useI18n( path ) ;

    const [ currentLang , setCurrentLang ] = useState( 'fr' ) ;
    const [ customLang  , setCustomLang  ] = useState( 'es' ) ;

    const current = { lang : currentLang , onChange : setCurrentLang } ;

    return (
        <>

            <ExampleCard title={ t.usual }>
                <FlagMenu { ...current } showLabel showTooltip />
            </ExampleCard>

            <ExampleCard title={ t.noLabel }>
                <FlagMenu { ...current } showLabel={ false } showTooltip />
            </ExampleCard>

            <ExampleCard title={ t.noTooltip }>
                <FlagMenu { ...current } showLabel showTooltip={ false } />
            </ExampleCard>

            <ExampleCard title={ t.color }>
                <FlagMenu { ...current } showLabel showTooltip tooltipColor="primary" tooltipPosition="top" />
            </ExampleCard>

            <ExampleCard title={ t.vertical }>
                <FlagMenu { ...current } orientation="vertical" showLabel showTooltip />
            </ExampleCard>

            <ExampleCard title={ t.indicators }>
                <FlagMenu { ...current } indicators={{ en : true , fr : false }} showLabel showTooltip />
            </ExampleCard>

            <ExampleCard title={ t.languages }>
                <FlagMenu
                    lang      = { customLang }
                    languages = { [ 'fr' , 'en' , 'es' , 'de' , 'it' ] }
                    onChange  = { setCustomLang }
                    showLabel
                    showTooltip
                />
            </ExampleCard>

            <ExampleCard title={ t.disabled }>
                <FlagMenu { ...current } disabled showLabel showTooltip />
            </ExampleCard>

        </>
    ) ;
} ;

export default FlagMenuDemo ;
