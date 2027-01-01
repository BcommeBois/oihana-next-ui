'use client' ;

import { useEffect } from 'react' ;

import readStorage from '../../helpers/storage/readStorage' ;

import useStoredValue from '../../hooks/useStoredValue' ;

import applyText      from './applyText' ;
import DisplayContext from './context' ;

import { resolveDisplay } from './textLevels' ;

const sizeOf = ( stored , { defaultText , levels } ) => ( levels.includes( stored?.text ) ? stored.text : defaultText ) ;

/**
 * The size of the texts, chosen by the reader and kept on the device.
 *
 * The whole page follows, texts and spaces : its sizes are in `rem`, and `<html>` gets a
 * `font-size` in percent, so the one set in the browser still counts. The titles grow less
 * than the texts. What is in pixels does not follow : read `scale`.
 *
 * `md:` and the other breakpoints do not see it. Two things do : a container query
 * (`@md:`), and the variants `text-large:` (from 150) and `text-larger:` (200).
 *
 * It needs `themes/base.css`, and `getDisplayScript` in `<head>` for the page to open at the
 * right size. A size chosen in another tab is followed.
 *
 * `ApplicationProviders` mounts it when it is given `display`. Mounted by hand, add its key to
 * the `keepLocal` of `useVersionCheck`, or each new version forgets the choice.
 *
 * @module contexts/display/provider
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {number} [props.defaultText=100] - The size while none is chosen.
 * @param {number[]} [props.levels=[100, 125, 150, 200]] - The sizes offered, from 100 to 200.
 * @param {string} [props.storageKey='display'] - Where the device keeps the choice. Give the same options to `getDisplayScript`.
 *
 * @returns {React.ReactElement}
 */
const DisplayProvider = ( { children , defaultText : defaultTextProp , levels : levelsProp , storageKey : storageKeyProp } ) =>
{
    const { defaultText , levels , storageKey } = resolveDisplay( { defaultText : defaultTextProp , levels : levelsProp , storageKey : storageKeyProp } ) ;

    // No cookie : the script reads the storage, and a cookie would go with every request.
    const [ stored , save , clear ] = useStoredValue( storageKey , null , { cookie : false } ) ;

    const text = sizeOf( stored , { defaultText , levels } ) ;

    const setText = next =>
    {
        if ( levels.includes( next ) )
        {
            save( { ...( typeof stored === 'object' ? stored : null ) , text : next } ) ;
            applyText( next ) ;
        }
    } ;

    const reset = () =>
    {
        clear() ;
        applyText( defaultText ) ;
    } ;

    useEffect( () =>
    {
        // The first render of a hydration says the default size, whatever the script wrote : the next one is right.
        if ( text === sizeOf( readStorage( storageKey ) , { defaultText , levels } ) )
        {
            applyText( text ) ;
        }
    }
    , [ defaultText , levels , storageKey , text ] ) ;

    return (
        <DisplayContext value={ { levels , reset , scale : text / 100 , setText , text } }>
            { children }
        </DisplayContext>
    ) ;
} ;

export default DisplayProvider ;
