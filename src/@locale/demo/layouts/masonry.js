const masonry =
{
    fr :
    {
        photos : { title : 'Une galerie de photos' , photo : 'Photo {0}' } ,

        cards :
        {
            title : 'Des cartes de hauteurs différentes' ,
            card  : 'Carte {0}' ,

            texts :
            [
                'Un texte court.' ,
                'Cette carte a plus de texte que les autres : elle est donc plus haute, et les suivantes se placent autour d’elle.' ,
                'Un texte moyen, sur une ligne ou deux.' ,
                'Une autre carte.' ,
                'Ici, il y a un peu plus à lire, et la hauteur de la carte change encore.' ,
                'Deux mots.' ,
            ] ,
        } ,

        balanced :
        {
            title : 'Des colonnes équilibrées (`itemHeights`)' ,
            text  : 'Par défaut, les éléments sont distribués à tour de rôle. Avec `itemHeights`, chacun va dans la colonne la plus courte. Rien n’est mesuré : donnez les proportions que vous connaissez.' ,
            turn  : 'À tour de rôle' ,
        } ,
        columns : { title : 'Le nombre de colonnes (`columns`)' } ,

        responsive :
        {
            title : 'Selon la largeur de l’écran' ,
            text  : 'Réduisez la fenêtre : le nombre de colonnes et l’espace changent.' ,
        } ,
        gap : { title : 'L’espace (`gap`, `gapX`, `gapY`)' } ,
        column : { title : 'Un fond par colonne (`columnClassName`)' } ,
    } ,

    en :
    {
        photos : { title : 'A photo gallery' , photo : 'Photo {0}' } ,

        cards :
        {
            title : 'Cards of different heights' ,
            card  : 'Card {0}' ,

            texts :
            [
                'A short text.' ,
                'This card has more text than the others: it is therefore taller, and the next ones settle around it.' ,
                'An average text, on a line or two.' ,
                'Another card.' ,
                'There is a little more to read here, and the height of the card changes again.' ,
                'Two words.' ,
            ] ,
        } ,

        balanced :
        {
            title : 'Balanced columns (`itemHeights`)' ,
            text  : 'By default, the items are dealt in turn. With `itemHeights`, each one goes to the shortest column. Nothing is measured: give the proportions you know.' ,
            turn  : 'In turn' ,
        } ,
        columns : { title : 'The number of columns (`columns`)' } ,

        responsive :
        {
            title : 'By screen width' ,
            text  : 'Narrow the window: the number of columns and the space change.' ,
        } ,
        gap : { title : 'The space (`gap`, `gapX`, `gapY`)' } ,
        column : { title : 'A background by column (`columnClassName`)' } ,
    } ,
} ;

export default masonry ;
