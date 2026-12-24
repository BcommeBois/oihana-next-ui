const tooltip =
{
    fr :
    {
        positions : { title : 'Le côté (`position`)' , text : 'Survolez les boutons.' } ,

        align :
        {
            title  : 'L’alignement (`align`)' ,
            text   : 'Ces bulles restent ouvertes (`open`) pour montrer le décalage.' ,
            start  : 'Au début' ,
            center : 'Au centre' ,
            end    : 'À la fin' ,
        } ,

        button :
        {
            title : 'Sur un bouton (`tooltip`, `tooltipAlign`)' ,
            text  : '`Button`, `LinkButton`, `MenuLink` et d’autres composants acceptent une bulle. Survolez les boutons.' ,
        } ,

        disabled :
        {
            title : 'Un bouton désactivé (`show`)' ,
            text  : 'La bulle s’ouvre même sur un bouton désactivé. `Button` et les autres composants la cachent tout seuls. Avec `Tooltip`, utilisez `show`.' ,
            tip   : 'La bulle s’ouvre' ,
            never : 'Cette bulle reste cachée' ,
        } ,
        colors : 'Les couleurs (`color`)' ,

        float :
        {
            title   : 'Dans une zone qui défile (`float`)' ,
            text    : 'Une bulle est coupée par une zone qui défile. Avec `float`, elle passe au-dessus. Survolez les deux listes.' ,
            without : 'Sans `float`' ,
            with    : 'Avec `float`' ,
            tip     : '{0} : ouvert de 9 h à 22 h' ,
            note    : 'Avec `float`, la bulle s’ouvre aussi au clavier, avec la touche Tab. Elle ne s’ouvre pas au doigt.' ,
            rooms   : [ 'Auditorium' , 'Salle bleue' , 'Atelier' , 'Réserve' , 'Studio' , 'Foyer' ] ,
        } ,

        places :
        {
            title : 'Toutes les places avec `float`' ,
            text  : '`position` et `align` ont les mêmes valeurs. Si la place manque, la bulle passe du côté opposé : faites défiler la page jusqu’à ce qu’un bouton approche du haut de l’écran.' ,
        } ,

        anchor :
        {
            title   : 'La bulle suit l’élément qui l’entoure' ,
            text    : 'L’alignement se fait sur l’élément `Tooltip` lui-même. S’il est aussi large que la cellule, la bulle suit la cellule. S’il est serré autour du badge, elle suit le badge.' ,
            element : 'L’élément' ,
            rank    : 'Rang' ,
            wide    : 'Aussi large que la cellule' ,
            tight   : 'Serré autour du badge' ,
            onCell  : 'Sur la cellule' ,
            onBadge : 'Sur le badge' ,
        } ,

        modal :
        {
            title   : 'Dans une fenêtre (`float`)' ,
            text    : 'Une fenêtre ouverte est au-dessus de toute la page. Une bulle `float` s’affiche dans la fenêtre, donc au-dessus d’elle.' ,
            open    : 'Ouvrir une fenêtre' ,
            name    : 'Une fenêtre' ,
            close   : 'Fermer' ,
            with    : 'Une bulle avec `float`' ,
            without : 'Une bulle sans `float`' ,
            tip     : 'La bulle est au-dessus' ,
            note    : 'Les deux bulles se lisent ici. Dans une zone qui défile, seule celle de `float` resterait entière.' ,
        } ,

        rich :
        {
            title : 'Un contenu libre (`tooltip-content`)' ,
            over  : 'Survolez' ,
            text  : 'Un texte avec **du gras**' ,
        } ,
    } ,

    en :
    {
        positions : { title : 'The side (`position`)' , text : 'Hover the buttons.' } ,

        align :
        {
            title  : 'The alignment (`align`)' ,
            text   : 'These bubbles stay open (`open`) to show the shift.' ,
            start  : 'At the start' ,
            center : 'In the centre' ,
            end    : 'At the end' ,
        } ,

        button :
        {
            title : 'On a button (`tooltip`, `tooltipAlign`)' ,
            text  : '`Button`, `LinkButton`, `MenuLink` and other components take a bubble. Hover the buttons.' ,
        } ,

        disabled :
        {
            title : 'A disabled button (`show`)' ,
            text  : 'The bubble opens even on a disabled button. `Button` and the other components hide it on their own. With `Tooltip`, use `show`.' ,
            tip   : 'The bubble opens' ,
            never : 'This bubble stays hidden' ,
        } ,
        colors : 'The colours (`color`)' ,

        float :
        {
            title   : 'In an area that scrolls (`float`)' ,
            text    : 'A bubble is cut by an area that scrolls. With `float`, it goes above. Hover the two lists.' ,
            without : 'Without `float`' ,
            with    : 'With `float`' ,
            tip     : '{0}: open from 9 am to 10 pm' ,
            note    : 'With `float`, the bubble also opens with the keyboard, with the Tab key. It does not open with a finger.' ,
            rooms   : [ 'Auditorium' , 'Blue room' , 'Workshop' , 'Storeroom' , 'Studio' , 'Foyer' ] ,
        } ,

        places :
        {
            title : 'All the places with `float`' ,
            text  : '`position` and `align` have the same values. If there is no room, the bubble goes to the opposite side: scroll the page until a button gets near the top of the screen.' ,
        } ,

        anchor :
        {
            title   : 'The bubble follows the element around it' ,
            text    : 'The alignment is made on the `Tooltip` element itself. If it is as wide as the cell, the bubble follows the cell. If it is tight around the badge, it follows the badge.' ,
            element : 'The element' ,
            rank    : 'Rank' ,
            wide    : 'As wide as the cell' ,
            tight   : 'Tight around the badge' ,
            onCell  : 'On the cell' ,
            onBadge : 'On the badge' ,
        } ,

        modal :
        {
            title   : 'In a dialog (`float`)' ,
            text    : 'An open dialog is above the whole page. A `float` bubble shows inside the dialog, and so above it.' ,
            open    : 'Open a dialog' ,
            name    : 'A dialog' ,
            close   : 'Close' ,
            with    : 'A bubble with `float`' ,
            without : 'A bubble without `float`' ,
            tip     : 'The bubble is above' ,
            note    : 'Both bubbles can be read here. In an area that scrolls, only the `float` one would stay whole.' ,
        } ,
        rich : { title : 'A free content (`tooltip-content`)' , over : 'Hover' , text : 'A text with **some bold**' } ,
    } ,
} ;

export default tooltip ;
