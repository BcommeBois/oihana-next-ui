/**
 * Labels of the calendar and of its grids of months and years : what their arrows
 * do, the name of each grid used alone, and the default shortcuts.
 *
 * The names of the months and days come from dayjs, not from here.
 */
const calendar =
{
    fr :
    {
        month         : 'Choisir un mois' ,
        monthYear     : 'Choisir un mois et une année' ,
        nextMonth     : 'Mois suivant' ,
        nextYear      : 'Année suivante' ,
        nextYears     : 'Années suivantes' ,
        previousMonth : 'Mois précédent' ,
        previousYear  : 'Année précédente' ,
        previousYears : 'Années précédentes' ,
        year          : 'Choisir une année' ,

        shortcuts :
        {
            last30    : '30 derniers jours' ,
            last7     : '7 derniers jours' ,
            lastMonth : 'Mois dernier' ,
            thisMonth : 'Ce mois-ci' ,
            today     : 'Aujourd’hui' ,
            tomorrow  : 'Demain' ,
            yesterday : 'Hier' ,
        } ,
    } ,

    en :
    {
        month         : 'Month picker' ,
        monthYear     : 'Month and year picker' ,
        nextMonth     : 'Next month' ,
        nextYear      : 'Next year' ,
        nextYears     : 'Next years' ,
        previousMonth : 'Previous month' ,
        previousYear  : 'Previous year' ,
        previousYears : 'Previous years' ,
        year          : 'Year picker' ,

        shortcuts :
        {
            last30    : 'Last 30 days' ,
            last7     : 'Last 7 days' ,
            lastMonth : 'Last month' ,
            thisMonth : 'This month' ,
            today     : 'Today' ,
            tomorrow  : 'Tomorrow' ,
            yesterday : 'Yesterday' ,
        } ,
    } ,
} ;

export default calendar ;
