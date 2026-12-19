'use client' ;

import NO_LOCALE from '../../contexts/locale/noLocale' ;
import useI18n   from '../../contexts/locale/useI18n' ;

import Badge from '../Badge' ;

/**
 * The i18n path of the default words of {@link module:components/tables/YesNoBadge}.
 *
 * @type {string}
 */
export const YES_NO_I18N_PATH = 'components.yesNo' ;

/**
 * A yes / no answer as a small badge : green for yes, quiet for no — the value
 * of a flag in a {@link module:components/tables/FieldTable}.
 *
 * @module components/tables/YesNoBadge
 *
 * @example
 * ```jsx
 * <FieldRow label="Available" value={ <YesNoBadge value={ book.available } /> } />
 * <YesNoBadge value={ false } no="Out of print" />
 * ```
 *
 * @param {Object}          props
 * @param {string}          [props.className]
 * @param {React.ReactNode} [props.no]  - The word for no ; the locale's when left out.
 * @param {string}          [props.path='components.yesNo'] - i18n path holding `yes` and `no`.
 * @param {import('../../themes/components/badge').BadgeSize} [props.size='sm']
 * @param {boolean}         [props.value] - Anything but `true` reads no.
 * @param {React.ReactNode} [props.yes] - The word for yes ; the locale's when left out.
 */
const YesNoBadge = ( { className , no , path = YES_NO_I18N_PATH , size = 'sm' , value , yes } ) =>
{
    const words = useI18n( path , NO_LOCALE , false ) ?? {} ;

    return value === true
        ? <Badge className={ className } color="success" size={ size } style="soft">{ yes ?? words.yes ?? 'Yes' }</Badge>
        : <Badge className={ className } size={ size } style="ghost">{ no ?? words.no ?? 'No' }</Badge> ;
} ;

YesNoBadge.displayName = 'YesNoBadge' ;

export default YesNoBadge ;
