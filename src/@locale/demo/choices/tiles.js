const tiles =
{
    fr :
    {
        delivery :
        {
            title      : 'Une seule réponse (`ChoiceTiles`)' ,
            text       : 'Des boutons radio : les flèches du clavier passent d’une tuile à l’autre.' ,
            label      : 'Mode de livraison' ,
            helper     : 'Vous pourrez le changer avant l’envoi.' ,
            home       : 'À domicile' ,
            homeHelp   : 'En deux ou trois jours.' ,
            locker     : 'En point relais' ,
            lockerHelp : 'Le colis vous attend dix jours.' ,
            store      : 'En magasin' ,
            storeHelp  : 'Prêt en deux heures.' ,
        } ,

        interests :
        {
            title   : 'Plusieurs réponses (`multiple`), deux colonnes (`columns`)' ,
            text    : 'Des cases à cocher. Sur un téléphone, il n’y a toujours qu’une colonne.' ,
            label   : 'Centres d’intérêt' ,
            cooking : 'Cuisine' ,
            garden  : 'Jardin' ,
            music   : 'Musique' ,
            reading : 'Lecture' ,
            sport   : 'Sport' ,
            travel  : 'Voyage' ,
        } ,

        rhythm :
        {
            title       : 'Trois colonnes (`columns={ 3 }`)' ,
            label       : 'Recevoir un résumé' ,
            daily       : 'Chaque jour' ,
            dailyHelp   : 'Le matin, à huit heures.' ,
            weekly      : 'Chaque semaine' ,
            weeklyHelp  : 'Le lundi matin.' ,
            monthly     : 'Chaque mois' ,
            monthlyHelp : 'Le premier jour du mois.' ,
        } ,

        garment :
        {
            title   : 'Une autre grille (`gridClassName`)' ,
            text    : 'Deux colonnes dès le téléphone, pour des noms courts. La dernière tuile en prend deux, avec le `className` de son option.' ,
            label   : 'Taille' ,
            measure : 'Sur mesure' ,
        } ,

        disabled :
        {
            title : 'Désactivé (`disabled`)' ,
            one   : 'Une seule tuile' ,
            all   : 'Tout le groupe' ,
        } ,

        error :
        {
            title   : 'En erreur (`error`)' ,
            text    : 'Le message prend la place de `helper`.' ,
            message : 'Choisissez un mode de livraison.' ,
        } ,

        stacked :
        {
            title  : 'L’icône au-dessus du nom (`stacked`)' ,
            text   : 'Trois noms courts restent côte à côte sur un téléphone. Quand la place manque, ou que les textes grandissent, ils passent l’un sous l’autre.' ,
            home   : 'Domicile' ,
            locker : 'Relais' ,
            store  : 'Magasin' ,
        } ,

        zone :
        {
            title : 'Dans une `FormZone`' ,
            text  : 'Le titre est déjà écrit au-dessus : `aria-label` nomme le groupe sans l’afficher.' ,
        } ,

        long :
        {
            title    : 'Un nom et une phrase très longs' ,
            label    : 'Formule' ,
            word     : 'Anticonstitutionnellement-interdépartementalisation' ,
            sentence : 'Une formule dont le nom est assez long pour passer à la ligne' ,
            help     : 'Cette phrase est assez longue pour tenir sur trois lignes : elle dit ce que la réponse change, ce qu’elle ne change pas, et ce que l’on pourra encore modifier plus tard.' ,
        } ,

        dialog :
        {
            title : 'Dans une fenêtre qui défile' ,
            text  : 'Au clavier, seul le contenu de la fenêtre défile.' ,
            open  : 'Ouvrir la fenêtre' ,
            modal : 'Vos préférences' ,
        } ,

        single :
        {
            title    : 'Une tuile seule (`ChoiceTile`)' ,
            gift     : 'Emballage cadeau' ,
            giftHelp : 'Avec une carte à votre nom.' ,
        } ,
    } ,

    en :
    {
        delivery :
        {
            title      : 'A single answer (`ChoiceTiles`)' ,
            text       : 'Radio buttons: the arrow keys go from one tile to the next.' ,
            label      : 'Delivery' ,
            helper     : 'You can change it before it is sent.' ,
            home       : 'At home' ,
            homeHelp   : 'In two or three days.' ,
            locker     : 'At a pickup point' ,
            lockerHelp : 'Your parcel is kept for ten days.' ,
            store      : 'In store' ,
            storeHelp  : 'Ready in two hours.' ,
        } ,

        interests :
        {
            title   : 'Several answers (`multiple`), two columns (`columns`)' ,
            text    : 'Checkboxes. On a phone, there is always a single column.' ,
            label   : 'Interests' ,
            cooking : 'Cooking' ,
            garden  : 'Gardening' ,
            music   : 'Music' ,
            reading : 'Reading' ,
            sport   : 'Sport' ,
            travel  : 'Travel' ,
        } ,

        rhythm :
        {
            title       : 'Three columns (`columns={ 3 }`)' ,
            label       : 'Receive a summary' ,
            daily       : 'Every day' ,
            dailyHelp   : 'In the morning, at eight.' ,
            weekly      : 'Every week' ,
            weeklyHelp  : 'On Monday morning.' ,
            monthly     : 'Every month' ,
            monthlyHelp : 'On the first day of the month.' ,
        } ,

        garment :
        {
            title   : 'Another grid (`gridClassName`)' ,
            text    : 'Two columns from the phone up, for short names. The last tile takes two, with the `className` of its option.' ,
            label   : 'Size' ,
            measure : 'Made to measure' ,
        } ,

        disabled :
        {
            title : 'Disabled (`disabled`)' ,
            one   : 'A single tile' ,
            all   : 'The whole group' ,
        } ,

        error :
        {
            title   : 'With an error (`error`)' ,
            text    : 'The message takes the place of `helper`.' ,
            message : 'Choose a delivery.' ,
        } ,

        stacked :
        {
            title  : 'The icon above the name (`stacked`)' ,
            text   : 'Three short names stay side by side on a phone. When there is no room, or the texts grow, they go one under the other.' ,
            home   : 'Home' ,
            locker : 'Locker' ,
            store  : 'Store' ,
        } ,

        zone :
        {
            title : 'In a `FormZone`' ,
            text  : 'The title is already written above: `aria-label` names the group without showing it.' ,
        } ,

        long :
        {
            title    : 'A very long name and sentence' ,
            label    : 'Plan' ,
            word     : 'Pneumonoultramicroscopicsilicovolcanoconiosis-antidisestablishmentarianism' ,
            sentence : 'A plan whose name is long enough to go on a second line' ,
            help     : 'This sentence is long enough to take three lines: it says what the answer changes, what it does not change, and what can still be modified later on.' ,
        } ,

        dialog :
        {
            title : 'In a window that scrolls' ,
            text  : 'With the keyboard, only the content of the window scrolls.' ,
            open  : 'Open the window' ,
            modal : 'Your preferences' ,
        } ,

        single :
        {
            title    : 'A tile alone (`ChoiceTile`)' ,
            gift     : 'Gift wrapping' ,
            giftHelp : 'With a card in your name.' ,
        } ,
    } ,
} ;

export default tiles ;
