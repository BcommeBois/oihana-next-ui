const time =
{
    fr :
    {
        columns :
        {
            title      : 'Choisir une heure en colonnes (`TimeColumns`)' ,
            text       : 'Faites défiler une colonne, ou cliquez sur une valeur. Le bouton du bas choisit l’heure qu’il est.' ,
            day        : 'Sur 24 heures, de 5 en 5 minutes' ,
            half       : 'Sur 12 heures, avec les secondes' ,
            bounds     : 'Entre {0} et {1}' ,
            boundsText : 'Les heures hors des limites sont grisées.' ,
        } ,

        field :
        {
            title      : 'Un champ et ses colonnes (`InputTimePicker`)' ,
            text       : 'Tapez l’heure, ou choisissez-la dans les colonnes : dans un panneau sur ordinateur, dans une fenêtre sur téléphone. `display` impose l’un ou l’autre. Le panneau reste ouvert jusqu’à un clic en dehors ou la touche Échap. Avec `footer`, l’heure n’est prise en compte qu’avec le bouton de validation.' ,
            auto       : 'Selon l’écran' ,
            autoHelp   : 'Tapez, ou choisissez. La croix efface.' ,
            half       : 'Sur 12 heures' ,
            dropdown   : 'Toujours dans un panneau' ,
            modal      : 'Toujours dans une fenêtre' ,
            seconds    : 'Avec les secondes' ,
            footer     : 'Avec des boutons de validation' ,
            footerHelp : 'L’heure change quand vous validez.' ,
            chosen     : 'Heure choisie (premier champ) :' ,
        } ,
    } ,

    en :
    {
        columns :
        {
            title      : 'Choosing a time in columns (`TimeColumns`)' ,
            text       : 'Scroll a column, or click a value. The button at the bottom chooses the time it is now.' ,
            day        : 'Over 24 hours, every 5 minutes' ,
            half       : 'Over 12 hours, with the seconds' ,
            bounds     : 'Between {0} and {1}' ,
            boundsText : 'The times out of the limits are greyed out.' ,
        } ,

        field :
        {
            title      : 'A field and its columns (`InputTimePicker`)' ,
            text       : 'Type the time, or choose it in the columns: in a panel on a computer, in a window on a phone. `display` forces one or the other. The panel stays open until a click outside or the Escape key. With `footer`, the time only counts once the confirm button is pressed.' ,
            auto       : 'Depending on the screen' ,
            autoHelp   : 'Type, or choose. The cross clears.' ,
            half       : 'Over 12 hours' ,
            dropdown   : 'Always in a panel' ,
            modal      : 'Always in a window' ,
            seconds    : 'With the seconds' ,
            footer     : 'With confirm buttons' ,
            footerHelp : 'The time changes when you confirm.' ,
            chosen     : 'Chosen time (first field):' ,
        } ,
    } ,
} ;

export default time ;
