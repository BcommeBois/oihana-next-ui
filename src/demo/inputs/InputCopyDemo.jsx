'use client' ;

import Container from '@/display/Container' ;
import InputCopy from '@/components/inputs/InputCopy' ;

import useI18n from '@/contexts/locale/useI18n' ;

import useToast , { ERROR , SUCCESS } from '@/contexts/toasts/useToast' ;

/**
 * InputCopy demo : the button with its word, the icon alone, and a field with
 * nothing to copy. The toasts are the demo's own — the field does not toast.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.inputs.copy'] - Dot notation path to the demo locale.
 */
const InputCopyDemo = ( { path = 'demo.inputs.copy' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const { toast } = useToast() ;

    const onCopy      = () => toast( t.copied , SUCCESS ) ;
    const onCopyError = () => toast( t.failed , ERROR ) ;

    return (
        <Container className="flex flex-col gap-6 bg-base-200/60 p-8 rounded-box" maxWidth="max-w-7xl">

            <h3 className="text-2xl font-bold">{ t.title }</h3>

            <InputCopy
                helper      = { t.link?.helper }
                label       = { t.link?.label }
                onCopy      = { onCopy }
                onCopyError = { onCopyError }
                value       = "https://example.com/s/7f3a9c2e"
            />

            <InputCopy
                buttonColor = { null }
                buttonStyle = "soft"
                helper      = { t.key?.helper }
                label       = { t.key?.label }
                onCopy      = { onCopy }
                onCopyError = { onCopyError }
                showLabel   = { false }
                value       = "app-4f1e2d9b-0c7a"
            />

            <InputCopy
                helper = { t.empty?.helper }
                label  = { t.empty?.label }
                value  = ""
            />

        </Container>
    ) ;
} ;

InputCopyDemo.displayName = 'InputCopyDemo' ;

export default InputCopyDemo ;
