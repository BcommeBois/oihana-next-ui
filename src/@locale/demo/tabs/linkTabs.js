const linkTabs =
{
    fr :
    {
        title : 'Des onglets qui changent de page (`LinkTabs`)' ,

        path :
        {
            text         : 'Par chemin. Avec `pendingIndicator`, l’icône de l’onglet cliqué tourne jusqu’à l’arrivée de la page.' ,
            tabs         : 'Onglets' ,
            menus        : 'Menus' ,
            form         : 'Formulaire' ,
            inputs       : 'Champs' ,
            selects      : 'Sélecteurs' ,
            datesSection : 'Dates' ,
            dates        : 'Calendrier' ,
            times        : 'Heure' ,
        } ,

        query :
        {
            text    : 'Par paramètre d’URL (`paramName`). Le trait glisse d’un onglet à l’autre, et la page ne bouge pas.' ,
            open    : 'Ouverts' ,
            pending : 'En attente' ,
            closed  : 'Fermés' ,
            all     : 'Tous' ,
        } ,

        rights :
        {
            text    : 'Selon les droits de la personne (`allow`). Un groupe vide disparaît, et un groupe à un seul onglet devient un onglet simple. Avec `hideSingle`, la barre disparaît quand il ne reste qu’un onglet.' ,
            record  : 'Fiche' ,
            reports : 'Rapports' ,
            sales   : 'Ventes' ,
            stock   : 'Stock' ,
            notes   : 'Notes' ,
            single  : 'Il ne reste qu’un onglet : la barre n’est pas dessinée.' ,
        } ,

        color :
        {
            text    : 'Une couleur par onglet (`color`). Sans elle, le trait prend la couleur du thème.' ,
            sky     : 'Ciel' ,
            amber   : 'Ambre' ,
            emerald : 'Émeraude' ,
            theme   : 'Sans couleur' ,
        } ,

        menu :
        {
            text : "Le même repère d’attente dans un menu (`MenuLink`), avec une autre animation : `pendingIndicator={ { animation : 'dots' } }`." ,
        } ,
    } ,

    en :
    {
        title : 'Tabs that change the page (`LinkTabs`)' ,

        path :
        {
            text         : 'By path. With `pendingIndicator`, the icon of the clicked tab spins until the page arrives.' ,
            tabs         : 'Tabs' ,
            menus        : 'Menus' ,
            form         : 'Form' ,
            inputs       : 'Fields' ,
            selects      : 'Selects' ,
            datesSection : 'Dates' ,
            dates        : 'Calendar' ,
            times        : 'Time' ,
        } ,

        query :
        {
            text    : 'By URL parameter (`paramName`). The line slides from one tab to the next, and the page does not move.' ,
            open    : 'Open' ,
            pending : 'Waiting' ,
            closed  : 'Closed' ,
            all     : 'All' ,
        } ,

        rights :
        {
            text    : 'By the rights of the person (`allow`). An empty group goes away, and a group with a single tab becomes a plain tab. With `hideSingle`, the bar goes away when a single tab remains.' ,
            record  : 'Record' ,
            reports : 'Reports' ,
            sales   : 'Sales' ,
            stock   : 'Stock' ,
            notes   : 'Notes' ,
            single  : 'A single tab remains: the bar is not drawn.' ,
        } ,

        color :
        {
            text    : 'One colour for each tab (`color`). Without it, the line takes the colour of the theme.' ,
            sky     : 'Sky' ,
            amber   : 'Amber' ,
            emerald : 'Emerald' ,
            theme   : 'No colour' ,
        } ,

        menu :
        {
            text : "The same waiting mark in a menu (`MenuLink`), with another animation: `pendingIndicator={ { animation : 'dots' } }`." ,
        } ,
    } ,
} ;

export default linkTabs ;
