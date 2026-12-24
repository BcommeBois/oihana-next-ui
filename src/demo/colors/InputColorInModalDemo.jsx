'use client' ;

import { useState } from 'react' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Button   from '@/components/Button' ;
import Modal    from '@/components/modals/Modal' ;
import useModal from '@/components/modals/hooks/useModal' ;

import InputColor from '@/components/inputs/InputColor' ;

/**
 * InputColor inside another Modal : the picker is drawn in `document.body`, next
 * to the host dialog, so closing one never closes the other.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.colors.inModal'] - Dot notation path to the demo locale.
 */
const InputColorInModalDemo = ( { path = 'demo.colors.inModal' } ) =>
{
    const t = useI18n( path ) ;

    const [ live     , setLive     ] = useState( '#3366FF' ) ;
    const [ deferred , setDeferred ] = useState( '#F59E0B' ) ;

    const { modalRef , open } = useModal() ;

    return (
        <div className="flex flex-col gap-4">
            <span className="font-semibold">{ t.title }</span>
            <p className="text-sm opacity-70">{ t.text }</p>

            <div>
                <Button color="primary" onClick={ open }>{ t.open }</Button>
            </div>

            <p className="text-sm opacity-70">
                { t.live } : <span className="font-mono">{ live || '—' }</span>
                {' · '}
                { t.deferred } : <span className="font-mono">{ deferred || '—' }</span>
            </p>

            <Modal ref={ modalRef } title={ t.modal } maxWidth="max-w-md" agree={ t.agree }>
                <div className="flex flex-col gap-6 p-2">
                    <InputColor
                        clearable
                        label    = { t.live }
                        value    = { live }
                        onChange = { setLive }
                        helper   = { t.liveHelper }
                    />
                    <InputColor
                        footer
                        clearable
                        label       = { t.deferred }
                        value       = { deferred }
                        onChange    = { setDeferred }
                        helper      = { t.deferredHelper }
                    />
                </div>
            </Modal>
        </div>
    ) ;
} ;

export default InputColorInModalDemo ;
