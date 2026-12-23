import dayjs from './configureDayjs' ;

/**
 * Default range shortcuts. Each `value()` is computed fresh on click so "today"
 * is always current. Values are native `Date` pairs `{ from, to }`.
 *
 * @param {Object<string,string>} [labels] - Label of a shortcut by its id, English when missing. The `Calendar` ones are at `components.calendar.shortcuts`.
 * @returns {{ id: string, label: string, value: () => { from: Date, to: Date } }[]}
 */
export const getRangeShortcuts = ( labels = {} ) =>
[
    {
        id    : 'today' ,
        label : labels.today ?? 'Today' ,
        value : () => { const d = dayjs().startOf( 'day' ) ; return { from : d.toDate() , to : d.toDate() } ; } ,
    } ,
    {
        id    : 'yesterday' ,
        label : labels.yesterday ?? 'Yesterday' ,
        value : () => { const d = dayjs().startOf( 'day' ).subtract( 1 , 'day' ) ; return { from : d.toDate() , to : d.toDate() } ; } ,
    } ,
    {
        id    : 'last7' ,
        label : labels.last7 ?? 'Last 7 days' ,
        value : () => ({ from : dayjs().startOf( 'day' ).subtract( 6 , 'day' ).toDate() , to : dayjs().startOf( 'day' ).toDate() }) ,
    } ,
    {
        id    : 'last30' ,
        label : labels.last30 ?? 'Last 30 days' ,
        value : () => ({ from : dayjs().startOf( 'day' ).subtract( 29 , 'day' ).toDate() , to : dayjs().startOf( 'day' ).toDate() }) ,
    } ,
    {
        id    : 'thisMonth' ,
        label : labels.thisMonth ?? 'This month' ,
        value : () => ({ from : dayjs().startOf( 'month' ).toDate() , to : dayjs().endOf( 'month' ).startOf( 'day' ).toDate() }) ,
    } ,
    {
        id    : 'lastMonth' ,
        label : labels.lastMonth ?? 'Last month' ,
        value : () => { const m = dayjs().subtract( 1 , 'month' ) ; return { from : m.startOf( 'month' ).toDate() , to : m.endOf( 'month' ).startOf( 'day' ).toDate() } ; } ,
    } ,
] ;

/**
 * Default single-date shortcuts. Each `value()` returns a native `Date`.
 *
 * @param {Object<string,string>} [labels] - Label of a shortcut by its id, English when missing. The `Calendar` ones are at `components.calendar.shortcuts`.
 * @returns {{ id: string, label: string, value: () => Date }[]}
 */
export const getSingleShortcuts = ( labels = {} ) =>
[
    { id : 'today'     , label : labels.today ?? 'Today'     , value : () => dayjs().startOf( 'day' ).toDate() } ,
    { id : 'yesterday' , label : labels.yesterday ?? 'Yesterday' , value : () => dayjs().startOf( 'day' ).subtract( 1 , 'day' ).toDate() } ,
    { id : 'tomorrow'  , label : labels.tomorrow ?? 'Tomorrow'  , value : () => dayjs().startOf( 'day' ).add( 1 , 'day' ).toDate() } ,
] ;
