import { MdKeyboardDoubleArrowLeft as PrevIcon , MdKeyboardDoubleArrowRight as NextIcon } from 'react-icons/md' ;

import NO_LOCALE from '../../../contexts/locale/noLocale' ;
import useI18n   from '../../../contexts/locale/useI18n' ;

import { getCalendarCellClasses , getCalendarGridClasses } from '../../../themes/components/calendar' ;

/**
 * Quick year picker — a 4×3 grid of 12 years, paged ±12 by the double-chevron
 * header. Picking a year opens that year's months grid (`Calendar` chains
 * years → months → day). Replaces the day grid while open.
 *
 * It is also the grid behind the standalone {@link module:components/dates/YearPicker},
 * where picking a year selects it rather than navigating to it.
 *
 * @module components/dates/calendar/YearsGrid
 *
 * @param {Object} props
 * @param {number} props.pageStart - First year of the displayed 12-year page.
 * @param {number|null} props.currentYear - The anchor year, highlighted. `null` highlights nothing.
 * @param {2|3|4|6} [props.columns=4] - Years per row.
 * @param {(year: number) => string|null} [props.getYearReason] - Why a year is not selectable ('bounds' | 'year'), or `null`.
 * @param {boolean} [props.prevDisabled=false] - Disable the previous-page arrow (even that page's last year falls short of `min`).
 * @param {boolean} [props.nextDisabled=false] - Disable the next-page arrow (same, against `max`).
 * @param {(year: number) => void} props.onPick - Year click.
 * @param {() => void} props.onPrevPage - Page back 12 years.
 * @param {() => void} props.onNextPage - Page forward 12 years.
 * @param {string} [props.path='components.calendar'] - i18n path of the labels.
 */
const YearsGrid =
({
    pageStart ,
    currentYear ,
    columns = 4 ,
    getYearReason ,
    prevDisabled = false ,
    nextDisabled = false ,
    onPick ,
    onPrevPage ,
    onNextPage ,
    path = 'components.calendar' ,
}) =>
{
    const { nextYears = 'Next years' , previousYears = 'Previous years' } = useI18n( path , NO_LOCALE , false ) ;

    const years = Array.from( { length : 12 } , ( _ , i ) => pageStart + i ) ;

    return (
        // No width of its own : it replaces the day grid inside the same panel, and a
        // fixed one made that panel shrink the moment the picker opened.
        <div className="flex min-w-0 w-full flex-1 flex-col gap-2">
            <div className="flex items-center justify-between gap-2 pb-1">
                <button type="button" className="btn btn-ghost btn-sm btn-square" aria-label={ previousYears } disabled={ prevDisabled } onClick={ onPrevPage }>
                    <PrevIcon className="size-5" />
                </button>
                <span className="font-semibold">{ years[ 0 ] } – { years[ 11 ] }</span>
                <button type="button" className="btn btn-ghost btn-sm btn-square" aria-label={ nextYears } disabled={ nextDisabled } onClick={ onNextPage }>
                    <NextIcon className="size-5" />
                </button>
            </div>
            <div className={ getCalendarGridClasses({ columns }) }>
                { years.map( ( y ) =>
                {
                    const active = y === currentYear ;
                    const reason = getYearReason?.( y ) ?? null ;
                    const disabled = reason !== null ;
                    return (
                        <button
                            key          = { y }
                            type         = "button"
                            disabled     = { disabled }
                            aria-pressed = { active }
                            className    = { getCalendarCellClasses({ active , disabled , disabledReason : reason ?? undefined }) }
                            onClick      = { () => onPick( y ) }
                        >
                            { y }
                        </button>
                    ) ;
                } ) }
            </div>
        </div>
    ) ;
} ;

YearsGrid.displayName = 'YearsGrid' ;

export default YearsGrid ;
