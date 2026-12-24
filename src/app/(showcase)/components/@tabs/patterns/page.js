'use client' ;

import leading from 'vegas-js-core/src/numbers/leading' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import SeasonSkinDemo from '@/demo/backgrounds/SeasonSkinDemo' ;

import RichText     from '@/demo/RichText' ;
import ShowcasePage from '@/demo/ShowcasePage' ;

import getBackgroundPattern , { patterns } from '@/themes/effects/backgroundPattern' ;

import cn from '@/themes/helpers/cn' ;

/**
 * Patterns showcase page : every background pattern, with its name and its number.
 *
 * @param {Object} props
 * @param {string} [props.path='app.lab.patterns'] - Dot notation path to the page locale.
 */
const PatternsPage = ( { path = 'app.lab.patterns' } ) =>
{
    const t = useI18n( path ) ;

    return (
        <ShowcasePage path={ path }>

            <SeasonSkinDemo />

            <Container className="flex flex-col gap-6" maxWidth="max-w-7xl">

                <p className="text-center text-base-content/70"><RichText values={ [ patterns.length ] }>{ t.count }</RichText></p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    { patterns.map( ( pattern , index ) => (
                        <div
                            className = { cn( 'relative flex h-40 flex-col overflow-hidden rounded-lg bg-base-200 shadow-md transition-transform hover:scale-105' , getBackgroundPattern( { baseColor : 'base-content' , pattern } ) ) }
                            key       = { pattern }
                        >
                            <span className="badge badge-accent badge-sm absolute top-2 left-2 z-10">{ leading( index + 1 ) }</span>
                            <div className="mt-auto bg-base-300/90 p-3 text-base-content backdrop-blur-sm">
                                <span className="block font-mono text-sm font-bold">{ pattern }</span>
                                <code className="text-xs">pattern-{ pattern }</code>
                            </div>
                        </div>
                    ) ) }
                </div>

            </Container>

        </ShowcasePage>
    ) ;
} ;

export default PatternsPage ;
