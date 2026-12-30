'use client' ;

import { useRef , useState } from 'react' ;

import { MdAdd } from 'react-icons/md' ;

import Button   from '@/components/Button' ;
import Kbd      from '@/components/Kbd' ;
import TextArea from '@/components/inputs/TextArea' ;
import Markdown from '@/components/typography/Markdown' ;

import useI18n from '@/contexts/locale/useI18n' ;

import insertText from '@/helpers/inputs/insertText' ;

/** The address that stands for a key, in the text of this demo. */
const KEY = '#key' ;

const Step = ( { children , id } ) => (
    <h4 className="my-4 flex items-center gap-3 text-lg font-semibold [counter-increment:step] before:grid before:size-8 before:shrink-0 before:place-items-center before:rounded-full before:bg-primary before:text-sm before:text-primary-content before:content-[counter(step)]" id={ id }>
        <span className="min-w-0">{ children }</span>
    </h4>
) ;

const KeyOrLink = ( { children , href } ) => href === KEY ? <Kbd size="sm">{ children }</Kbd> : <a className="link link-primary" href={ href }>{ children }</a> ;

/** Declared here, not in the component : made again at each key, the drawings would be too. */
const COMPONENTS = { a : KeyOrLink , h4 : Step } ;

/**
 * A recipe whose steps are numbered, and whose keys look like keys, with a button that adds a step.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.display.markdown'] - Dot notation path to the demo locale.
 */
const MarkdownDrawingsDemo = ( { path = 'demo.display.markdown' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const field = useRef( null ) ;

    const [ text , setText ] = useState( t.recipeText ?? '' ) ;

    const addStep = () => insertText( field.current , `#### ${ t.stepTitle }\n\n` , { select : t.stepTitle } ) ;

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <TextArea
                header   = { <Button className="self-start" icon={ MdAdd } onClick={ addStep } size="sm">{ t.addStep }</Button> }
                id       = "drawings-recipe"
                label    = { t.recipe }
                onChange = { setText }
                ref      = { field }
                rows     = { 16 }
                value    = { text }
            />
            <Markdown className="[counter-reset:step]" components={ COMPONENTS }>{ text }</Markdown>
        </div>
    ) ;
} ;

export default MarkdownDrawingsDemo ;
