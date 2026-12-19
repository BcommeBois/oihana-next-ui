'use client' ;

import { useState } from 'react' ;

import { MdDescription , MdInsights , MdPercent , MdTimer , MdTrendingUp } from 'react-icons/md' ;

import Container from '@/display/Container' ;

import StatBand from '@/components/stats/StatBand' ;
import StatTile from '@/components/stats/StatTile' ;

import useI18n from '@/contexts/locale/useI18n' ;

/**
 * The made-up figures of the demo, with their glyphs.
 */
const FIGURES = Object.freeze(
[
    { id : 'visits'   , icon : MdInsights    , value : '12 480' , href : '/components/stat?tile=visits' } ,
    { id : 'pages'    , icon : MdDescription , value : '38 211' } ,
    { id : 'duration' , icon : MdTimer       , value : '2 min 41' , href : '/components/stat?tile=duration' } ,
    { id : 'bounce'   , icon : MdPercent     , value : '41 %' } ,
] ) ;

/**
 * StatBand demo : four figures, two of them links ; the count of tiles chosen
 * by the reader, to watch the columns follow ; a band with its columns set.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.stats.statBand'] - The demo's locale.
 */
const StatBandDemo = ( { path = 'demo.stats.statBand' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ count , setCount ] = useState( FIGURES.length ) ;

    const tile = ( { id , icon , value , href } , key = id ) => (
        <StatTile href={ href } icon={ icon } key={ key } title={ t[ id ] }>
            <span className="text-2xl font-semibold tabular-nums">{ value }</span>
            { id === 'visits' && (
                <span className="flex items-center gap-1 text-xs text-success">
                    <MdTrendingUp aria-hidden />
                    { t.trend }
                </span>
            ) }
            { href && <span className="text-xs text-base-content/50">{ t.link }</span> }
        </StatTile>
    ) ;

    return (
        <Container className="flex flex-col gap-4 bg-base-200/60 p-4 sm:p-8 rounded-box" maxWidth="max-w-5xl">

            <h2 className="text-3xl font-bold">{ t.title }</h2>
            <p className="text-sm opacity-70">{ t.description }</p>

            <div className="flex items-center gap-3">
                <span className="text-sm">{ t.tiles }</span>
                <div className="join">
                    { [ 1 , 2 , 3 , 4 ].map( value => (
                        <button
                            className = { `btn join-item btn-sm ${ value === count ? 'btn-primary' : '' }` }
                            key       = { value }
                            onClick   = { () => setCount( value ) }
                            type      = "button"
                        >
                            { value }
                        </button>
                    ) ) }
                </div>
            </div>

            <StatBand>
                { FIGURES.slice( 0 , count ).map( figure => tile( figure ) ) }
            </StatBand>

            <p className="text-sm opacity-70">{ t.custom }</p>

            <StatBand columns={ { base : 2 , sm : 3 , xl : 6 } }>
                { [ ...FIGURES , ...FIGURES.slice( 0 , 2 ) ].map( ( figure , index ) => tile( { ...figure , href : undefined } , `${ figure.id }-${ index }` ) ) }
            </StatBand>

        </Container>
    ) ;
} ;

StatBandDemo.displayName = 'StatBandDemo' ;

export default StatBandDemo ;
