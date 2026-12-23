'use client' ;

import { MdSearch as SearchIcon } from 'react-icons/md' ;

import Button from '../../../components/Button' ;

import NO_LOCALE from '../../../contexts/locale/noLocale' ;
import useI18n   from '../../../contexts/locale/useI18n' ;

import useApplePlatform from '../../../hooks/useApplePlatform' ;

/**
 * The magnifying glass of the navbar : opens
 * {@link module:display/ui/NavigationPalette}, and says which keys do the same.
 *
 * @module display/ui/navigation/NavigationSearchButton
 *
 * @param {Object}   props
 * @param {Function} props.onClick
 * @param {string}   [props.path='components.navigationSearch'] - i18n path the label is read from.
 *
 * @example
 * ```jsx
 * <NavigationSearchButton onClick={ openPalette } tooltipPosition="bottom" />
 * ```
 */
const NavigationSearchButton = ( { onClick , path = 'components.navigationSearch' , ...rest } ) =>
{
    const { label = 'Find a page' } = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const apple = useApplePlatform() ;

    return (
        <Button
            aria-keyshortcuts = { apple ? 'Meta+K' : 'Control+K' }
            title             = { label }
            icon              = { SearchIcon }
            onClick           = { onClick }
            shape             = "square"
            style             = "ghost"
            tooltip           = { `${ label } (${ apple ? '⌘K' : 'Ctrl+K' })` }
            { ...rest }
        />
    ) ;
} ;

NavigationSearchButton.displayName = 'NavigationSearchButton' ;

export default NavigationSearchButton ;
