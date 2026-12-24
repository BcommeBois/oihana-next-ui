'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Badge    from '@/components/Badge' ;
import Checkbox from '@/components/checkboxes/Checkbox' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Code        from '@/demo/Code' ;
import ExampleCard from '@/demo/ExampleCard' ;

import useFakeSave , { REVERTED , SAVED , SAVING } from './useFakeSave' ;

const COLORS = { [ REVERTED ] : 'error' , [ SAVED ] : 'success' , [ SAVING ] : 'warning' } ;

const CODE = `onReorder={ items => api.saveOrder( items ) }` ;

/**
 * The example of a sortable component that saves its order.
 *
 * @module demo/sortable/SaveExample
 *
 * @param {Object} props
 * @param {Function} props.children - Draws the component from its `onReorder`.
 * @param {string} props.id - The `id` of the checkbox.
 * @param {string} [props.path='demo.shared.sortable'] - Dot notation path to the demo locale.
 */
const SaveExample = ( { children , id , path = 'demo.shared.sortable' } ) =>
{
    const t = useI18n( path ) ;

    const { fail , save , setFail , status } = useFakeSave() ;

    return (
        <ExampleCard text={ t.saveText } title={ t.saveTitle }>

            <div className="flex flex-wrap items-center gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm" htmlFor={ id }>
                    <Checkbox checked={ fail } color="error" id={ id } onChange={ event => setFail( event.target.checked ) } />
                    { t.fail }
                </label>
                { status && <Badge color={ COLORS[ status.state ] }>{ format( t[ status.state ] , status.from + 1 , status.to + 1 ) }</Badge> }
            </div>

            { children( save ) }

            <Code>{ CODE }</Code>

        </ExampleCard>
    ) ;
} ;

SaveExample.displayName = 'SaveExample' ;

export default SaveExample ;
