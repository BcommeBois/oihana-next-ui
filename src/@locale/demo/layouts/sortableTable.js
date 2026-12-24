const sortableTable =
{
    fr :
    {
        handle :
        {
            title : 'Des lignes à déplacer' ,
            text  : 'On déplace par la poignée. Sa colonne s’ajoute toute seule.' ,
        } ,
        row : { title : 'Attraper la ligne entière (`handle={ false }`)' } ,

        pinned :
        {
            title : 'Un en-tête qui reste en place (`pinRows`)' ,
            text  : 'Les lignes défilent et se déplacent sous l’en-tête.' ,
        } ,
        name    : 'Nom' ,
        job     : 'Métier' ,
        colour  : 'Couleur préférée' ,
        index   : 'N°' ,

        jobs :
        [
            'Contrôle qualité' ,
            'Assistance' ,
            'Comptabilité' ,
            'Assurances' ,
            'Ventes' ,
            'Graphisme' ,
            'Développement' ,
            'Rédaction' ,
        ] ,
        colours : [ 'Bleu' , 'Violet' , 'Rouge' , 'Vert' , 'Jaune' , 'Turquoise' , 'Orange' , 'Rose' ] ,

        props :
        {
            renderRow : 'Dessine une ligne : un `SortableTableRow` avec ses cellules.' ,
            head      : 'Les cellules de l’en-tête et du pied, une par colonne.' ,
            handle    : 'Une cellule avec une poignée, par défaut. Avec `false`, on attrape la ligne entière.' ,
            rest      : 'Toutes les autres options vont à `Table`.' ,
        } ,
    } ,

    en :
    {
        handle : { title : 'Rows to move' , text : 'You move by the handle. Its column is added on its own.' } ,
        row : { title : 'Grabbing the whole row (`handle={ false }`)' } ,

        pinned :
        {
            title : 'A header that stays in place (`pinRows`)' ,
            text  : 'The rows scroll and move under the header.' ,
        } ,
        name    : 'Name' ,
        job     : 'Job' ,
        colour  : 'Favourite colour' ,
        index   : 'No.' ,
        jobs    : [ 'Quality control' , 'Support' , 'Accounting' , 'Insurance' , 'Sales' , 'Design' , 'Development' , 'Writing' ] ,
        colours : [ 'Blue' , 'Purple' , 'Red' , 'Green' , 'Yellow' , 'Teal' , 'Orange' , 'Pink' ] ,

        props :
        {
            renderRow : 'Draws a row: a `SortableTableRow` with its cells.' ,
            head      : 'The cells of the header and of the footer, one by column.' ,
            handle    : 'A cell with a handle, by default. With `false`, you grab the whole row.' ,
            rest      : 'All the other options go to `Table`.' ,
        } ,
    } ,
} ;

export default sortableTable ;
