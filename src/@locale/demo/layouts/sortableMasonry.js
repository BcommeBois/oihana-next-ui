const sortableMasonry =
{
    fr :
    {
        basic :
        {
            title : 'Des cartes de hauteurs différentes' ,
            text  : 'L’ordre se lit de haut en bas, puis de colonne en colonne. Après un déplacement, les cartes sont réparties à nouveau : l’une d’elles peut changer de colonne, mais l’ordre est respecté.' ,
        } ,
        items : { title : 'Un ordre gardé par la page (`items`)' } ,

        locked :
        {
            title : 'Interdire les déplacements (`disabled`)' ,
            text  : 'Les cartes avec un cadenas ne bougent jamais.' ,
            all   : 'Bloquer toutes les cartes' ,
        } ,

        props :
        {
            columns : 'Le nombre de colonnes, ou un objet avec une valeur par largeur d’écran.' ,
            handle  : 'Une poignée au-dessus de chaque élément. Désactivée par défaut : on attrape l’élément entier.' ,
            rest    : 'Comme pour `SortableGrid`.' ,
        } ,
    } ,

    en :
    {
        basic :
        {
            title : 'Cards of different heights' ,
            text  : 'The order reads from top to bottom, then from column to column. After a move, the cards are shared out again: one of them may change column, but the order is kept.' ,
        } ,
        items : { title : 'An order kept by the page (`items`)' } ,

        locked :
        {
            title : 'Forbidding the moves (`disabled`)' ,
            text  : 'The cards with a padlock never move.' ,
            all   : 'Lock all the cards' ,
        } ,

        props :
        {
            columns : 'The number of columns, or an object with a value by screen width.' ,
            handle  : 'A handle above each item. Off by default: you grab the whole item.' ,
            rest    : 'As for `SortableGrid`.' ,
        } ,
    } ,
} ;

export default sortableMasonry ;
