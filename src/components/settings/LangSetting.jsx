'use client' ;

/**
 * LangSetting — the language, one line for each, in its own language. Nothing is drawn when
 * there is one.
 *
 * @module components/settings/LangSetting
 *
 * @param {Object} props
 * @param {string} [props.path='components.settings'] - i18n path of the text, `language`.
 *
 * @returns {?React.ReactElement}
 */

import { MdCheck } from 'react-icons/md' ;

import useLang from '../../contexts/lang/useLang' ;

import languageName from '../../helpers/i18n/languageName' ;

import cn from '../../themes/helpers/cn' ;

import Flag from '../icons/Flag' ;

import { SETTING_ICON_CLASS } from './styles' ;
import useSettingLabels       from './useSettingLabels' ;

const ROW_CLASS = 'flex w-full cursor-pointer items-center gap-3 rounded-box px-3 py-3 text-start transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-base-content' ;

const LangSetting = ( { path } ) =>
{
    const { language } = useSettingLabels( path ) ;

    const { lang , languages , setLang } = useLang() ;

    if ( !( languages?.length > 1 ) )
    {
        return null ;
    }

    return (
        <fieldset className="min-w-0">
            <legend className="sr-only">{ language }</legend>
            { languages.map( code =>
            {
                const chosen = code === lang ;

                return (
                    <button aria-pressed={ chosen } className={ ROW_CLASS } key={ code } lang={ code } onClick={ () => setLang( code ) } type="button">
                        <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center"><Flag lang={ code } /></span>
                        { /* A browser knows fewer names of languages than a server. */ }
                        <span className={ cn( 'grow capitalize' , chosen && 'font-semibold' ) } suppressHydrationWarning>{ languageName( code ) }</span>
                        { chosen && <MdCheck aria-hidden="true" className={ SETTING_ICON_CLASS } /> }
                    </button>
                ) ;
            } ) }
        </fieldset>
    ) ;
} ;

LangSetting.displayName = 'LangSetting' ;

export default LangSetting ;
