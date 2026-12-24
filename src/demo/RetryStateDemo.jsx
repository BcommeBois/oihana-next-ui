'use client' ;

/**
 * RetryStateDemo — `RetryState`, what a block shows when a read has failed.
 *
 * @module demo/RetryStateDemo
 */

import { useState } from 'react' ;

import { MdSearchOff } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button     from '@/components/Button' ;
import RetryState from '@/components/RetryState' ;

import useI18n from '@/contexts/locale/useI18n' ;

import ExampleCard from '@/demo/ExampleCard' ;
import RichText    from '@/demo/RichText' ;

/**
 * A block with its own retry : the second try works.
 *
 * @param {Object} props
 * @param {Object} props.t - The texts of the example.
 */
const OwnRetryExample = ( { t } ) =>
{
    const [ attempts , setAttempts ] = useState( 1 ) ;

    if ( attempts > 1 )
    {
        return (
            <div className="flex flex-wrap items-center gap-3 rounded-box border border-base-300 p-6 text-sm">
                { format( t.done , attempts ) }
                <Button onClick={ () => setAttempts( 1 ) } size="sm" style="outline">{ t.again }</Button>
            </div>
        ) ;
    }

    return (
        <RetryState
            description = { t.description }
            onRetry     = { () => setAttempts( count => count + 1 ) }
            size        = "md"
            title       = { t.name }
        />
    ) ;
} ;

OwnRetryExample.displayName = 'OwnRetryExample' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.display.retryState'] - Dot notation path to the demo locale.
 */
const RetryStateDemo = ( { path = 'demo.display.retryState' } ) =>
{
    const { named , off , own , text , usual } = useI18n( path ) ;

    return (
        <div className="flex flex-col gap-6">

            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">RetryState</h2>
                <p className="text-sm text-base-content/70"><RichText>{ text }</RichText></p>
            </div>

            <div className="grid items-start gap-6 md:grid-cols-2">

                <ExampleCard title={ usual }>
                    <RetryState />
                </ExampleCard>

                <ExampleCard title={ named.title }>
                    <RetryState description={ named.description } icon={ <MdSearchOff /> } size="md" title={ named.name } />
                </ExampleCard>

                <ExampleCard text={ own.text } title={ own.title }>
                    <OwnRetryExample t={ own } />
                </ExampleCard>

                <ExampleCard title={ off.title }>
                    <RetryState description={ off.description } showRetry={ false } size="md" title={ off.name } />
                </ExampleCard>

            </div>

        </div>
    ) ;
} ;

RetryStateDemo.displayName = 'RetryStateDemo' ;

export default RetryStateDemo ;
