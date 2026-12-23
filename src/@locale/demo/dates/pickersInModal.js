const pickersInModal =
{
    fr :
    {
        title    : 'Dans une fenêtre' ,
        text     : 'Le panneau d’un sélecteur s’affiche dans la fenêtre qui le contient (`dialog[open]`) : il passe au-dessus d’elle et reste cliquable. Échap ferme d’abord le sélecteur, puis la fenêtre.' ,
        open     : 'Ouvrir la fenêtre' ,
        modal    : { title : 'Modifier' , agree : 'OK' } ,
        date     : { label : 'Date' , helper : 'Un panneau sous le champ, ou au milieu de l’écran sur un téléphone.' } ,
        time     : { label : 'Heure' } ,
        dateTime : { label : 'Date et heure' , helper : 'footer : « Appliquer » valide, « Annuler » ne change rien.' } ,
        slot     : { label : 'Créneau' } ,
    } ,

    en :
    {
        title    : 'Inside a modal' ,
        text     : 'The panel of a picker is drawn in the window that holds it (`dialog[open]`) : it sits above it and can be clicked. Escape closes the picker first, then the window.' ,
        open     : 'Open the window' ,
        modal    : { title : 'Edit' , agree : 'OK' } ,
        date     : { label : 'Date' , helper : 'A panel under the field, or in the middle of the screen on a phone.' } ,
        time     : { label : 'Time' } ,
        dateTime : { label : 'Date and time' , helper : 'footer : “Apply” commits, “Cancel” changes nothing.' } ,
        slot     : { label : 'Slot' } ,
    } ,
} ;

export default pickersInModal ;
