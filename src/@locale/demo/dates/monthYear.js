const monthYear =
{
    fr :
    {
        accepted : 'Accepté :' ,
        date     : 'Date :' ,
        refused  : 'Dernier refus :' ,
        selected : 'Sélection :' ,
        text     : 'Texte :' ,
        yearRead : 'Année :' ,

        year :
        {
            title : 'Choisir une année' ,
            text  : 'La grille de 12 ans du calendrier, utilisée seule. La valeur est un `number`. Les chevrons vont de 12 ans en 12 ans.' ,
            note  : 'clearable : cliquez de nouveau sur l’année choisie, ou appuyez sur Échap, pour l’effacer.' ,
        } ,

        yearBounds :
        {
            title : 'Bornes et années bloquées' ,
            text  : '`min` et `max` prennent une `Date` ou une année, et une année compte en entier. Ils arrêtent aussi les chevrons. `disabledYears` grise des années sans arrêter la navigation : ici, celles qui ne sont pas bissextiles.' ,
        } ,

        month :
        {
            title : 'Choisir un mois' ,
            text  : 'Un mois **sans année** : une saison, un mois qui revient tous les ans. La valeur est le numéro du mois, de `0` à `11`. Les noms suivent la langue.' ,
            note  : 'clearable : cliquez de nouveau sur le mois choisi, ou appuyez sur Échap, pour l’effacer.' ,
        } ,

        monthNames :
        {
            title : 'Noms entiers, trois par ligne, sans l’été' ,
            text  : 'Les noms abrégés tiennent à quatre par ligne ; les noms entiers demandent trois colonnes, avec `columns` et `labelFormat`. `disabledMonths` prend un numéro, une paire `{ year , month }`, une liste ou une fonction.' ,
        } ,

        period :
        {
            title : 'Choisir un mois et une année' ,
            text  : 'La grille des mois, avec l’année en haut. Cliquer sur l’année ouvre la grille des années. Seul le mois donne une valeur : une `Date`, le premier jour du mois.' ,
            note  : 'Cliquez sur l’année en haut pour ouvrir la grille des années.' ,
        } ,

        billing :
        {
            title    : 'Limité à l’année en cours' ,
            text     : '`min` au 1er janvier et `max` à aujourd’hui : les chevrons s’éteignent aux deux bouts, et les mois à venir ne peuvent pas être choisis.' ,
            selected : 'Période de facturation :' ,
        } ,

        popover :
        {
            title      : 'Dans un panneau, ou au milieu de l’écran' ,
            text       : 'Ces grilles se placent où l’on veut : une page, une carte, un panneau. Avec `PopoverButton`, le panneau s’ouvre sous son bouton sur un ordinateur, au milieu de l’écran sur un téléphone. La fonction `panel` reçoit `close`, à appeler quand le choix est fait.' ,
            pickPeriod : 'Choisir une période' ,
            pickYear   : 'Choisir une année' ,
            chosenYear : 'Année {0}' ,
            responsive : 'display="responsive" : selon la largeur de l’écran' ,
            modal      : 'display="modal" : au milieu de l’écran' ,
        } ,

        inputPeriod :
        {
            title : 'Champ mois et année' ,
            text  : 'Un champ `mm/yyyy` et la grille des mois dans le même panneau. Il s’utilise comme `InputDatePicker`, sans les jours : `onDate` donne toujours le premier jour du mois.' ,
            field : { label : 'Période de facturation' , helper : 'Tapez 09/2026, ou ouvrez la grille.' } ,
            note  : 'Limité à aujourd’hui : une période de facturation n’est pas dans le futur.' ,
        } ,

        strict :
        {
            title : 'Refuser aussi ce qui est tapé (`strict`)' ,
            text  : 'La seconde moitié de l’année est bloquée : si vous tapez `09/2026`, le champ montre une erreur et ne donne pas de date. Un mois en partie hors limites n’est pas bloqué ; ce sont ses jours qui le sont.' ,
            field : { label : 'Semestre' } ,
            note  : 'Des bornes données en années comptent l’année entière.' ,
        } ,

        inputYear :
        {
            title : 'Champ année' ,
            text  : 'Quatre chiffres. `onYear` donne un nombre, comme `YearPicker` ; `onDate` donne le 1er janvier. Seule la règle `disabledYears` est acceptée : il n’y a ici ni jour ni mois.' ,
            field : { label : 'Millésime' , helper : 'Tapez quatre chiffres, ou ouvrez la grille.' } ,
            note  : 'De 1950 à cette année, avec la première année de chaque décennie grisée. Une année tapée hors limites est ramenée à la plus proche.' ,
        } ,
    } ,

    en :
    {
        accepted : 'Accepted :' ,
        date     : 'Date :' ,
        refused  : 'Last refused :' ,
        selected : 'Selected :' ,
        text     : 'Text :' ,
        yearRead : 'Year :' ,

        year :
        {
            title : 'Year picker' ,
            text  : 'The 12-year grid of the calendar, used alone. The value is a `number`. The chevrons move 12 years at a time.' ,
            note  : 'clearable : click the selected year again, or press Escape, to clear it.' ,
        } ,

        yearBounds :
        {
            title : 'Bounds and blocked years' ,
            text  : '`min` and `max` take a `Date` or a year, and a year counts whole. They stop the chevrons too. `disabledYears` greys years without stopping the navigation : here, those that are not leap years.' ,
        } ,

        month :
        {
            title : 'Month picker' ,
            text  : 'A month **without a year** : a season, a month that comes back every year. The value is the number of the month, from `0` to `11`. The names follow the language.' ,
            note  : 'clearable : click the selected month again, or press Escape, to clear it.' ,
        } ,

        monthNames :
        {
            title : 'Full names, three per row, without the summer' ,
            text  : 'Short names fit four to a row ; full names ask for three columns, with `columns` and `labelFormat`. `disabledMonths` takes a number, a `{ year , month }` pair, a list or a function.' ,
        } ,

        period :
        {
            title : 'Month and year picker' ,
            text  : 'The grid of months, with the year at the top. Clicking the year opens the grid of years. Only the month gives a value : a `Date`, the first day of the month.' ,
            note  : 'Click the year at the top to open the grid of years.' ,
        } ,

        billing :
        {
            title    : 'Bounded to the current year' ,
            text     : '`min` on the 1st of January and `max` on today : the chevrons go off at both ends, and the months to come cannot be chosen.' ,
            selected : 'Billing period :' ,
        } ,

        popover :
        {
            title      : 'In a panel, or in the middle of the screen' ,
            text       : 'These grids go wherever you want : a page, a card, a panel. With `PopoverButton`, the panel opens under its button on a computer, in the middle of the screen on a phone. The `panel` function receives `close`, to call once the choice is made.' ,
            pickPeriod : 'Pick a period' ,
            pickYear   : 'Pick a year' ,
            chosenYear : 'Year {0}' ,
            responsive : 'display="responsive" : depends on the width of the screen' ,
            modal      : 'display="modal" : in the middle of the screen' ,
        } ,

        inputPeriod :
        {
            title : 'Input month and year picker' ,
            text  : 'A `mm/yyyy` field and the grid of months in the same panel. It is used as `InputDatePicker` is, without the days : `onDate` always gives the first day of the month.' ,
            field : { label : 'Billing period' , helper : 'Type 09/2026, or open the grid.' } ,
            note  : 'Bounded to today : a billing period is not in the future.' ,
        } ,

        strict :
        {
            title : 'Refuse what is typed too (`strict`)' ,
            text  : 'The second half of the year is blocked : if you type `09/2026`, the field shows an error and gives no date. A month partly out of bounds is not blocked ; its days are.' ,
            field : { label : 'Semester' } ,
            note  : 'Bounds given as years count the whole year.' ,
        } ,

        inputYear :
        {
            title : 'Input year picker' ,
            text  : 'Four digits. `onYear` gives a number, as `YearPicker` does ; `onDate` gives the 1st of January. Only the `disabledYears` rule is accepted : there is no day and no month here.' ,
            field : { label : 'Vintage' , helper : 'Type four digits, or open the grid.' } ,
            note  : 'From 1950 to this year, with the first year of each decade greyed. A year typed out of bounds comes back to the nearest one.' ,
        } ,
    } ,
} ;

export default monthYear ;
