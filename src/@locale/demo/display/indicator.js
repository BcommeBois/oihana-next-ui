const indicator =
{
    fr :
    {
        places :
        {
            title   : 'La place (`align`, `position`)' ,
            text    : 'Par défaut, `end` et `top` : en haut à droite.' ,
            content : 'Contenu' ,
        } ,

        cart :
        {
            title : 'Le compteur d’un panier (`item`)' ,
            text  : 'Descendez à zéro : le badge disparaît, car `item` est vide.' ,
            cart  : 'Panier' ,
            label : 'Panier, articles : {0}' ,
            less  : 'Enlever un article' ,
            more  : 'Ajouter un article' ,
            note  : 'Le bouton porte le nom complet (`aria-label`) et le badge est caché aux lecteurs d’écran : un chiffre lu tout seul ne dit rien.' ,
        } ,

        several :
        {
            title   : 'Plusieurs badges (`IndicatorItem`)' ,
            text    : 'Chaque `IndicatorItem` a sa place.' ,
            fresh   : 'à jour' ,
            content : 'Trois badges' ,
        } ,

        width :
        {
            title   : 'La largeur' ,
            text    : 'Le conteneur prend la largeur de son contenu. Pour un bouton sur toute la largeur, donnez aussi `w-full` au conteneur.' ,
            without : 'Sans `w-full` sur le conteneur : le bouton rétrécit' ,
            with    : 'Avec `className="w-full"`' ,
            submit  : 'Valider' ,
        } ,
    } ,

    en :
    {
        places :
        {
            title   : 'The place (`align`, `position`)' ,
            text    : 'By default, `end` and `top`: at the top right.' ,
            content : 'Content' ,
        } ,

        cart :
        {
            title : 'The counter of a basket (`item`)' ,
            text  : 'Go down to zero: the badge disappears, because `item` is empty.' ,
            cart  : 'Basket' ,
            label : 'Basket, items: {0}' ,
            less  : 'Remove an item' ,
            more  : 'Add an item' ,
            note  : 'The button carries the full name (`aria-label`) and the badge is hidden from screen readers: a number read on its own says nothing.' ,
        } ,

        several :
        {
            title   : 'Several badges (`IndicatorItem`)' ,
            text    : 'Each `IndicatorItem` has its place.' ,
            fresh   : 'up to date' ,
            content : 'Three badges' ,
        } ,

        width :
        {
            title   : 'The width' ,
            text    : 'The container takes the width of its content. For a button on the whole width, give `w-full` to the container as well.' ,
            without : 'Without `w-full` on the container: the button shrinks' ,
            with    : 'With `className="w-full"`' ,
            submit  : 'Submit' ,
        } ,
    } ,
} ;

export default indicator ;
