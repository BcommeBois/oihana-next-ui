'use client' ;

import { useState } from 'react' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import Container from '@/display/Container' ;

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;
import Kbd    from '@/components/Kbd' ;
import Link   from '@/components/links/Link' ;
import Input  from '@/components/inputs/Input' ;

import WakeLockToggle   from '@/components/buttons/WakeLockToggle' ;
import ConnectionStatus from '@/display/ConnectionStatus' ;

import useHotkeys      from '@/hooks/useHotkeys' ;
import useInstalledApp from '@/hooks/useInstalledApp' ;
import useOnline       from '@/hooks/useOnline' ;
import useWakeLock     from '@/hooks/useWakeLock' ;

import useFinePointer from '@/themes/hooks/useFinePointer' ;

import useI18n from '@/contexts/locale/useI18n' ;

const KEYS = [ 'F1' , 'F2' , 'v' , 'ctrl+s' , 'Escape' ] ;

/**
 * The field : what a hand-held screen needs before any component — the
 * screen that stays on, the network that is really there, the keys that do
 * things, and how the device is held.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.field'] - Dot notation path to the demo locale.
 */
const FieldDemo = ( { path = 'demo.field' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { check , checking , online , since } = useOnline() ;

    const { supported } = useWakeLock( { enabled : false } ) ;

    const fine      = useFinePointer() ;
    const installed = useInstalledApp() ;

    const [ lock , setLock ] = useState( false ) ;
    const [ last , setLast ] = useState( null ) ;
    const [ text , setText ] = useState( '' ) ;

    useHotkeys( Object.fromEntries( KEYS.map( key => [ key , () => setLast( key ) ] ) ) ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-6xl">

            <h2 className="text-2xl font-semibold">{ t.title }</h2>
            <p className="text-sm text-base-content/70">{ t.intro }</p>

            <ConnectionStatus />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                {/* The network */}
                <section className="flex flex-col gap-3 rounded-box bg-base-100 p-4 shadow-sm">
                    <h3 className="font-semibold">{ t.online?.title }</h3>
                    <p className="text-xs text-base-content/70">{ t.online?.text }</p>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge color={ online ? 'success' : 'warning' } style="soft">{ online ? t.online?.yes : t.online?.no }</Badge>
                        { since && <span className="text-xs text-base-content/60">{ format( t.online?.since ?? '{0}' , new Date( since ).toLocaleTimeString() ) }</span> }
                    </div>
                    <div>
                        <Button loading={ checking } onClick={ check } size="sm" style="outline">{ t.online?.check }</Button>
                    </div>
                    <Link className="text-xs" href="/modules/outbox">{ t.online?.outbox }</Link>
                </section>

                {/* The screen */}
                <section className="flex flex-col gap-3 rounded-box bg-base-100 p-4 shadow-sm">
                    <h3 className="font-semibold">{ t.wake?.title }</h3>
                    <p className="text-xs text-base-content/70">{ t.wake?.text }</p>
                    <div className="flex flex-wrap items-center gap-2">
                        { supported
                            ? (
                                <>
                                    <WakeLockToggle onChange={ setLock } />
                                    <Badge color={ lock ? 'success' : undefined } style={ lock ? 'soft' : 'ghost' }>{ lock ? t.wake?.on : t.wake?.off }</Badge>
                                </>
                            )
                            : <Badge color="warning" style="soft">{ t.wake?.unsupported }</Badge> }
                    </div>
                </section>

                {/* The keys */}
                <section className="flex flex-col gap-3 rounded-box bg-base-100 p-4 shadow-sm">
                    <h3 className="font-semibold">{ t.keys?.title }</h3>
                    <p className="text-xs text-base-content/70">{ t.keys?.text }</p>
                    <ul className="flex flex-wrap gap-2">
                        { KEYS.map( key => (
                            <li key={ key }>
                                <Kbd className={ last === key ? 'kbd-primary' : undefined } size="sm">{ key }</Kbd>
                            </li>
                        ) ) }
                    </ul>
                    <p className="font-mono text-xs opacity-70">{ last ? format( t.keys?.last ?? '{0}' , last ) : t.keys?.none }</p>
                    <Input label={ t.keys?.field } onChange={ setText } placeholder={ t.keys?.fieldHelp } size="sm" value={ text } />
                </section>

                {/* The device */}
                <section className="flex flex-col gap-3 rounded-box bg-base-100 p-4 shadow-sm">
                    <h3 className="font-semibold">{ t.device?.title }</h3>
                    <p className="text-xs text-base-content/70">{ t.device?.text }</p>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge color={ fine ? 'info' : undefined } style={ fine ? 'soft' : 'ghost' }>{ fine ? t.device?.fine : t.device?.coarse }</Badge>
                        <Badge color={ installed ? 'success' : undefined } style={ installed ? 'soft' : 'ghost' }>{ installed ? t.device?.installed : t.device?.tab }</Badge>
                    </div>
                    <p className="text-xs text-base-content/60">{ t.device?.hint }</p>
                </section>

            </div>

        </Container>
    ) ;
} ;

export default FieldDemo ;
