const toggle =
{
    fr :
    {
        simple : { title : 'Simple' , dark : 'Thème sombre' , alerts : 'Activer les alertes' } ,

        position :
        {
            title : 'La place du texte (`labelPosition`)' ,
            left  : 'Texte à gauche' ,
            right : 'Texte à droite' ,
        } ,

        inline :
        {
            title  : 'Texte et interrupteur côte à côte (`inline`)' ,
            text   : 'Par défaut, le texte et l’interrupteur sont aux deux bouts de la largeur, comme dans une liste de réglages. Avec `inline`, ils restent côte à côte.' ,
            spread : 'Sur toute la largeur (par défaut)' ,
            left   : 'Côte à côte' ,
            right  : 'Côte à côte, texte à droite' ,
        } ,
        sizes  : 'Les tailles (`size`)' ,
        colors : 'Les couleurs (`color`)' ,

        helper :
        {
            title        : 'Avec une aide (`helper`)' ,
            autosave     : 'Enregistrement automatique' ,
            autosaveHelp : 'Votre travail est enregistré toutes les 5 minutes.' ,
            twoSteps     : 'Connexion en deux étapes' ,
            twoStepsHelp : 'Protège mieux votre compte.' ,
        } ,

        error :
        {
            title         : 'Avec une erreur (`error`)' ,
            cookies       : 'Accepter les cookies' ,
            cookiesError  : 'Il faut accepter les cookies pour continuer.' ,
            location      : 'Activer la position' ,
            locationError : 'Cette fonction a besoin de votre position.' ,
        } ,
        disabled : { title : 'Désactivé (`disabled`)' , off : 'Désactivé, éteint' , on : 'Désactivé, allumé' } ,

        partial :
        {
            title : 'Entre les deux (`indeterminate`)' ,
            text  : 'Pour un état partiel, ou pas encore connu.' ,
            label : 'Synchronisation partielle' ,
        } ,

        controlled :
        {
            title   : 'Une valeur gardée par la page (`checked`)' ,
            state   : 'État actuel :' ,
            label   : 'Thème sombre' ,
            on      : 'Allumé' ,
            off     : 'Éteint' ,
            check   : 'Allumer' ,
            uncheck : 'Éteindre' ,
            toggle  : 'Inverser' ,
        } ,

        group :
        {
            title     : 'Plusieurs interrupteurs, en colonne' ,
            legend    : 'Confidentialité' ,
            autosave  : 'Enregistrement automatique' ,
            analytics : 'Statistiques' ,
            marketing : 'Offres commerciales' ,
        } ,

        grid :
        {
            title      : 'Plusieurs interrupteurs, en grille' ,
            legend     : 'Les fonctions à activer' ,
            dark       : 'Thème sombre' ,
            compact    : 'Affichage serré' ,
            animations : 'Animations' ,
            sounds     : 'Sons' ,
            beta       : 'Fonctions à l’essai' ,
            developer  : 'Mode développeur' ,
        } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            account :
            {
                title      : 'Réglages du compte' ,
                email      : 'Alertes par courriel' ,
                emailText  : 'Recevoir les nouveautés par courriel' ,
                dark       : 'Thème sombre' ,
                darkText   : 'Des couleurs plus douces le soir' ,
                videos     : 'Lecture automatique' ,
                videosText : 'Les vidéos démarrent toutes seules' ,
            } ,

            quick :
            {
                title  : 'Réglages rapides' ,
                dark   : 'Thème sombre' ,
                alerts : 'Alertes' ,
                sound  : 'Son' ,
                plane  : 'Mode avion' ,
            } ,

            privacy :
            {
                title      : 'Confidentialité' ,
                location   : 'Position' ,
                camera     : 'Caméra' ,
                microphone : 'Micro' ,
                contacts   : 'Contacts' ,
            } ,
        } ,
    } ,

    en :
    {
        simple : { title : 'Simple' , dark : 'Dark theme' , alerts : 'Turn the alerts on' } ,

        position :
        {
            title : 'The place of the text (`labelPosition`)' ,
            left  : 'Text on the left' ,
            right : 'Text on the right' ,
        } ,

        inline :
        {
            title  : 'Text and switch side by side (`inline`)' ,
            text   : 'By default, the text and the switch are at the two ends of the width, as in a list of settings. With `inline`, they stay side by side.' ,
            spread : 'Over the whole width (by default)' ,
            left   : 'Side by side' ,
            right  : 'Side by side, text on the right' ,
        } ,
        sizes  : 'The sizes (`size`)' ,
        colors : 'The colours (`color`)' ,

        helper :
        {
            title        : 'With a help text (`helper`)' ,
            autosave     : 'Automatic saving' ,
            autosaveHelp : 'Your work is saved every 5 minutes.' ,
            twoSteps     : 'Two-step sign-in' ,
            twoStepsHelp : 'Protects your account better.' ,
        } ,

        error :
        {
            title         : 'With an error (`error`)' ,
            cookies       : 'Accept the cookies' ,
            cookiesError  : 'The cookies must be accepted to go on.' ,
            location      : 'Turn the location on' ,
            locationError : 'This feature needs your location.' ,
        } ,
        disabled : { title : 'Disabled (`disabled`)' , off : 'Disabled, off' , on : 'Disabled, on' } ,

        partial :
        {
            title : 'In between (`indeterminate`)' ,
            text  : 'For a state that is partial, or not known yet.' ,
            label : 'Partial synchronisation' ,
        } ,

        controlled :
        {
            title   : 'A value kept by the page (`checked`)' ,
            state   : 'Current state:' ,
            label   : 'Dark theme' ,
            on      : 'On' ,
            off     : 'Off' ,
            check   : 'Turn on' ,
            uncheck : 'Turn off' ,
            toggle  : 'Reverse' ,
        } ,

        group :
        {
            title     : 'Several switches, in a column' ,
            legend    : 'Privacy' ,
            autosave  : 'Automatic saving' ,
            analytics : 'Statistics' ,
            marketing : 'Commercial offers' ,
        } ,

        grid :
        {
            title      : 'Several switches, in a grid' ,
            legend     : 'The features to turn on' ,
            dark       : 'Dark theme' ,
            compact    : 'Compact display' ,
            animations : 'Animations' ,
            sounds     : 'Sounds' ,
            beta       : 'Features on trial' ,
            developer  : 'Developer mode' ,
        } ,

        uses :
        {
            title : 'Examples of use' ,

            account :
            {
                title      : 'Account settings' ,
                email      : 'Alerts by e-mail' ,
                emailText  : 'Receive the news by e-mail' ,
                dark       : 'Dark theme' ,
                darkText   : 'Softer colours in the evening' ,
                videos     : 'Automatic playback' ,
                videosText : 'The videos start by themselves' ,
            } ,

            quick :
            {
                title  : 'Quick settings' ,
                dark   : 'Dark theme' ,
                alerts : 'Alerts' ,
                sound  : 'Sound' ,
                plane  : 'Airplane mode' ,
            } ,

            privacy :
            {
                title      : 'Privacy' ,
                location   : 'Location' ,
                camera     : 'Camera' ,
                microphone : 'Microphone' ,
                contacts   : 'Contacts' ,
            } ,
        } ,
    } ,
} ;

export default toggle ;
