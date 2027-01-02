'use client' ;

import { useEffect } from 'react' ;

import readStorage from '../../helpers/storage/readStorage' ;

import useStoredValue from '../../hooks/useStoredValue' ;

import prefersMoreContrast     from '../../themes/helpers/prefersMoreContrast' ;
import { deviceReducesMotion } from '../../themes/helpers/prefersReducedMotion' ;
import useDeviceReducedMotion  from '../../themes/hooks/useDeviceReducedMotion' ;
import usePrefersMoreContrast  from '../../themes/hooks/usePrefersMoreContrast' ;

import applyContrast  from './applyContrast' ;
import applyMotion    from './applyMotion' ;
import applyText      from './applyText' ;
import DisplayContext from './context' ;

import { CONTRASTS , MORE_CONTRAST , SYSTEM_CONTRAST , contrastOf } from './contrasts' ;

import { LESS_MOTION , isLessMotion } from './motion' ;

import { resolveDisplay } from './textLevels' ;

const sizeOf = ( stored , { defaultText , levels } ) => ( levels.includes( stored?.text ) ? stored.text : defaultText ) ;

const isMore = ( contrast , prefersMore ) => contrast === MORE_CONTRAST || ( contrast === SYSTEM_CONTRAST && prefersMore ) ;

const NONE = Object.freeze( [] ) ;

/**
 * The size of the texts, the contrast and the movements, chosen by the reader and kept on the device.
 *
 * The whole page follows, texts and spaces : its sizes are in `rem`, and `<html>` gets a
 * `font-size` in percent, so the one set in the browser still counts. The titles grow less
 * than the texts. What is in pixels does not follow : read `scale`.
 *
 * `md:` and the other breakpoints do not see it. Two things do : a container query
 * (`@md:`), and the variants `text-large:` (from 150) and `text-larger:` (200).
 *
 * The contrast follows the device until one is chosen. It changes the ground, the ink and the
 * edges of any theme ; the other colours are the ones of the theme, which may have its own for
 * `html[data-display-contrast="more"]`. The variant `contrasted:` adapts a page.
 *
 * Less motion stops all that moves in the page, what is not of the library too. A sign of waiting
 * goes on. When the device asks for it, no choice is needed, and none goes against it.
 *
 * It needs `themes/base.css`, and `getDisplayScript` in `<head>` for the page to open as it was
 * left. A choice made in another tab is followed.
 *
 * `ApplicationProviders` mounts it when it is given `display`. Mounted by hand, add its key to
 * the `keepLocal` of `useVersionCheck`, or each new version forgets the choice.
 *
 * @module contexts/display/provider
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {boolean} [props.contrast=true] - Whether the contrast can be chosen, and follows the device.
 * @param {number} [props.defaultText=100] - The size while none is chosen.
 * @param {number[]} [props.levels=[100, 125, 150, 200]] - The sizes offered, from 100 to 200.
 * @param {boolean} [props.motion=true] - Whether less motion can be chosen, and all the page follows the device.
 * @param {string} [props.storageKey='display'] - Where the device keeps the choice. Give the same options to `getDisplayScript`.
 *
 * @returns {React.ReactElement}
 */
const DisplayProvider = ( { children , contrast : contrastProp , defaultText : defaultTextProp , levels : levelsProp , motion : motionProp , storageKey : storageKeyProp } ) =>
{
    const { contrast : hasContrast , defaultText , levels , motion : hasMotion , storageKey } = resolveDisplay( { contrast : contrastProp , defaultText : defaultTextProp , levels : levelsProp , motion : motionProp , storageKey : storageKeyProp } ) ;

    // No cookie : the script reads the storage, and a cookie would go with every request.
    const [ stored , save , clear ] = useStoredValue( storageKey , null , { cookie : false } ) ;

    const text = sizeOf( stored , { defaultText , levels } ) ;

    const prefersMore  = usePrefersMoreContrast() ;
    const contrast     = hasContrast ? contrastOf( stored ) : SYSTEM_CONTRAST ;
    const isContrasted = hasContrast && isMore( contrast , prefersMore ) ;

    const isCalmByDevice = useDeviceReducedMotion() && hasMotion ;
    const isCalm         = isCalmByDevice || ( hasMotion && isLessMotion( stored ) ) ;

    const keep = choice => save( { ...( typeof stored === 'object' ? stored : null ) , ...choice } ) ;

    const setCalm = next =>
    {
        if ( hasMotion )
        {
            keep( { motion : next ? LESS_MOTION : undefined } ) ;
            applyMotion( next || deviceReducesMotion() ) ;
        }
    } ;

    const setContrast = next =>
    {
        if ( hasContrast && CONTRASTS.includes( next ) )
        {
            keep( { contrast : next } ) ;
            applyContrast( isMore( next , prefersMoreContrast() ) ) ;
        }
    } ;

    const setText = next =>
    {
        if ( levels.includes( next ) )
        {
            keep( { text : next } ) ;
            applyText( next ) ;
        }
    } ;

    const reset = () =>
    {
        clear() ;
        applyText( defaultText ) ;
        applyContrast( hasContrast && prefersMoreContrast() ) ;
        applyMotion( hasMotion && deviceReducesMotion() ) ;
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

    useEffect( () =>
    {
        // The same : the first render knows neither the choice nor the device.
        if ( isContrasted === ( hasContrast && isMore( contrastOf( readStorage( storageKey ) ) , prefersMoreContrast() ) ) )
        {
            applyContrast( isContrasted ) ;
        }
    }
    , [ hasContrast , isContrasted , storageKey ] ) ;

    useEffect( () =>
    {
        // The same.
        if ( isCalm === ( hasMotion && ( isLessMotion( readStorage( storageKey ) ) || deviceReducesMotion() ) ) )
        {
            applyMotion( isCalm ) ;
        }
    }
    , [ hasMotion , isCalm , storageKey ] ) ;

    return (
        <DisplayContext value={ { canCalm : hasMotion , contrast , contrasts : hasContrast ? CONTRASTS : NONE , isCalm , isCalmByDevice , isContrasted , levels , reset , scale : text / 100 , setCalm , setContrast , setText , text } }>
            { children }
        </DisplayContext>
    ) ;
} ;

export default DisplayProvider ;
