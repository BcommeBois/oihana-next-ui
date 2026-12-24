'use client' ;

/**
 * The lab's page of the sounds : the player, the recorder of a voice, and the trimmer.
 *
 * Its copy lives in `@locale/app/lab/sounds` and the demos' in
 * `@locale/demo/players/audioPlayer`, `@locale/demo/media/audioRecorder` and
 * `@locale/demo/media/audioTrimmer`.
 *
 * @module app/(showcase)/components/@tabs/sounds/page
 */

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import AudioRecorderDemo from '@/demo/media/AudioRecorderDemo' ;
import AudioTrimmerDemo  from '@/demo/media/AudioTrimmerDemo' ;
import AudioPlayerDemo   from '@/demo/players/AudioPlayerDemo' ;

/**
 * Sounds showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.sounds'] - Dot notation path to the page locale.
 */
const SoundsShowcase = ( { path = 'app.lab.sounds' } = {} ) =>
{
    const { description , title } = useI18n( path ) ?? {} ;

    return (
        <Page full className='gap-8'>

            <I18nMetas path={ path } />

            <Container className="flex flex-col gap-4 text-center" maxWidth="max-w-4xl">
                <h1 className="text-4xl font-bold bg-linear-to-r from-secondary to-primary inline-block text-transparent bg-clip-text">
                    { title }
                </h1>

                <p className="text-base-content/70 text-lg max-w-2xl mx-auto">
                    { description }
                </p>
            </Container>

            <AudioPlayerDemo />
            <AudioRecorderDemo />
            <AudioTrimmerDemo />

        </Page>
    ) ;
} ;

export default SoundsShowcase ;
