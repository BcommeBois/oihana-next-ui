'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge    from '@/components/Badge' ;
import Button   from '@/components/Button' ;
import Checkbox from '@/components/checkboxes/Checkbox' ;
import Toggle   from '@/components/checkboxes/Toggle' ;
import Input    from '@/components/inputs/Input' ;
import FormZone from '@/components/layouts/FormZone' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

import
{
    MdCloudOff      as OfflineIcon ,
    MdLabelOutline  as TagIcon ,
    MdNotifications as ReminderIcon ,
    MdPersonOutline as PersonIcon ,
}
from 'react-icons/md' ;

/** The ground of a dialog, where the zones are meant to sit. */
const GROUND = 'rounded-box bg-base-100 p-4' ;

/**
 * Demo of `FormZone`.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.formZone'] - Dot notation path to the demo locale.
 */
const FormZoneDemo = ( { path = 'demo.layouts.formZone' } ) =>
{
    const { bare , description , detail , end , simple , title } = useI18n( path ) ;

    const [ offline   , setOffline   ] = useState( false ) ;
    const [ reminders , setReminders ] = useState( true ) ;
    const [ tags      , setTags      ] = useState( 2 ) ;

    return (
        <Container className="flex flex-col gap-4" maxWidth="max-w-6xl">

            <h2 className="text-xl font-semibold"><RichText>{ title }</RichText></h2>
            <p className="text-sm text-base-content/70"><RichText>{ description }</RichText></p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                <ExampleCard title={ simple.title }>
                    <div className={ GROUND }>
                        <FormZone icon={ PersonIcon } title={ simple.zone }>
                            <Input label={ simple.name } />
                            <Input label={ simple.email } type="email" />
                        </FormZone>
                    </div>
                </ExampleCard>

                <ExampleCard text={ end.text } title={ end.title }>
                    <div className={ GROUND }>
                        <FormZone
                            icon     = { ReminderIcon }
                            title    = { end.zone }
                            titleEnd = {
                                <Toggle
                                    aria-label = { end.zone }
                                    checked    = { reminders }
                                    inline
                                    onChange   = { event => setReminders( event.target.checked ) }
                                    size       = "sm"
                                />
                            }
                        >
                            { reminders && <Input label={ end.email } type="email" /> }
                            { reminders && <Checkbox label={ end.copy } size="sm" /> }
                        </FormZone>
                    </div>
                </ExampleCard>

                <ExampleCard title={ detail.title }>
                    <div className={ GROUND }>
                        <FormZone
                            detail   = { tags }
                            icon     = { TagIcon }
                            title    = { detail.zone }
                            titleEnd = { <Button onClick={ () => setTags( tags + 1 ) } size="xs">{ detail.add }</Button> }
                        >
                            <div className="flex flex-wrap gap-2">
                                { Array.from( { length : tags } , ( _ , index ) => format( detail.tag , index + 1 ) ).map( tag => (
                                    <Badge key={ tag }>{ tag }</Badge>
                                ) ) }
                            </div>
                        </FormZone>
                    </div>
                </ExampleCard>

                <ExampleCard title={ bare.title }>
                    <div className={ GROUND }>
                        <FormZone
                            icon     = { OfflineIcon }
                            title    = { bare.zone }
                            titleEnd = {
                                <Toggle
                                    aria-label = { bare.zone }
                                    checked    = { offline }
                                    inline
                                    onChange   = { event => setOffline( event.target.checked ) }
                                    size       = "sm"
                                />
                            }
                        />
                    </div>
                </ExampleCard>

            </div>

        </Container>
    ) ;
} ;

FormZoneDemo.displayName = 'FormZoneDemo' ;

export default FormZoneDemo ;
