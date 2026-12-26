'use client' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import TrackingDemo from '@/demo/scenarios/ecommerce/TrackingDemo' ;

/**
 * Order tracking scenario page — two parcels, their journal and the map.
 *
 * @param {Object} props
 * @param {string} [props.path='app.scenarios.ecommerce.tracking'] - Dot notation path to the page locale.
 */
const TrackingScenario = ( { path = 'app.scenarios.ecommerce.tracking' } = {} ) =>
{
    const { description , title } = useI18n( path ) ?? {} ;

    return (
        <Page full className='gap-8'>

            <I18nMetas path={ path } />

            <Container className="text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>
                <p className="text-base-content/60 mt-2 italic">
                    { description }
                </p>
            </Container>

            <TrackingDemo />

        </Page>
    ) ;
} ;

export default TrackingScenario ;
