'use client' ;

import { MdDownload } from 'react-icons/md' ;

import List    from '@/components/lists/List' ;
import ListRow from '@/components/lists/ListRow' ;

import AudioPlayer from '@/components/players/AudioPlayer' ;
import MediaButton from '@/components/players/controls/MediaButton' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import bunnyPeaks from './bunnyPeaks' ;

/**
 * The sound of the trailer of an open film, its image, and its length in seconds.
 */
const SOUND = '/sounds/bunny.m4a' ;

const ARTWORK = '/videos/bunny.jpg' ;

const DURATION = 33 ;

/**
 * Where each row of the list starts, in seconds.
 */
const STARTS = [ 0 , 12 , 24 ] ;

/**
 * An address where there is nothing.
 */
const MISSING = '/sounds/missing.m4a' ;

/**
 * The credit asked for by the licence of the film, CC-BY 3.0.
 */
const CREDIT = '(c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ;

/**
 * The keys of the player, and the label of each.
 */
const SHORTCUTS =
[
    { id : 'play'   , keys : [ 'Space' , 'K' ] } ,
    { id : 'skip'   , keys : [ '←' , '→' ] } ,
    { id : 'jump'   , keys : [ 'J' , 'L' ] } ,
    { id : 'volume' , keys : [ '↑' , '↓' ] } ,
    { id : 'mute'   , keys : [ 'M' ] } ,
    { id : 'tenths' , keys : [ '0' , '9' ] } ,
] ;

/**
 * A section of the demo : its title, a sentence, and what it shows.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {React.ReactNode} [props.description]
 * @param {React.ReactNode} props.title
 * @returns {JSX.Element}
 */
const Section = ( { children , description , title } ) => (
    <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold border-b-2 border-primary pb-2">
            { title }
        </h3>
        { description && <p className="text-base-content/70">{ description }</p> }
        { children }
    </div>
) ;

/**
 * Lab demo of the audio player : complete, with its waveform, in the rows of a
 * list, without a title, on a missing file, and playing along with another.
 *
 * @module demo/players/AudioPlayerDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.players.audioPlayer'] - Dot notation path to the demo locale.
 */
const AudioPlayerDemo = ( { path = 'demo.players.audioPlayer' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const full     = t.full ?? {} ;
    const waveform = t.waveform ?? {} ;

    const download = <MediaButton as="a" download href={ SOUND } icon={ MdDownload } label={ full.download } tooltipAlign="end" /> ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ full.description } title={ t.sections?.full }>
                <div className="flex max-w-xl flex-col gap-2">
                    <AudioPlayer
                        actions     = { download }
                        artwork     = { ARTWORK }
                        description = { t.soundDetail }
                        src         = { SOUND }
                        title       = { t.sound }
                    />
                    <p className="text-xs text-base-content/60">{ CREDIT }</p>
                </div>
                <p className="text-sm text-base-content/60">{ full.keys }</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    { SHORTCUTS.map( ( { id , keys } ) => (
                        <li className="flex items-center gap-1" key={ id }>
                            { keys.map( key => <kbd className="kbd kbd-sm" key={ key }>{ key }</kbd> ) }
                            <span className="ms-1">{ full.shortcuts?.[ id ] }</span>
                        </li>
                    ) ) }
                </ul>
            </Section>

            <Section description={ waveform.description } title={ t.sections?.waveform }>
                <div className="flex max-w-xl flex-col gap-4">
                    <p className="text-sm font-medium">{ waveform.given }</p>
                    <AudioPlayer artwork={ ARTWORK } description={ t.soundDetail } peaks={ bunnyPeaks } src={ SOUND } title={ t.sound } />
                    <p className="text-sm font-medium">{ waveform.row }</p>
                    <div className="rounded-box border border-base-300 bg-base-100 p-2">
                        <AudioPlayer compact duration={ DURATION } peaks={ bunnyPeaks } src={ SOUND } title={ t.sound } />
                    </div>
                    <p className="text-sm font-medium">{ waveform.read }</p>
                    <AudioPlayer src={ SOUND } title={ t.sound } waveform />
                </div>
            </Section>

            <Section description={ t.compact?.description } title={ t.sections?.compact }>
                <List className="max-w-xl bg-base-100">
                    { STARTS.map( ( start , rank ) =>
                    {
                        const name = t.compact?.rows?.[ rank ] ;

                        return (
                            <ListRow
                                content = { (
                                    <div className="flex min-w-0 flex-col gap-1">
                                        <span className="font-medium">{ name }</span>
                                        <AudioPlayer compact duration={ DURATION } src={ SOUND } startTime={ start } title={ name } />
                                    </div>
                                ) }
                                key     = { start }
                            />
                        ) ;
                    } ) }
                </List>
            </Section>

            <Section description={ t.bare?.description } title={ t.sections?.bare }>
                <AudioPlayer className="max-w-md" controls={ { rate : false } } src={ SOUND } />
            </Section>

            <Section description={ t.error?.description } title={ t.sections?.error }>
                <AudioPlayer actions={ download } className="max-w-xl" src={ MISSING } title={ t.sound } />
            </Section>

            <Section description={ t.free?.description } title={ t.sections?.free }>
                <AudioPlayer className="max-w-xl" exclusive={ false } src={ SOUND } title={ t.sound } />
            </Section>

        </Container>
    ) ;
} ;

export default AudioPlayerDemo ;
