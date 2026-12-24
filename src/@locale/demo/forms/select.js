const select =
{
    fr :
    {
        pick :
        {
            color    : 'Choisir une couleur' ,
            font     : 'Choisir une police' ,
            browser  : 'Choisir un navigateur' ,
            fruit    : 'Choisir un fruit' ,
            country  : 'Choisir un pays' ,
            theme    : 'Choisir un thème' ,
            status   : 'Choisir un statut' ,
            language : 'Choisir un langage' ,
            option   : 'Choisir une valeur' ,
            speech   : 'Choisir une langue' ,
            zone     : 'Choisir un fuseau horaire' ,
        } ,
        colorNames : { red : 'Rouge' , yellow : 'Jaune' , purple : 'Violet' } ,
        fruits : { apple : 'Pomme' , orange : 'Orange' , pear : 'Poire' } ,
        themes : { light : 'Clair' , dark : 'Sombre' , auto : 'Comme l’appareil' } ,
        simple : 'Simple' ,
        label : { title : 'Avec un nom (`label`)' , label : 'Couleur préférée' } ,
        ghost : { title : 'Sans fond (`style="ghost"`)' , label : 'Police' } ,

        fieldset :
        {
            title  : 'Avec un cadre et une aide (`useFieldset` et `helper`)' ,
            legend : 'Navigateur' ,
            helper : 'Le navigateur ouvert par défaut.' ,
        } ,
        colors : 'Les couleurs (`color`)' ,
        sizes  : 'Les tailles (`size`)' ,
        disabled : { title : 'Désactivée (`disabled`)' , label : 'Liste désactivée' , option : 'Rien à choisir ici' } ,
        error : { title : 'Avec une erreur (`error`)' , label : 'Pays' , text : 'Choisissez un pays.' } ,

        helper :
        {
            title : 'Avec une aide (`helper`)' ,
            label : 'Thème' ,
            text  : 'Change les couleurs de toute l’application.' ,
        } ,

        actions :
        {
            title   : 'Avec un bouton (`actions`)' ,
            label   : 'Statut' ,
            clear   : 'Effacer le choix' ,
            active  : 'En cours' ,
            pending : 'En attente' ,
            done    : 'Terminé' ,
        } ,

        controlled :
        {
            title  : 'Une valeur gardée par la page (`value`)' ,
            label  : 'Langage de programmation' ,
            none   : 'Aucun choix pour le moment.' ,
            chosen : 'Votre choix : {0}' ,
        } ,

        validator :
        {
            title  : 'Vérifiée par le navigateur (`useValidator`)' ,
            label  : 'Champ obligatoire' ,
            hint   : 'Ce champ est obligatoire.' ,
            option : 'Valeur {0}' ,
        } ,
        native : { title : 'Sans la flèche (`appearance-none`)' , label : 'Couleur' } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            profile :
            {
                title    : 'Mon profil' ,
                country  : 'Pays' ,
                language : 'Langue' ,
                zone     : 'Fuseau horaire' ,
                theme    : 'Thème' ,
                save     : 'Enregistrer' ,
            } ,

            sort :
            {
                title : 'Trier une liste' ,
                by    : 'Trier par' ,
                name  : 'Nom' ,
                date  : 'Date' ,
                size  : 'Taille' ,
                order : 'Ordre' ,
                asc   : 'Croissant' ,
                desc  : 'Décroissant' ,
                apply : 'Appliquer' ,
            } ,
        } ,
    } ,

    en :
    {
        pick :
        {
            color    : 'Choose a colour' ,
            font     : 'Choose a font' ,
            browser  : 'Choose a browser' ,
            fruit    : 'Choose a fruit' ,
            country  : 'Choose a country' ,
            theme    : 'Choose a theme' ,
            status   : 'Choose a status' ,
            language : 'Choose a language' ,
            option   : 'Choose a value' ,
            speech   : 'Choose a language' ,
            zone     : 'Choose a time zone' ,
        } ,
        colorNames : { red : 'Red' , yellow : 'Yellow' , purple : 'Purple' } ,
        fruits : { apple : 'Apple' , orange : 'Orange' , pear : 'Pear' } ,
        themes : { light : 'Light' , dark : 'Dark' , auto : 'Same as the device' } ,
        simple : 'Simple' ,
        label : { title : 'With a name (`label`)' , label : 'Favourite colour' } ,
        ghost : { title : 'Without a background (`style="ghost"`)' , label : 'Font' } ,

        fieldset :
        {
            title  : 'With a frame and a help text (`useFieldset` and `helper`)' ,
            legend : 'Browser' ,
            helper : 'The browser opened by default.' ,
        } ,
        colors : 'The colours (`color`)' ,
        sizes  : 'The sizes (`size`)' ,
        disabled : { title : 'Disabled (`disabled`)' , label : 'Disabled list' , option : 'Nothing to choose here' } ,
        error : { title : 'With an error (`error`)' , label : 'Country' , text : 'Choose a country.' } ,

        helper :
        {
            title : 'With a help text (`helper`)' ,
            label : 'Theme' ,
            text  : 'Changes the colours of the whole application.' ,
        } ,

        actions :
        {
            title   : 'With a button (`actions`)' ,
            label   : 'Status' ,
            clear   : 'Clear the choice' ,
            active  : 'Active' ,
            pending : 'Pending' ,
            done    : 'Done' ,
        } ,

        controlled :
        {
            title  : 'A value kept by the page (`value`)' ,
            label  : 'Programming language' ,
            none   : 'No choice yet.' ,
            chosen : 'Your choice: {0}' ,
        } ,

        validator :
        {
            title  : 'Checked by the browser (`useValidator`)' ,
            label  : 'Required field' ,
            hint   : 'This field is required.' ,
            option : 'Value {0}' ,
        } ,
        native : { title : 'Without the arrow (`appearance-none`)' , label : 'Colour' } ,

        uses :
        {
            title : 'Examples of use' ,

            profile :
            {
                title    : 'My profile' ,
                country  : 'Country' ,
                language : 'Language' ,
                zone     : 'Time zone' ,
                theme    : 'Theme' ,
                save     : 'Save' ,
            } ,

            sort :
            {
                title : 'Sorting a list' ,
                by    : 'Sort by' ,
                name  : 'Name' ,
                date  : 'Date' ,
                size  : 'Size' ,
                order : 'Order' ,
                asc   : 'Ascending' ,
                desc  : 'Descending' ,
                apply : 'Apply' ,
            } ,
        } ,
    } ,
} ;

export default select ;
