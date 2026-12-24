const checkbox =
{
    fr :
    {
        simple :
        {
            title    : 'Simple' ,
            remember : 'Se souvenir de moi' ,
            terms    : 'J’accepte les conditions d’utilisation' ,
        } ,

        position :
        {
            title : 'La place du texte (`labelPosition`)' ,
            left  : 'Texte à gauche' ,
            right : 'Texte à droite' ,
        } ,
        sizes  : 'Les tailles (`size`)' ,
        colors : 'Les couleurs (`color`)' ,

        helper :
        {
            title      : 'Avec une aide (`helper`)' ,
            news       : 'Recevoir la lettre d’information' ,
            newsHelp   : 'Vous pouvez vous désinscrire à tout moment.' ,
            alerts     : 'Activer les alertes' ,
            alertsHelp : 'Pour être prévenu des nouveautés importantes.' ,
        } ,

        error :
        {
            title      : 'Avec une erreur (`error`)' ,
            terms      : 'J’accepte les conditions d’utilisation' ,
            termsError : 'Il faut accepter les conditions pour continuer.' ,
            join       : 'Je m’inscris' ,
            joinError  : 'Cette case est obligatoire.' ,
        } ,
        disabled : { title : 'Désactivée (`disabled`)' , off : 'Désactivée, non cochée' , on : 'Désactivée, cochée' } ,

        partial :
        {
            title : 'À moitié cochée (`indeterminate`)' ,
            text  : 'Utile pour une case « Tout choisir », quand une partie seulement des lignes est choisie.' ,
            all   : 'Tout choisir' ,
        } ,

        controlled :
        {
            title   : 'Une valeur gardée par la page (`checked`)' ,
            state   : 'État actuel :' ,
            label   : 'Cochez-moi' ,
            on      : 'Cochée' ,
            off     : 'Non cochée' ,
            check   : 'Cocher' ,
            uncheck : 'Décocher' ,
            toggle  : 'Inverser' ,
        } ,

        group :
        {
            title         : 'Plusieurs cases, en colonne' ,
            legend        : 'Les messages que je veux recevoir' ,
            notifications : 'Les alertes par courriel' ,
            updates       : 'Les nouveautés du produit' ,
            marketing     : 'Les offres commerciales' ,
        } ,

        grid :
        {
            title     : 'Plusieurs cases, en grille' ,
            legend    : 'Les fonctions à activer' ,
            dark      : 'Thème sombre' ,
            analytics : 'Statistiques' ,
            autosave  : 'Enregistrement automatique' ,
            twoSteps  : 'Connexion en deux étapes' ,
            api       : 'Accès à l’API' ,
            export    : 'Export des données' ,
        } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            login :
            {
                title    : 'Connexion' ,
                email    : 'Adresse électronique' ,
                password : 'Mot de passe' ,
                remember : 'Se souvenir de moi' ,
                submit   : 'Se connecter' ,
            } ,

            signup :
            {
                title  : 'Inscription' ,
                terms  : 'J’accepte les conditions d’utilisation' ,
                error  : 'Il faut accepter pour continuer.' ,
                submit : 'Créer mon compte' ,
            } ,

            filters :
            {
                title       : 'Filtres' ,
                category    : 'Catégorie' ,
                electronics : 'Électronique' ,
                furniture   : 'Meubles' ,
                clothing    : 'Vêtements' ,
                price       : 'Prix' ,
                under       : 'Moins de {0}' ,
                between     : 'De {0} à {1}' ,
                over        : 'Plus de {0}' ,
                apply       : 'Appliquer les filtres' ,
            } ,
        } ,
    } ,

    en :
    {
        simple : { title : 'Simple' , remember : 'Remember me' , terms : 'I accept the terms of use' } ,

        position :
        {
            title : 'The place of the text (`labelPosition`)' ,
            left  : 'Text on the left' ,
            right : 'Text on the right' ,
        } ,
        sizes  : 'The sizes (`size`)' ,
        colors : 'The colours (`color`)' ,

        helper :
        {
            title      : 'With a help text (`helper`)' ,
            news       : 'Receive the newsletter' ,
            newsHelp   : 'You can unsubscribe at any time.' ,
            alerts     : 'Turn the alerts on' ,
            alertsHelp : 'To be told about the important news.' ,
        } ,

        error :
        {
            title      : 'With an error (`error`)' ,
            terms      : 'I accept the terms of use' ,
            termsError : 'The terms must be accepted to go on.' ,
            join       : 'I sign up' ,
            joinError  : 'This box is required.' ,
        } ,
        disabled : { title : 'Disabled (`disabled`)' , off : 'Disabled, not ticked' , on : 'Disabled, ticked' } ,

        partial :
        {
            title : 'Half ticked (`indeterminate`)' ,
            text  : 'Useful for a “Select all” box, when only some of the rows are selected.' ,
            all   : 'Select all' ,
        } ,

        controlled :
        {
            title   : 'A value kept by the page (`checked`)' ,
            state   : 'Current state:' ,
            label   : 'Tick me' ,
            on      : 'Ticked' ,
            off     : 'Not ticked' ,
            check   : 'Tick' ,
            uncheck : 'Untick' ,
            toggle  : 'Reverse' ,
        } ,

        group :
        {
            title         : 'Several boxes, in a column' ,
            legend        : 'The messages I want to receive' ,
            notifications : 'The alerts by e-mail' ,
            updates       : 'The news of the product' ,
            marketing     : 'The commercial offers' ,
        } ,

        grid :
        {
            title     : 'Several boxes, in a grid' ,
            legend    : 'The features to turn on' ,
            dark      : 'Dark theme' ,
            analytics : 'Statistics' ,
            autosave  : 'Automatic saving' ,
            twoSteps  : 'Two-step sign-in' ,
            api       : 'API access' ,
            export    : 'Data export' ,
        } ,

        uses :
        {
            title : 'Examples of use' ,

            login :
            {
                title    : 'Sign in' ,
                email    : 'E-mail address' ,
                password : 'Password' ,
                remember : 'Remember me' ,
                submit   : 'Sign in' ,
            } ,

            signup :
            {
                title  : 'Sign up' ,
                terms  : 'I accept the terms of use' ,
                error  : 'You must accept to go on.' ,
                submit : 'Create my account' ,
            } ,

            filters :
            {
                title       : 'Filters' ,
                category    : 'Category' ,
                electronics : 'Electronics' ,
                furniture   : 'Furniture' ,
                clothing    : 'Clothing' ,
                price       : 'Price' ,
                under       : 'Under {0}' ,
                between     : 'From {0} to {1}' ,
                over        : 'Over {0}' ,
                apply       : 'Apply the filters' ,
            } ,
        } ,
    } ,
} ;

export default checkbox ;
