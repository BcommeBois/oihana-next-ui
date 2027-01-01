'use client' ;

/**
 * TextSizeMenu — the size of the texts, chosen from the bar of the showcase.
 *
 * Like {@link module:app/SettingsMenu}, which does it on a phone, it is not in the npm package.
 *
 * @module app/TextSizeMenu
 *
 * @param {Object} props
 * @param {string} [props.path='app.settings'] - i18n path of the labels.
 */

import { MdCheck , MdFormatSize } from 'react-icons/md' ;

import Dropdown from '../components/dropDowns/Dropdown' ;
import Tooltip  from '../components/Tooltip' ;

import useDisplay from '../contexts/display/useDisplay' ;
import useI18n    from '../contexts/locale/useI18n' ;

import useNumberFormat from '../hooks/useNumberFormat' ;

import cn from '../themes/helpers/cn' ;

const TextSizeMenu = ( { path = 'app.settings' } ) =>
{
    const { textSize } = useI18n( path ) ?? {} ;

    const { levels , setText , text } = useDisplay() ;
    const { formatNumber }            = useNumberFormat() ;

    return (
        <Dropdown
            menuClassName = "w-max min-w-40"
            trigger       = { ( { open , toggle } ) => (
                <Tooltip align="end" position="bottom" tip={ open ? undefined : textSize }>
                    <button aria-expanded={ open } aria-label={ textSize } className="btn btn-ghost btn-square" onClick={ toggle } type="button">
                        <MdFormatSize aria-hidden="true" className="size-6" />
                    </button>
                </Tooltip>
            ) }
        >
            { ( { close } ) => levels.map( level => (
                <li key={ level }>
                    <button
                        aria-pressed = { level === text }
                        className    = { cn( level === text && 'font-semibold' ) }
                        onClick      = { () => { setText( level ) ; close() ; } }
                        type         = "button"
                    >
                        <span className="grow">{ formatNumber( level / 100 , { style : 'percent' } ) }</span>
                        <MdCheck aria-hidden="true" className={ cn( 'size-5' , level !== text && 'invisible' ) } />
                    </button>
                </li>
            ) ) }
        </Dropdown>
    ) ;
} ;

TextSizeMenu.displayName = 'TextSizeMenu' ;

export default TextSizeMenu ;
