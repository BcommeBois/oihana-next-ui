'use client' ;

import { useState } from 'react' ;

import get from 'vegas-js-core/src/objects/get' ;

import useLang from '../lang/useLang' ;

import LocaleContext from './context' ;

/**
 * Split mode - separate objects per language.
 * @type {string}
 */
export const SPLIT = 'split' ;

/**
 * Merge mode - nested language keys in one object.
 * @type {string}
 */
export const MERGE = 'merge' ;

/**
 * @typedef {'split' | 'merge'} LocaleMode
 */

const read = ( locale , lang , mode , path = null , defaultValue ) =>
{
    if ( !path )
    {
        return locale ?? defaultValue ;
    }

    const value = get( locale , path , defaultValue ) ;

    return mode === MERGE ? value?.[ lang ] ?? value : value ;
} ;

/**
 * Provides locale context for i18n data access.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components.
 * @param {string} props.defaultLang - Default language code.
 * @param {Object} props.i18n - Internationalization data.
 * @param {LocaleMode} [props.mode='split'] - Locale data mode.
 *
 * @returns {React.ReactElement} The provider component.
 *
 * @example
 * ```jsx
 * // Split mode - separate objects per language
 * const i18n =
 * {
 *     fr : { title: 'Bonjour' } ,
 *     en : { title: 'Hello' }
 * } ;
 *
 * <LocaleProvider i18n={ i18n } defaultLang="fr" mode="split">
 *     { children }
 * </LocaleProvider>
 * ```
 *
 * @example
 * ```jsx
 * // Merge mode - nested language keys
 * const i18n =
 * {
 *     title : { fr: 'Bonjour' , en: 'Hello' }
 * } ;
 *
 * <LocaleProvider i18n={ i18n } defaultLang="fr" mode="merge">
 *     { children }
 * </LocaleProvider>
 * ```
 */
const LocaleProvider =
({
    children ,
    defaultLang ,
    i18n ,
    mode = SPLIT ,
}) =>
{
    const { lang , serverLang } = useLang() ;

    const source = mode === SPLIT ? i18n?.[ lang ?? defaultLang ] : i18n ;

    const [ { from , locale } , setState ] = useState( { from : source , locale : source ?? {} } ) ;

    // While rendering, and not in an effect : a language and its texts reach the children together.
    // A component drawn again for a new language would otherwise start with the words of the one before.
    if ( mode === SPLIT && from !== source )
    {
        setState( { from : source , locale : source ?? {} } ) ;
    }

    const _setLocale = value => setState( { from : source , locale : value } ) ;

    const getLocale = ( path , defaultValue ) => read( locale , lang , mode , path , defaultValue ) ;

    const written = ( mode === SPLIT ? i18n?.[ serverLang ] : i18n ) ?? {} ;

    // For the parts of the page that arrive after the language has changed.
    const server = serverLang && serverLang !== lang
        ? { getLocale : ( path , defaultValue ) => read( written , serverLang , mode , path , defaultValue ) , locale : written }
        : undefined ;

    const setLocale = ( value ) =>
    {
        if ( mode === SPLIT )
        {
            _setLocale( i18n?.[ value ] ?? {} ) ;
        }
        else
        {
            _setLocale( value ?? {} ) ;
        }
    } ;

    return (
        <LocaleContext value={ { locale , getLocale , server , setLocale } }>
            { children }
        </LocaleContext>
    ) ;
} ;

export default LocaleProvider ;