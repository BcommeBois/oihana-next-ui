/**
 * The classes that put a calendar and what goes with it on one row, by the breakpoint they wait for.
 * Whole class names : Tailwind reads them in the source.
 *
 * @module components/dates/calendar/rows
 */

/**
 * Where the row starts at 100 %. Larger texts need a wider screen : read it through
 * {@link module:themes/hooks/useScaledBreakpoint}.
 */
export const ROW = 'sm' ;

/**
 * - `beside` — a calendar and its time columns
 * - `body` — the shortcuts and the months
 * - `divider`, `item`, `strip` — the shortcuts, a strip that becomes a column
 * - `months` — one month and the next
 *
 * @type {Object<string, { beside : string , body : string , divider : string , item : string , months : string , strip : string }>}
 */
const rows =
{
    sm :
    {
        beside  : 'sm:flex-row sm:items-start' ,
        body    : 'sm:flex-row sm:gap-4' ,
        divider : 'sm:my-1 sm:h-px sm:w-full sm:self-auto' ,
        item    : 'sm:w-full' ,
        months  : 'sm:flex-row sm:gap-8' ,
        strip   : 'sm:w-auto sm:min-w-36 sm:flex-col sm:gap-1 sm:overflow-x-visible sm:pb-0 sm:border-r sm:border-base-300 sm:pr-3' ,
    } ,
    md :
    {
        beside  : 'md:flex-row md:items-start' ,
        body    : 'md:flex-row md:gap-4' ,
        divider : 'md:my-1 md:h-px md:w-full md:self-auto' ,
        item    : 'md:w-full' ,
        months  : 'md:flex-row md:gap-8' ,
        strip   : 'md:w-auto md:min-w-36 md:flex-col md:gap-1 md:overflow-x-visible md:pb-0 md:border-r md:border-base-300 md:pr-3' ,
    } ,
    lg :
    {
        beside  : 'lg:flex-row lg:items-start' ,
        body    : 'lg:flex-row lg:gap-4' ,
        divider : 'lg:my-1 lg:h-px lg:w-full lg:self-auto' ,
        item    : 'lg:w-full' ,
        months  : 'lg:flex-row lg:gap-8' ,
        strip   : 'lg:w-auto lg:min-w-36 lg:flex-col lg:gap-1 lg:overflow-x-visible lg:pb-0 lg:border-r lg:border-base-300 lg:pr-3' ,
    } ,
    xl :
    {
        beside  : 'xl:flex-row xl:items-start' ,
        body    : 'xl:flex-row xl:gap-4' ,
        divider : 'xl:my-1 xl:h-px xl:w-full xl:self-auto' ,
        item    : 'xl:w-full' ,
        months  : 'xl:flex-row xl:gap-8' ,
        strip   : 'xl:w-auto xl:min-w-36 xl:flex-col xl:gap-1 xl:overflow-x-visible xl:pb-0 xl:border-r xl:border-base-300 xl:pr-3' ,
    } ,
    '2xl' :
    {
        beside  : '2xl:flex-row 2xl:items-start' ,
        body    : '2xl:flex-row 2xl:gap-4' ,
        divider : '2xl:my-1 2xl:h-px 2xl:w-full 2xl:self-auto' ,
        item    : '2xl:w-full' ,
        months  : '2xl:flex-row 2xl:gap-8' ,
        strip   : '2xl:w-auto 2xl:min-w-36 2xl:flex-col 2xl:gap-1 2xl:overflow-x-visible 2xl:pb-0 2xl:border-r 2xl:border-base-300 2xl:pr-3' ,
    } ,
} ;

export default rows ;
