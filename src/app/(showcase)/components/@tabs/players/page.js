'use client' ;

/**
 * The lab's page of the videos : the player, and the choice of an image.
 *
 * Its copy lives in `@locale/app/lab/players` and the demos' in
 * `@locale/demo/players/videoPlayer` and `@locale/demo/media/videoFramePicker`, so the page follows the language switch
 * like every other one.
 *
 * @module app/(showcase)/components/@tabs/players/page
 */

import Container from '@/display/Container' ;
import Page      from '@/display/Page' ;

import I18nMetas from '@/components/i18n/I18nMetas' ;
import useI18n   from '@/contexts/locale/useI18n' ;

import VideoFramePickerDemo from '@/demo/media/VideoFramePickerDemo' ;
import VideoPlayerDemo      from '@/demo/players/VideoPlayerDemo' ;

/**
 * Players showcase page.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.players'] - Dot notation path to the page locale.
 */
const PlayersShowcase = ( { path = 'app.lab.players' } = {} ) =>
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

            <VideoPlayerDemo />
            <VideoFramePickerDemo />

        </Page>
    ) ;
} ;

export default PlayersShowcase ;
