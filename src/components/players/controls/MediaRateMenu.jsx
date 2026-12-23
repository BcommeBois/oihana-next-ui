'use client' ;

import format from 'vegas-js-core/src/strings/fastformat' ;

import useI18n   from '../../../contexts/locale/useI18n' ;
import NO_LOCALE from '../../../contexts/locale/noLocale' ;

import useNumberFormat from '../../../hooks/useNumberFormat' ;

import MediaMenu from './MediaMenu' ;

/**
 * The speeds offered by default.
 * @type {ReadonlyArray<number>}
 */
export const DEFAULT_RATES = Object.freeze( [ 0.5 , 0.75 , 1 , 1.25 , 1.5 , 2 ] ) ;

/**
 * The speed : the button shows the current one, its menu the others.
 *
 * @module components/players/controls/MediaRateMenu
 *
 * @param {Object} props
 * @param {Object} props.media - What {@link module:hooks/useMediaElement} returns.
 * @param {Function} [props.onOpenChange] - `( open ) => void`.
 * @param {string} [props.path='components.player']
 * @param {number[]} [props.rates] - {@link DEFAULT_RATES} by default.
 * @returns {React.JSX.Element}
 *
 * @example
 * ```jsx
 * <MediaRateMenu media={ media } rates={ [ 1 , 1.5 , 2 ] } />
 * ```
 */
const MediaRateMenu = ( { media , onOpenChange , path = 'components.player' , rates = DEFAULT_RATES } ) =>
{
    const labels = useI18n( path , NO_LOCALE , false ) ?? NO_LOCALE ;

    const { formatNumber } = useNumberFormat() ;

    const textOf = rate => format( labels.rateValue ?? '{0}×' , formatNumber( rate ) ) ;

    return (
        <MediaMenu
            className    = "w-auto min-w-8 px-1 text-xs tabular-nums"
            label        = { `${ labels.rate ?? 'Speed' } : ${ textOf( media.rate ) }` }
            onOpenChange = { onOpenChange }
            options      = { rates.map( rate => (
            {
                active   : rate === media.rate ,
                key      : rate ,
                label    : textOf( rate ) ,
                onSelect : () => media.setRate( rate ) ,
            } ) ) }
        >
            { textOf( media.rate ) }
        </MediaMenu>
    ) ;
} ;

export default MediaRateMenu ;
