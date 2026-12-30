'use client' ;

import { useState } from 'react' ;

import { MdDraw } from 'react-icons/md' ;

import Toggle           from '@/components/checkboxes/Toggle' ;
import TextAreaMarkdown from '@/components/inputs/TextAreaMarkdown' ;

import useI18n from '@/contexts/locale/useI18n' ;

/** Long enough to go on typing meanwhile. */
const DELAY = 2000 ;

/** Both texts have the same heading, whose `id` is once in a page. */
const CHOSEN = { headingPrefix : 'chosen-' } ;

/** An upload that sends nothing : a real one gives the address of the image it was given. */
const send = () => new Promise( resolve => { setTimeout( () => resolve( '/posters/hills.svg' ) , DELAY ) ; } ) ;

const fail = () => new Promise( ( _ , reject ) => { setTimeout( () => reject( new Error( 'refused' ) ) , DELAY ) ; } ) ;

/**
 * The bar of the Markdown editor : all its buttons, then some of them with one of your own.
 *
 * @param {Object} props
 * @param {string} [props.path='demo.inputs.textAreaMarkdown.bar'] - Dot notation path to the demo locale.
 */
const MarkdownToolbarDemo = ( { path = 'demo.inputs.textAreaMarkdown.bar' } = {} ) =>
{
    const t = useI18n( path ) ?? {} ;

    const [ failing , setFailing ] = useState( false ) ;

    const signature = { id : 'signature' , icon : MdDraw , label : t.signature , onSelect : ( { insert } ) => insert( `\n\n${ t.signatureText }` ) } ;

    return (
        <>
            <TextAreaMarkdown
                defaultValue = { t.text }
                helper       = { t.helper }
                label        = { t.own }
                rows         = { 10 }
                toolbar
                uploadImage  = { failing ? fail : send }
            />

            <Toggle checked={ failing } inline label={ t.failure } onChange={ ( { target } ) => setFailing( target.checked ) } />

            <TextAreaMarkdown
                defaultValue    = { t.text }
                label           = { t.chosen }
                markdownProps   = { CHOSEN }
                previewPosition = "tab"
                rows            = { 6 }
                toolbar         = { [ 'bold' , 'italic' , '|' , 'bullets' , '|' , signature ] }
            />
        </>
    ) ;
} ;

export default MarkdownToolbarDemo ;
