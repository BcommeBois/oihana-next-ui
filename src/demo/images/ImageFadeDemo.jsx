'use client' ;

/**
 * ImageFadeDemo — the `fade` of `Picture` and `IconTile`, on a list whose
 * images come late : one the browser already has, one that does not exist, and
 * the setting that turns every fade off.
 *
 * @module demo/images/ImageFadeDemo
 */

import { useState } from 'react' ;

import { MdHelpOutline , MdRefresh } from 'react-icons/md' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Button from '@/components/Button' ;
import Toggle from '@/components/checkboxes/Toggle' ;

import IconTile from '@/components/icons/IconTile' ;
import Picture  from '@/components/images/Picture' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import imageFade from '@/themes/helpers/imageFade' ;

const COLORS = [ '#2563EB' , '#16A34A' , '#7C3AED' , '#F97316' , '#0D9488' ] ;

/** The row whose files keep the same address from one run to the next. */
const KEPT = 2 ;

/** The row whose files do not exist. */
const MISSING = 4 ;

const ROWS = Array.from( { length : 20 } , ( _ , row ) => row ) ;

/**
 * The address of a file of a row.
 *
 * @param {'icon'|'photo'} kind
 * @param {number} row
 * @param {string} run - Changes the address, so that the browser asks for it again.
 * @returns {string}
 */
const addressOf = ( kind , row , run ) =>
{
    if ( row === MISSING )
    {
        return `/api/images/missing?kind=${ kind }&run=${ run }` ;
    }

    return row === KEPT
        ? `/api/images/slow?kind=${ kind }&row=${ row }`
        : `/api/images/slow?kind=${ kind }&row=${ row }&delay=${ 200 + ( row * 170 ) % 700 }&run=${ run }` ;
} ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.images.fade'] - Dot notation path to the demo locale.
 */
const ImageFadeDemo = ( { path = 'demo.images.fade' } ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ fade , setFade ] = useState( true ) ;
    const [ off  , setOff  ] = useState( false ) ;
    const [ run  , setRun  ] = useState( null ) ;

    // Another address at each run, on another visit too.
    const start = () => setRun( Date.now().toString( 36 ) ) ;

    const nameOf = row => ( { [ KEPT ] : t.kept , [ MISSING ] : t.missing } )[ row ] ?? format( t.row ?? '{0}' , row + 1 ) ;

    return (
        <Container className="flex flex-col gap-4 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-6xl">

            <h2 className="text-2xl font-semibold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.text }</p>

            <div className="flex flex-wrap items-center gap-6">
                <Button color="primary" icon={ MdRefresh } onClick={ start } size="sm">{ run ? t.again : t.start }</Button>
                <Toggle checked={ fade } color="primary" inline label={ t.fade } onChange={ event => setFade( event.target.checked ) } />
                <Toggle checked={ off } color="primary" inline label={ t.off } onChange={ event => setOff( event.target.checked ) } />
            </div>

            { run && (
                <ul className="grid gap-x-8 rounded-box bg-base-100 p-4 sm:grid-cols-2" key={ run } style={ off ? imageFade( 0 ) : undefined }>
                    { ROWS.map( row => (
                        <li className="flex items-center gap-3 py-1.5 text-sm" key={ row }>
                            <IconTile
                                color    = { COLORS[ row % COLORS.length ] }
                                fade     = { fade }
                                fallback = { <MdHelpOutline className="size-full" /> }
                                size     = "lg"
                                src      = { addressOf( 'icon' , row , run ) }
                            />
                            <Picture
                                unoptimized
                                alt         = ""
                                className   = "size-10 shrink-0 overflow-hidden rounded-field"
                                fade        = { fade }
                                height      = { 40 }
                                loading     = "eager"
                                loadingSize = "sm"
                                src         = { addressOf( 'photo' , row , run ) }
                                width       = { 40 }
                            />
                            { nameOf( row ) }
                        </li>
                    ) ) }
                </ul>
            ) }

            <p className="text-xs text-base-content/60">{ t.note }</p>

        </Container>
    ) ;
} ;

ImageFadeDemo.displayName = 'ImageFadeDemo' ;

export default ImageFadeDemo ;
