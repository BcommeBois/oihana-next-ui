const pagination =
{
    fr :
    {
        basic : { title : 'Pour commencer' , page : 'Page {0}' , offset : 'offset = {0}' } ,
        label : { title : 'Avec un texte (`label`)' } ,
        format : { title : 'Un texte à vous (`labelFormat`)' , range : '{0} à {1} sur {2} éléments' } ,

        table :
        {
            title    : 'Sous un tableau' ,
            id       : 'N°' ,
            name     : 'Nom' ,
            status   : 'État' ,
            item     : 'Élément {0}' ,
            active   : 'Actif' ,
            pending  : 'En attente' ,
            inactive : 'Inactif' ,
        } ,
        sizes : { title : 'Les tailles (`size`)' , usual : '`size="sm"`, par défaut' } ,

        colors :
        {
            title     : 'Les couleurs (`color`, `activeColor`)' ,
            primary   : 'Principale' ,
            secondary : 'Secondaire' ,
            accent    : 'Accent' ,
            info      : 'Page courante colorée' ,
            ghost     : 'Sans fond (`ghost`)' ,
        } ,
        minimal : { title : 'Sans les boutons du début et de la fin' } ,
        icons : { title : 'D’autres icônes' } ,

        edges :
        {
            title      : 'Peu ou beaucoup de pages' ,
            few        : 'Deux pages' ,
            many       : 'Cent pages, avec plus de numéros (`pageOffset={ 3 }`)' ,
            single     : 'Une seule page' ,
            singleText : 'Dix éléments pour vingt par page : rien n’est dessiné ici, il n’y a pas d’autre page.' ,
        } ,
        disabled : { title : 'Désactivée (`disabled`)' , label : 'Désactivée' } ,
        jump : { title : 'Changer de page depuis un autre bouton' , first : 'Première page' , sixth : 'Page 6' } ,
        align : { title : 'L’alignement (`className`)' , wrapper : 'Dans un bloc centré' } ,

        compact :
        {
            title : 'Pour les petits écrans (`compact`)' ,
            text  : 'Sur un écran étroit, les numéros défilent dans leur propre ligne : la page, elle, ne déborde jamais. En mode compact, il ne reste que les flèches et la page courante, sur laquelle on peut agir. `compactBelow` choisit la largeur où l’on passe en compact : réduisez la fenêtre pour l’essayer.' ,
            below : '`compactBelow="md"` : complet dès `md`, compact en dessous' ,
            input : '`jumpMode="input"` : écrire le numéro de la page' ,
            modal : '`jumpMode="modal"` : choisir la page dans un panneau' ,
        } ,

        range :
        {
            title : 'Le nombre d’éléments (`showRange`, `pageSizes`)' ,
            text  : '`showRange` écrit les éléments affichés plutôt que le numéro de la page. `pageSizes` propose le nombre d’éléments par page, et `onLimitChange` prévient du choix.' ,
        } ,

        position :
        {
            title : 'La place du texte (`labelPosition`, `labelAlign`)' ,
            usual : '`labelPosition="right"`, par défaut' ,
        } ,
    } ,

    en :
    {
        basic : { title : 'To begin with' , page : 'Page {0}' , offset : 'offset = {0}' } ,
        label : { title : 'With a text (`label`)' } ,
        format : { title : 'A text of your own (`labelFormat`)' , range : '{0} to {1} of {2} items' } ,

        table :
        {
            title    : 'Under a table' ,
            id       : 'No.' ,
            name     : 'Name' ,
            status   : 'State' ,
            item     : 'Item {0}' ,
            active   : 'Active' ,
            pending  : 'Waiting' ,
            inactive : 'Inactive' ,
        } ,
        sizes : { title : 'The sizes (`size`)' , usual : '`size="sm"`, by default' } ,

        colors :
        {
            title     : 'The colours (`color`, `activeColor`)' ,
            primary   : 'Primary' ,
            secondary : 'Secondary' ,
            accent    : 'Accent' ,
            info      : 'Current page coloured' ,
            ghost     : 'No background (`ghost`)' ,
        } ,
        minimal : { title : 'Without the first and last buttons' } ,
        icons : { title : 'Other icons' } ,

        edges :
        {
            title      : 'Few or many pages' ,
            few        : 'Two pages' ,
            many       : 'A hundred pages, with more numbers (`pageOffset={ 3 }`)' ,
            single     : 'A single page' ,
            singleText : 'Ten items for twenty by page: nothing is drawn here, there is no other page.' ,
        } ,
        disabled : { title : 'Disabled (`disabled`)' , label : 'Disabled' } ,
        jump : { title : 'Change the page from another button' , first : 'First page' , sixth : 'Page 6' } ,
        align : { title : 'The alignment (`className`)' , wrapper : 'In a centred block' } ,

        compact :
        {
            title : 'For small screens (`compact`)' ,
            text  : 'On a narrow screen, the numbers scroll in their own row: the page itself never overflows. In compact mode, only the arrows and the current page remain, and you can act on it. `compactBelow` chooses the width where it turns compact: narrow the window to try it.' ,
            below : '`compactBelow="md"`: full from `md` on, compact below' ,
            input : '`jumpMode="input"`: type the number of the page' ,
            modal : '`jumpMode="modal"`: choose the page in a panel' ,
        } ,

        range :
        {
            title : 'The number of items (`showRange`, `pageSizes`)' ,
            text  : '`showRange` writes the items on screen rather than the number of the page. `pageSizes` offers the number of items by page, and `onLimitChange` tells the choice.' ,
        } ,

        position :
        {
            title : 'The place of the text (`labelPosition`, `labelAlign`)' ,
            usual : '`labelPosition="right"`, by default' ,
        } ,
    } ,
} ;

export default pagination ;
