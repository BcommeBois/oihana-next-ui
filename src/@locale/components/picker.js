/**
 * Default labels of the picker family — `Popover` and the inputs built on it
 * (`InputColor`, `InputDatePicker`, `InputDateRangePicker`, `InputDateTimePicker`,
 * `InputDateTimeRange`, `InputDateTimeRangePicker`, `InputMonthYearPicker`,
 * `InputTimePicker`, `InputYearPicker`).
 *
 * `Popover` reads the root keys (`apply`, `cancel`) ; each input reads its own
 * sub-block for the labels that name *what* is being picked, and leaves the two
 * footer buttons to `Popover`. `InputColor` is the exception : it opens a `Modal`
 * rather than a `Popover`, so it reads `apply` / `cancel` here itself — the
 * picker wording (« Appliquer ») is not the modal one (« OK »).
 *
 * The choosing family (`PickerTrigger`, `OptionPickerModal`, `PagedPickerModal`)
 * reads the `trigger`, `option` and `paged` sub-blocks, and `close` at the root
 * for its modals' footer.
 *
 * In `color`, `hue`, `alpha` and `saturation` name the three controls of `ColorPicker`,
 * `saturationValue` reads the last one aloud, and `preset` names a swatch (`{0}`, its colour).
 *
 * `clear` and `open` at the root are last resorts for a variant that declares
 * neither ; prefer naming the target in the sub-block, an aria-label saying
 * « Effacer » alone tells a screen reader nothing.
 */
const picker =
{
    fr :
    {
        apply  : 'Appliquer' ,
        cancel : 'Annuler' ,
        close  : 'Fermer' ,
        clear  : 'Effacer' ,
        open   : 'Ouvrir' ,

        color :
        {
            alpha           : 'Opacité' ,
            clear           : 'Retirer la couleur' ,
            eyeDropper      : 'Choisir une couleur à l’écran' ,
            hue             : 'Teinte' ,
            preset          : 'Choisir {0}' ,
            presets         : 'Préréglages' ,
            saturation      : 'Saturation et luminosité' ,
            saturationValue : 'Saturation {0} %, luminosité {1} %' ,
            title           : 'Choisir une couleur' ,
        } ,

        date :
        {
            clear    : 'Effacer la date' ,
            disabled : 'Cette date n’est pas disponible' ,
            open     : 'Ouvrir le calendrier' ,
        } ,

        dateRange :
        {
            clear    : 'Effacer la période' ,
            disabled : 'Cette période n’est pas disponible' ,
            open     : 'Ouvrir le calendrier' ,
        } ,

        dateTime :
        {
            clear    : 'Effacer la date et l’heure' ,
            disabled : 'Cette date n’est pas disponible' ,
            open     : 'Ouvrir le sélecteur de date et d’heure' ,
        } ,

        dateTimeRange :
        {
            clearEnd   : 'Effacer la fin' ,
            clearStart : 'Effacer le début' ,
            disabled   : 'Cette date n’est pas disponible' ,
            duration   : 'Durée' ,
            end        : 'Fin' ,
            incomplete : 'Cette date n’est pas complète' ,
            meridiem   : 'Matin ou après-midi' ,
            name       : 'Début et fin' ,
            openEnd    : 'Choisir la fin' ,
            openStart  : 'Choisir le début' ,
            reversed   : 'La fin doit suivre le début' ,
            start      : 'Début' ,
        } ,

        monthYear :
        {
            clear    : 'Effacer le mois' ,
            disabled : 'Ce mois n’est pas disponible' ,
            open     : 'Ouvrir le sélecteur de mois' ,
        } ,

        option :
        {
            empty       : 'Aucun résultat pour « {0} »' ,
            search      : 'Rechercher…' ,
            searchClear : 'Effacer la recherche' ,
        } ,

        paged :
        {
            empty  : 'Aucun résultat.' ,
            error  : 'Le chargement a échoué.' ,
            retry  : 'Réessayer' ,
            search : 'Rechercher…' ,
        } ,

        trigger :
        {
            change : 'Changer' ,
        } ,

        time :
        {
            clear  : 'Effacer l’heure' ,
            hour   : 'H' ,
            minute : 'Min' ,
            now    : 'Maintenant' ,
            open   : 'Ouvrir le sélecteur d’heure' ,
            second : 'Sec' ,
        } ,

        year :
        {
            clear    : 'Effacer l’année' ,
            disabled : 'Cette année n’est pas disponible' ,
            open     : 'Ouvrir le sélecteur d’année' ,
        } ,
    } ,

    en :
    {
        apply  : 'Apply' ,
        cancel : 'Cancel' ,
        close  : 'Close' ,
        clear  : 'Clear' ,
        open   : 'Open' ,

        color :
        {
            alpha           : 'Alpha' ,
            clear           : 'Clear color' ,
            eyeDropper      : 'Pick a color from the screen' ,
            hue             : 'Hue' ,
            preset          : 'Use {0}' ,
            presets         : 'Presets' ,
            saturation      : 'Saturation and brightness' ,
            saturationValue : 'Saturation {0}%, brightness {1}%' ,
            title           : 'Pick a color' ,
        } ,

        date :
        {
            clear    : 'Clear date' ,
            disabled : 'This date is not available' ,
            open     : 'Open calendar' ,
        } ,

        dateRange :
        {
            clear    : 'Clear date range' ,
            disabled : 'This period is not available' ,
            open     : 'Open calendar' ,
        } ,

        dateTime :
        {
            clear    : 'Clear date-time' ,
            disabled : 'This date is not available' ,
            open     : 'Open date-time picker' ,
        } ,

        dateTimeRange :
        {
            clearEnd   : 'Clear the end' ,
            clearStart : 'Clear the start' ,
            disabled   : 'This date is not available' ,
            duration   : 'Duration' ,
            end        : 'End' ,
            incomplete : 'This date is not complete' ,
            meridiem   : 'Morning or afternoon' ,
            name       : 'Start and end' ,
            openEnd    : 'Choose the end' ,
            openStart  : 'Choose the start' ,
            reversed   : 'The end must follow the start' ,
            start      : 'Start' ,
        } ,

        monthYear :
        {
            clear    : 'Clear month' ,
            disabled : 'This month is not available' ,
            open     : 'Open month picker' ,
        } ,

        option :
        {
            empty       : 'No result for « {0} »' ,
            search      : 'Search…' ,
            searchClear : 'Clear search' ,
        } ,

        paged :
        {
            empty  : 'No result.' ,
            error  : 'Loading failed.' ,
            retry  : 'Retry' ,
            search : 'Search…' ,
        } ,

        trigger :
        {
            change : 'Change' ,
        } ,

        time :
        {
            clear  : 'Clear time' ,
            hour   : 'Hr' ,
            minute : 'Min' ,
            now    : 'Now' ,
            open   : 'Open time picker' ,
            second : 'Sec' ,
        } ,

        year :
        {
            clear    : 'Clear year' ,
            disabled : 'This year is not available' ,
            open     : 'Open year picker' ,
        } ,
    } ,
} ;

export default picker ;
