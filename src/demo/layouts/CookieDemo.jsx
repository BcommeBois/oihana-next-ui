'use client' ;

/**
 * CookieDemo — a value written with `setCookie` comes back exactly as typed.
 *
 * The raw pair shows what travels : the value encoded. The server reads it
 * back decoded (`cookies().get( key ).value`) ; this page, being a client one,
 * decodes the raw pair itself to show the same thing.
 *
 * @module demo/layouts/CookieDemo
 */

import { useState } from 'react' ;

import Button from '@/components/Button' ;

import removeCookie from '@/helpers/storage/removeCookie' ;
import setCookie    from '@/helpers/storage/setCookie' ;

import useI18n from '@/contexts/locale/useI18n' ;

import RichText from '@/demo/RichText' ;

/**
 * The cookie this demo writes.
 * @type {string}
 */
const KEY = 'lab__cookie' ;

/**
 * Samples that a raw write would have broken.
 * @type {string[]}
 */
const SAMPLES = [ '100%' , '5% off' , 'a b' , 'x;y' , 'été' ] ;

/**
 * The raw `key=value` pair of the demo cookie, or `null`.
 *
 * @returns {?string}
 */
const readRaw = () =>
    document.cookie.split( '; ' ).find( pair => pair.startsWith( `${ KEY }=` ) ) ?? null ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.layouts.cookie'] - Dot notation path to the demo locale.
 */
const CookieDemo = ( { path = 'demo.layouts.cookie' } ) =>
{
    const t = useI18n( path ) ;

    const [ typed , setTyped ] = useState( SAMPLES[ 0 ] ) ;
    const [ raw   , setRaw   ] = useState( null ) ;

    const write = ( value ) =>
    {
        setTyped( value ) ;
        setCookie( KEY , value ) ;
        setRaw( readRaw() ) ;
    } ;

    const erase = () =>
    {
        removeCookie( KEY ) ;
        setRaw( readRaw() ) ;
    } ;

    const decoded = raw === null ? null : decodeURIComponent( raw.slice( KEY.length + 1 ) ) ;

    return (
        <div className="card bg-base-200 shadow-xl">
            <div className="card-body gap-4">

                <h2 className="card-title block"><RichText>{ t.title }</RichText></h2>

                <p className="text-sm text-base-content/70">{ t.text }</p>

                <div className="flex flex-wrap gap-2">
                    { SAMPLES.map( sample => (
                        <Button
                            active      = { sample === typed }
                            activeColor = "primary"
                            key         = { sample }
                            onClick     = { () => write( sample ) }
                            size        = "sm"
                        >
                            { sample }
                        </Button>
                    ) ) }
                    <Button onClick={ erase } size="sm" style="ghost">{ t.erase }</Button>
                </div>

                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <dt className="text-base-content/65">{ t.typed }</dt>
                    <dd><code>{ JSON.stringify( typed ) }</code></dd>
                    <dt className="text-base-content/65">{ t.written }</dt>
                    <dd><code>{ raw ?? '—' }</code></dd>
                    <dt className="text-base-content/65">{ t.read }</dt>
                    <dd>
                        <code>{ decoded === null ? '—' : JSON.stringify( decoded ) }</code>
                        { decoded !== null && ` (${ decoded === typed ? t.same : t.different })` }
                    </dd>
                </dl>

            </div>
        </div>
    ) ;
} ;

CookieDemo.displayName = 'CookieDemo' ;

export default CookieDemo ;
