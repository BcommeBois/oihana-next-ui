import { useMemo } from 'react' ;

import { getMonthMatrix , getWeekdayLabels } from '../../../helpers/date/getMonthMatrix' ;

import { CALENDAR_WEEK } from '../../../themes/components/calendar' ;

import Header   from './Header' ;
import Weekdays from './Weekdays' ;
import Day      from './Day' ;

/**
 * One month grid : header + weekday row + the 6×7 day cells. The parent
 * `Calendar` computes each day's modifiers and passes them through `getDayState`,
 * so a `MonthGrid` is purely presentational (enables the dual-month layout).
 *
 * @module components/dates/calendar/MonthGrid
 *
 * @param {Object} props
 * @param {import('dayjs').Dayjs} props.month - The month to render.
 * @param {string} props.lang - Active locale code.
 * @param {boolean} props.showPrev - Show the previous-month arrow.
 * @param {boolean} props.showNext - Show the next-month arrow.
 * @param {boolean} [props.prevDisabled=false] - Disable the previous-month arrow (out of the `min` bound).
 * @param {boolean} [props.nextDisabled=false] - Disable the next-month arrow (out of the `max` bound).
 * @param {() => void} props.onPrev - Previous month.
 * @param {() => void} props.onNext - Next month.
 * @param {(day: import('dayjs').Dayjs) => Object} props.getDayState - Returns a day's modifiers.
 * @param {(day: import('dayjs').Dayjs) => void} props.onPick - Day click.
 * @param {(day: import('dayjs').Dayjs) => void} props.onHover - Day hover (range preview).
 * @param {() => void} props.onLeave - Grid mouse-leave (clears the hover preview).
 * @param {boolean} [props.headerInteractive=false] - Make the header label open the quick month/year grids.
 * @param {() => void} [props.onMonthClick] - Open the months grid.
 * @param {() => void} [props.onYearClick] - Open the years grid.
 * @param {string} [props.path='components.calendar'] - i18n path of the labels.
 * @param {number|string} [props.weekStartsOn] - Force the first day of week (0–6 or 'sun'…'sat').
 */
const MonthGrid =
({
    month ,
    lang ,
    showPrev ,
    showNext ,
    prevDisabled = false ,
    nextDisabled = false ,
    onPrev ,
    onNext ,
    getDayState ,
    onPick ,
    onHover ,
    onLeave ,
    headerInteractive = false ,
    onMonthClick ,
    onYearClick ,
    path ,
    weekStartsOn ,
}) =>
{
    const weeks    = useMemo( () => getMonthMatrix( month , lang , weekStartsOn ) , [ month , lang , weekStartsOn ] ) ;
    const weekdays = useMemo( () => getWeekdayLabels( lang , weekStartsOn ) , [ lang , weekStartsOn ] ) ;
    const days     = weeks.flat() ;

    return (
        // `flex-1 min-w-0` so two months share whatever width they are given
        // instead of the first one taking it and the second overflowing.
        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Header
                month       = { month }
                lang        = { lang }
                showPrev    = { showPrev }
                showNext    = { showNext }
                prevDisabled = { prevDisabled }
                nextDisabled = { nextDisabled }
                onPrev      = { onPrev }
                onNext      = { onNext }
                interactive = { headerInteractive }
                onMonthClick = { onMonthClick }
                onYearClick  = { onYearClick }
                path         = { path }
            />
            <Weekdays labels={ weekdays } />
            <div className={ CALENDAR_WEEK } onMouseLeave={ onLeave }>
                { days.map( ( day ) => (
                    <Day
                        key     = { day.valueOf() }
                        day     = { day }
                        { ...getDayState( day ) }
                        onPick  = { onPick }
                        onHover = { onHover }
                    />
                ) ) }
            </div>
        </div>
    ) ;
} ;

MonthGrid.displayName = 'MonthGrid' ;

export default MonthGrid ;
