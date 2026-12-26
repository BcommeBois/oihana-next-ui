'use client' ;

/**
 * InputAutoCompleteDemo — what the browser offers under a field.
 *
 * The form is really sent, to this same page : a browser only remembers what was
 * typed in a form that was sent. The hidden field keeps the page on this demo.
 *
 * @module demo/inputs/InputAutoCompleteDemo
 */

import Button from '@/components/Button' ;
import Input  from '@/components/inputs/Input' ;

import useI18n from '@/contexts/locale/useI18n' ;

import Container from '@/display/Container' ;

import ExampleCard from '@/demo/ExampleCard' ;

/**
 * @param {Object} props
 * @param {string} [props.path='demo.inputs.autoComplete'] - Dot notation path to the demo locale.
 */
const InputAutoCompleteDemo = ( { path = 'demo.inputs.autoComplete' } ) =>
{
    const { city , name , send , text , title , weight } = useI18n( path ) ;

    return (
        <Container maxWidth="max-w-6xl">
            <ExampleCard text={ text } title={ title }>
                <form className="flex max-w-md flex-col gap-4" method="get">
                    <input name="filter" type="hidden" value="suggestions" />
                    <Input { ...name } name="demo-name" />
                    <Input { ...weight } inputMode="numeric" name="demo-weight" />
                    <Input { ...city } autoComplete="on" name="demo-city" />
                    <Button className="self-start" color="primary" type="submit">{ send }</Button>
                </form>
            </ExampleCard>
        </Container>
    ) ;
} ;

InputAutoCompleteDemo.displayName = 'InputAutoCompleteDemo' ;

export default InputAutoCompleteDemo ;
