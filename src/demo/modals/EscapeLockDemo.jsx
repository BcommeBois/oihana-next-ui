'use client' ;

/**
 * EscapeLockDemo — `EscapeLockToggle` : in full screen, Escape closes the window
 * that is open, or leaves full screen.
 *
 * @module demo/modals/EscapeLockDemo
 */

import Badge  from '@/components/Badge' ;
import Button from '@/components/Button' ;

import EscapeLockToggle from '@/components/checkboxes/EscapeLockToggle' ;
import Modal            from '@/components/modals/Modal' ;
import useModal         from '@/components/modals/hooks/useModal' ;

import useFullscreen from '@/contexts/fullscreen/useFullscreen' ;
import useI18n       from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard from '@/demo/ExampleCard' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.modals.escapeLock'] - Dot notation path to the demo locale.
 */
const EscapeLockDemo = ( { path = 'demo.modals.escapeLock' } ) =>
{
    const { absent , dialog , enter , free , leave , locked , open : openLabel , text , title } = useI18n( path ) ;

    const { canLockEscape , escapeLocked , isFullscreen , toggleFullscreen } = useFullscreen() ;

    const { modalRef , open } = useModal() ;

    return (
        <Container maxWidth="max-w-6xl">
            <ExampleCard text={ text } title={ title }>

                <EscapeLockToggle className="max-w-md" color="primary" />

                { !canLockEscape && <p className="text-sm text-warning-content bg-warning rounded-box px-4 py-2">{ absent }</p> }

                <div className="flex flex-wrap items-center gap-3">
                    <Button color="primary" onClick={ toggleFullscreen }>{ isFullscreen ? leave : enter }</Button>
                    <Button onClick={ open } style="outline">{ openLabel }</Button>
                    { isFullscreen && <Badge color={ escapeLocked ? 'success' : undefined }>{ escapeLocked ? locked : free }</Badge> }
                </div>

                <Modal ref={ modalRef } title={ dialog.title }>
                    <p className="text-sm">{ dialog.text }</p>
                </Modal>

            </ExampleCard>
        </Container>
    ) ;
} ;

EscapeLockDemo.displayName = 'EscapeLockDemo' ;

export default EscapeLockDemo ;
