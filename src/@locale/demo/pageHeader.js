const pageHeader =
{
    fr :
    {
        title          : 'Le titre seul (`title`)' ,
        texts          : 'Avec un sous-titre et une description (`subtitle`, `description`)' ,

        icon :
        {
            title     : 'Avec une icône (`icon`)' ,
            text      : '`icon` accepte un composant ou un élément déjà dessiné. Une page dessinée par le serveur donne l’élément : elle ne peut pas transmettre un composant.' ,
            component : 'Un composant' ,
            element   : 'Un élément' ,
        } ,
        right : { title : 'Des boutons à droite (`right`)' } ,
        divider : { title : 'Une ligne dessous (`showDivider`)' , below : 'Le contenu de la page commence ici.' } ,
        animated : { title : 'Une entrée animée (`animated`, `MotionComponent`)' } ,
        avatar : { title : 'Un autre avatar (`avatar`)' } ,
        none : { title : 'Sans avatar (`showAvatar={ false }`)' } ,

        things :
        {
            title : 'L’en-tête d’une page de `ThingsPage`' ,
            text  : '`ThingsPage` dessine cet en-tête, avec les textes du fichier de langue et l’icône.' ,
        } ,

        stack :
        {
            title       : 'Les boutons passent à la ligne (`stackBelow`)' ,
            text        : 'Sous la largeur choisie, les boutons prennent leur propre ligne et le titre garde la sienne. Réduisez la fenêtre pour voir le deuxième changer.' ,
            wide        : '`2xl` : à la ligne sur presque tous les écrans' ,
            usual       : '`sm`, par défaut : à la ligne sous 640 pixels' ,
            never       : '`false` : jamais à la ligne' ,
            description : 'Un texte assez long pour prendre la place des boutons de droite.' ,
        } ,
        products       : 'Produits' ,
        productsText   : 'Consultez et gérez tous les produits.' ,
        results        : '48 résultats' ,
        customers      : 'Clients' ,
        dashboard      : 'Tableau de bord' ,
        overview       : 'Vue d’ensemble' ,
        week           : 'Votre activité de la semaine.' ,
        orders         : 'Commandes' ,
        documents      : 'Documents' ,
        files          : '12 fichiers' ,
        synced         : 'À jour' ,
        notifications  : 'Notifications' ,
        unread         : '3 non lues' ,
        settings       : 'Réglages' ,
        settingsText   : 'Gérez votre compte et vos préférences.' ,
        initials       : 'AO' ,
        studio         : 'Atelier Ouest' ,
        studioSubtitle : 'Dessin et maquettes' ,
        studioText     : 'Tout ce que fait l’atelier, au même endroit.' ,
        tools          : 'Outils partagés' ,
        toolsSubtitle  : 'Réservés à l’heure' ,
        refresh        : 'Actualiser' ,
        add            : 'Ajouter' ,
        order          : 'Nouvelle commande' ,
        edit           : 'Modifier' ,
    } ,

    en :
    {
        title          : 'The title alone (`title`)' ,
        texts          : 'With a subtitle and a description (`subtitle`, `description`)' ,

        icon :
        {
            title     : 'With an icon (`icon`)' ,
            text      : '`icon` takes a component or an element already drawn. A page drawn by the server gives the element: it cannot pass a component on.' ,
            component : 'A component' ,
            element   : 'An element' ,
        } ,
        right : { title : 'Buttons on the right (`right`)' } ,
        divider : { title : 'A line below (`showDivider`)' , below : 'The content of the page starts here.' } ,
        animated : { title : 'An animated entrance (`animated`, `MotionComponent`)' } ,
        avatar : { title : 'Another avatar (`avatar`)' } ,
        none : { title : 'Without an avatar (`showAvatar={ false }`)' } ,

        things :
        {
            title : 'The header of a `ThingsPage` page' ,
            text  : '`ThingsPage` draws this header, with the texts of the language file and the icon.' ,
        } ,

        stack :
        {
            title       : 'The buttons go to the next line (`stackBelow`)' ,
            text        : 'Below the chosen width, the buttons take a line of their own and the title keeps its own. Narrow the window to see the second one change.' ,
            wide        : '`2xl`: on the next line on almost every screen' ,
            usual       : '`sm`, by default: on the next line below 640 pixels' ,
            never       : '`false`: never on the next line' ,
            description : 'A text long enough to take the place of the buttons on the right.' ,
        } ,
        products       : 'Products' ,
        productsText   : 'Browse and manage all the products.' ,
        results        : '48 results' ,
        customers      : 'Customers' ,
        dashboard      : 'Dashboard' ,
        overview       : 'Overview' ,
        week           : 'Your activity of the week.' ,
        orders         : 'Orders' ,
        documents      : 'Documents' ,
        files          : '12 files' ,
        synced         : 'Up to date' ,
        notifications  : 'Notifications' ,
        unread         : '3 unread' ,
        settings       : 'Settings' ,
        settingsText   : 'Manage your account and your preferences.' ,
        initials       : 'WS' ,
        studio         : 'West Studio' ,
        studioSubtitle : 'Drawings and models' ,
        studioText     : 'Everything the studio makes, in one place.' ,
        tools          : 'Shared tools' ,
        toolsSubtitle  : 'Booked by the hour' ,
        refresh        : 'Refresh' ,
        add            : 'Add' ,
        order          : 'New order' ,
        edit           : 'Edit' ,
    } ,
} ;

export default pageHeader ;
