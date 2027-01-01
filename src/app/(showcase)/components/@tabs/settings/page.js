'use client' ;

import Container from '@/display/Container' ;

import SettingsPanelDemo from '@/demo/settings/SettingsPanelDemo' ;
import ShowcasePage      from '@/demo/ShowcasePage' ;

/**
 * Settings showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.settings'] - Dot notation path to the page locale.
 */
const SettingsPage = ( { path = 'app.lab.settings' } ) =>
(
    <ShowcasePage path={ path }>

        <Container maxWidth="max-w-6xl">
            <SettingsPanelDemo />
        </Container>

    </ShowcasePage>
) ;

export default SettingsPage ;
