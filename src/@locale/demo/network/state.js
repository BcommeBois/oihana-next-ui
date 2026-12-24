const state =
{
    fr :
    {
        labels :
        {
            online       : 'En ligne' ,
            offline      : 'Hors ligne' ,
            onlineLabel  : 'Réseau : en ligne' ,
            offlineLabel : 'Réseau : hors ligne' ,
        } ,
        sizes : 'Les tailles (`size`)' ,

        type :
        {
            title : 'Le type de connexion (`showType`)' ,
            text  : 'Une icône montre le type de connexion : wifi, réseau mobile, câble ou Bluetooth. Tous les navigateurs ne le donnent pas : l’icône est alors générale.' ,
        } ,

        texts :
        {
            title   : 'Les textes (`onlineText` et `offlineText`)' ,
            text    : 'Le texte s’affiche au survol. `onlineLabel` et `offlineLabel` sont lus par les lecteurs d’écran.' ,
            usual   : 'Sans réglage : les textes sont en anglais' ,
            own     : 'Avec vos propres textes' ,
            online  : 'Connecté' ,
            offline : 'Déconnecté' ,
        } ,

        live :
        {
            title : 'À essayer' ,
            text  : 'Coupez votre connexion puis remettez-la : le voyant change tout de suite.' ,
            state : 'État' ,
            type  : 'Type' ,
        } ,

        uses :
        {
            title : 'Des exemples d’usage' ,

            navbar :
            {
                title     : 'Dans une barre de navigation' ,
                brand     : 'Oihana' ,
                dashboard : 'Tableau de bord' ,
                settings  : 'Réglages' ,
            } ,

            system :
            {
                title    : 'Dans une carte d’état' ,
                network  : 'Réseau' ,
                server   : 'Serveur' ,
                database : 'Base de données' ,
                fine     : 'En service' ,
            } ,
            footer : { title : 'Dans un pied de page' , text : '© 2026 Oihana, tous droits réservés' } ,

            banner :
            {
                title : 'Dans un bandeau' ,
                head  : 'Connexion limitée' ,
                text  : 'Certaines fonctions ne marchent pas hors ligne.' ,
            } ,
            badges : { title : 'Dans des badges' , live : 'En direct' , connected : 'Connecté' , wifi : 'Wifi' } ,

            menu :
            {
                title      : 'Dans un menu' ,
                profile    : 'Profil' ,
                fresh      : 'Nouveau' ,
                settings   : 'Réglages' ,
                connection : 'Connexion' ,
                logout     : 'Se déconnecter' ,
            } ,
        } ,

        props :
        {
            size        : 'La taille : `xs`, `sm`, `md`, `lg` ou `xl`. Par défaut, `md`.' ,
            showType    : 'Montre une icône pour le type de connexion.' ,
            onlineText  : 'Les textes au survol, en ligne et hors ligne.' ,
            onlineLabel : 'Les textes lus par les lecteurs d’écran.' ,
            path        : 'Où lire ces textes dans les fichiers de langue (`online` et `offline`).' ,
            className   : 'Des classes en plus.' ,
        } ,
    } ,

    en :
    {
        labels :
        {
            online       : 'Online' ,
            offline      : 'Offline' ,
            onlineLabel  : 'Network: online' ,
            offlineLabel : 'Network: offline' ,
        } ,
        sizes : 'The sizes (`size`)' ,

        type :
        {
            title : 'The type of connection (`showType`)' ,
            text  : 'An icon shows the type of connection: wifi, mobile network, cable or Bluetooth. Not every browser gives it: the icon is then a general one.' ,
        } ,

        texts :
        {
            title   : 'The texts (`onlineText` and `offlineText`)' ,
            text    : 'The text shows on hover. `onlineLabel` and `offlineLabel` are read by screen readers.' ,
            usual   : 'Without a setting: the texts are in English' ,
            own     : 'With your own texts' ,
            online  : 'Connected' ,
            offline : 'Disconnected' ,
        } ,

        live :
        {
            title : 'To try' ,
            text  : 'Turn your connection off, then on again: the light changes at once.' ,
            state : 'State' ,
            type  : 'Type' ,
        } ,

        uses :
        {
            title : 'Examples of use' ,

            navbar :
            {
                title     : 'In a navigation bar' ,
                brand     : 'Oihana' ,
                dashboard : 'Dashboard' ,
                settings  : 'Settings' ,
            } ,

            system :
            {
                title    : 'In a status card' ,
                network  : 'Network' ,
                server   : 'Server' ,
                database : 'Database' ,
                fine     : 'Running' ,
            } ,
            footer : { title : 'In a footer' , text : '© 2026 Oihana, all rights reserved' } ,

            banner :
            {
                title : 'In a banner' ,
                head  : 'Limited connection' ,
                text  : 'Some features do not work offline.' ,
            } ,
            badges : { title : 'In badges' , live : 'Live' , connected : 'Connected' , wifi : 'Wifi' } ,

            menu :
            {
                title      : 'In a menu' ,
                profile    : 'Profile' ,
                fresh      : 'New' ,
                settings   : 'Settings' ,
                connection : 'Connection' ,
                logout     : 'Sign out' ,
            } ,
        } ,

        props :
        {
            size        : 'The size: `xs`, `sm`, `md`, `lg` or `xl`. By default, `md`.' ,
            showType    : 'Shows an icon for the type of connection.' ,
            onlineText  : 'The texts on hover, online and offline.' ,
            onlineLabel : 'The texts read by screen readers.' ,
            path        : 'Where to read these texts in the language files (`online` and `offline`).' ,
            className   : 'More classes.' ,
        } ,
    } ,
} ;

export default state ;
