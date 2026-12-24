'use client';

import { useEffect, useRef } from 'react'

import cn from '../../themes/helpers/cn'
import getButtonClassNames , { SQUARE } from '../../themes/components/button' ;

import useI18n   from '../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../contexts/locale/noLocale' ;

import Input   from './Input'
import Loading from '../Loading' ;

import styles from './styles/InputActions.module.css' ;

import useDebouncedValue from '../../hooks/useDebouncedValue'
import useMergeRefs      from '../../hooks/useMergeRefs'
import useValue          from '../../hooks/useValue'

import readInputValue from '../../helpers/react/readInputValue'

import { MdClose as CloseIcon, MdSearch as SearchIcon } from 'react-icons/md';

/**
 * InputSearch component - Search input with debounce, search button, and clear functionality.
 *
 * **The browser's suggestions are off by default** (`autoComplete="off"`). A
 * search is not a form : what was typed in it yesterday says nothing of what
 * the list holds today, and the browser's list of past entries would cover the
 * first results. A caller that wants them back passes its own `autoComplete`,
 * which comes after the default.
 *
 * @param {Object} props
 * @param {string} [props.autoComplete='off'] - The field's `autocomplete` attribute. Off by default ; `'on'` (or a token) gives the browser's suggestions back.
 * @param {number} [props.debounceDelay=0] - Milliseconds of quiet before `onSearch` fires on its own. The debounced search fires for every NEW value — a return to the default value included, so a field emptied from the keyboard resets the list — and never twice for the same value : Enter or the search button already searched it. Nothing fires on mount.
 * @param {Function} [props.onClear] - Called by the clear button. When given, it is trusted to reset the search itself, so the debounced search does not fire `onSearch('')` again ; without it, the debounced search does.
 * @param {string} [props.clearLabel] - Accessible name of the clear button. Defaults to the i18n `clear` key read at `path`.
 * @param {string} [props.searchLabel] - Accessible name of the search button. Defaults to the i18n `label` key read at `path`.
 * @param {string} [props.placeholder] - Defaults to the i18n `placeholder` key read at `path`.
 * @param {string} [props.path='components.input.search'] - i18n path these three are read from ; in English otherwise.
 * @param {boolean} [props.busy=false] - A search is in flight : the clear button trades its icon for a spinner and ignores clicks, `aria-busy`, but stays in the tab order — ONE sign of waiting per field, so the search button, when shown, keeps its icon and only ignores clicks. The field itself keeps taking keystrokes, so a reader can change their mind mid-wait. A native `disabled` would drop the focus of whoever pressed the button.
 * @param {import('../../themes/sizing/sizes').Size} [props.size] - Field + action button size : the clear and search buttons follow the field, as in the date and time pickers.
 */
const InputSearch =
({
    defaultValue = '' ,
    onChange: onChangeFromProps ,
    value: valueFromProps ,
    onSearch ,
    onClear ,

    debounceDelay = 0 ,

    icon ,
    iconClassName ,
    searchIcon ,

    clearLabel ,
    searchLabel ,
    path = 'components.input.search' ,

    showClearButton = false,
    busy = false ,
    showSearchButton = true,
    showIcon = true,

    disabled = false,
    readOnly = false,
    error,
    helper,
    label,
    legend,
    useFieldset = false,

    placeholder ,

    // Out of `rest` : the spread below would override it, and Enter would stop
    // triggering `onSearch`.
    onKeyDown : onKeyDownFromProps ,

     ref,

    size ,
    ...rest
}) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const clearText  = clearLabel  ?? labels.clear ?? 'Clear search' ;
    const searchText = searchLabel ?? labels.label ?? 'Search' ;

    const [ value , setValue ] = useValue( defaultValue, valueFromProps, onChangeFromProps ) ;

    const internalRef = useRef( null ) ;
    const mergedRef   = useMergeRefs( internalRef, ref ) ;

    const debouncedValue = useDebouncedValue( value , debounceDelay ) ;

    // The last value handed to `onSearch`, from any path. The debounced search
    // compares against it rather than against `defaultValue` : comparing to the
    // default skipped a return to it (a field emptied by hand never reset the
    // list) and repeated what Enter had just searched. Seeded with the default,
    // so nothing fires on mount.
    const lastSearched = useRef( defaultValue ) ;

    const handleChange = event =>
    {
        const inputValue = readInputValue( event ) ;
        setValue( inputValue ) ;
    };

    const handleSearch = event =>
    {
        event?.preventDefault() ;
        lastSearched.current = value ;
        onSearch?.(value) ;
    };

    const handleClear = event =>
    {
        event?.preventDefault() ;
        setValue( '' ) ;
        if ( onClear )
        {
            // The caller resets the search itself : the debounced search must not
            // hand it `''` a second time.
            lastSearched.current = '' ;
            onClear() ;
        }
        requestAnimationFrame( () =>
        {
            internalRef.current?.focus() ;
        } ) ;
    };

    const handleKeyDown = event =>
    {
        if (event.key === 'Enter' && !disabled && !readOnly)
        {
            event.preventDefault() ;
            lastSearched.current = value ;
            onSearch?.( value ) ;
        }

        onKeyDownFromProps?.( event ) ;
    };

    // Debounced auto-search
    useEffect(() =>
    {
        if ( debounceDelay > 0 && debouncedValue !== lastSearched.current )
        {
            lastSearched.current = debouncedValue ;
            onSearch?.( debouncedValue ) ;
        }
    }
    , [ debouncedValue , debounceDelay , onSearch ] ) ;

    const iconElement = showIcon && (
        <div className="flex items-center justify-center opacity-50">
            {icon || <SearchIcon />}
        </div>
    );

    const actions = [];

    const btnClassNames = cn
    (
        getButtonClassNames({ shape : SQUARE , size }) ,
        'join-item font-semibold' ,
        styles.btnInput ,
        error && styles.btnInputError ,
    ) ;

    if ( showClearButton && value && !readOnly && !disabled )
    {
        actions.push
        (
            <button
                key           = "clear"
                type          = "button"
                onClick       = { busy ? undefined : handleClear }
                className     = { btnClassNames }
                aria-busy     = { busy || undefined }
                aria-disabled = { busy || undefined }
                aria-label    = { clearText }
                title         = { clearText }
            >
                { busy ? <Loading animation="spinner" size="xs" /> : <CloseIcon /> }
            </button>
        );
    }

    if ( showSearchButton && !readOnly )
    {
        actions.push
        (
            <button
                key           = "search"
                type          = "button"
                onClick       = { busy ? undefined : handleSearch }
                disabled      = { disabled }
                className     = { btnClassNames }
                aria-busy     = { busy || undefined }
                aria-disabled = { busy || undefined }
                aria-label    = { searchText }
                title         = { searchText }
            >
                { searchIcon || <SearchIcon /> }
            </button>
        );
    }

    return (
        <Input
            actions       = { actions.length > 0 ? actions : null }
            disabled      = { disabled }
            error         = { error }
            helper        = { helper }
            icon          = { iconElement }
            iconClassName = { iconClassName }
            label         = { label }
            legend        = { legend }
            onChange      = { handleChange }
            onKeyDown     = { handleKeyDown }
            placeholder   = { placeholder ?? labels.placeholder ?? 'Search...' }
            readOnly      = { readOnly }
            ref           = { mergedRef }
            type          = "text"
            autoComplete  = "off"
            useFieldset   = { useFieldset }
            value         = { value }
            size          = { size }
            { ...rest }
        />
    );
};

InputSearch.displayName = 'InputSearch';

export default InputSearch;