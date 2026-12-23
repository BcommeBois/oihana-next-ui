'use client' ;

import { useState } from 'react' ;

import Container from '@/display/Container' ;

import SegmentedControl from '@/components/SegmentedControl' ;
import InputUrl         from '@/components/inputs/InputUrl' ;
import MediaEmbed       from '@/components/players/MediaEmbed' ;
import VideoPlayer      from '@/components/players/VideoPlayer' ;

import useI18n from '@/contexts/locale/useI18n' ;

const POSTER = '/videos/bunny.jpg' ;

const FILM = '/videos/bunny.mp4' ;

const YOUTUBE_FILM = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' ;

/**
 * One address of each service, and one that none of them knows. The images are the
 * lab's own : a service is not asked for its. The address of
 * Dailymotion has the number of a player, the one of its documentation.
 */
const SAMPLES = Object.freeze(
{
    youtube     : { poster : POSTER , url : YOUTUBE_FILM } ,
    vimeo       : { poster : '/posters/hills.svg' , url : 'https://vimeo.com/76979871' } ,
    soundcloud  : { poster : '/posters/sound.svg' , url : 'https://soundcloud.com/forss/flickermood' } ,
    dailymotion : { poster : '/posters/sunset.svg' , url : 'https://geo.dailymotion.com/player/xfh28.html?video=x7tgad0' } ,
    unknown     : { url : 'https://www.bigbuckbunny.org/' } ,
} ) ;

const [ FIRST ] = Object.keys( SAMPLES ) ;

/**
 * The three answers of the reader.
 */
const CONSENTS = Object.freeze( { asked : undefined , given : true , refused : false } ) ;

const [ ASKED ] = Object.keys( CONSENTS ) ;

/**
 * The credit asked for by the licence of the film, CC-BY 3.0.
 */
const CREDIT = '(c) copyright 2008, Blender Foundation / www.bigbuckbunny.org' ;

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
 * Lab demo of the videos and sounds of another site : one per service, the three
 * answers of the reader, one player at a time, and an address of one's own.
 *
 * @module demo/players/MediaEmbedDemo
 *
 * @param {Object} props
 * @param {string} [props.path='demo.players.mediaEmbed'] - Dot notation path to the demo locale.
 */
const MediaEmbedDemo = ( { path = 'demo.players.mediaEmbed' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const consents = t.consents ?? {} ;
    const own      = t.own ?? {} ;
    const samples  = t.samples ?? {} ;
    const turns    = t.turns ?? {} ;

    const [ sample , setSample ] = useState( FIRST ) ;
    const [ answer , setAnswer ] = useState( ASKED ) ;
    const [ url , setUrl ]       = useState( '' ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-7xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>

            <Section description={ samples.description } title={ t.sections?.samples }>
                <SegmentedControl
                    ariaLabel = { samples.choice }
                    items     = { Object.keys( SAMPLES ).map( key => ( { key , label : samples.names?.[ key ] ?? key } ) ) }
                    onChange  = { setSample }
                    value     = { sample }
                />
                <p className="text-sm text-base-content/70">{ samples.notes?.[ sample ] }</p>
                <MediaEmbed className="max-w-3xl" key={ sample } title={ samples.titles?.[ sample ] } { ...SAMPLES[ sample ] } />
                <p className="text-xs text-base-content/60">{ CREDIT }</p>
            </Section>

            <Section description={ consents.description } title={ t.sections?.consents }>
                <SegmentedControl
                    ariaLabel = { consents.choice }
                    items     = { Object.keys( CONSENTS ).map( key => ( { key , label : consents.names?.[ key ] ?? key } ) ) }
                    onChange  = { setAnswer }
                    value     = { answer }
                />
                <MediaEmbed className="max-w-2xl" consent={ CONSENTS[ answer ] } key={ answer } poster={ POSTER } title={ samples.titles?.youtube } url={ YOUTUBE_FILM } />
            </Section>

            <Section description={ turns.description } title={ t.sections?.turns }>
                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <VideoPlayer className="rounded-box" poster={ POSTER } src={ FILM } title={ turns.trailer } />
                    <MediaEmbed poster={ POSTER } title={ samples.titles?.youtube } url={ YOUTUBE_FILM } />
                </div>
            </Section>

            <Section description={ own.description } title={ t.sections?.own }>
                <div className="flex max-w-2xl flex-col gap-4">
                    <InputUrl label={ own.label } onChange={ setUrl } showOpenButton={ false } value={ url } />
                    <MediaEmbed url={ url } />
                </div>
            </Section>

        </Container>
    ) ;
} ;

export default MediaEmbedDemo ;
