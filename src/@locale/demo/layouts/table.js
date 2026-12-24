const table =
{
    fr :
    {
        basic : { title : 'Un tableau simple' , framed : 'Avec une bordure et un fond (`containerClassName`)' } ,
        rows : { title : 'Les lignes' , active : 'Une ligne choisie' , hover : 'Survolez une ligne' } ,
        zebra : { title : 'Une ligne sur deux (`zebra`)' } ,
        sizes : { title : 'Les tailles (`size`)' } ,

        pinRows :
        {
            title : 'Des titres qui restent en place (`pinRows`)' ,
            text  : 'Faites défiler : le titre de chaque groupe reste en haut.' ,
        } ,

        pinCols :
        {
            title : 'Des colonnes qui restent en place (`pinRows`, `pinCols`)' ,
            text  : 'Faites défiler dans les deux sens : les bords ne bougent pas.' ,
        } ,

        rich :
        {
            title   : 'Avec des cases, des avatars et des boutons' ,
            all     : 'Choisir toutes les lignes' ,
            one     : 'Choisir {0}' ,
            country : 'France' ,
            details : 'Détails' ,
            actions : 'Actions' ,
        } ,
        status : { title : 'Avec un état' , online : 'En ligne' , offline : 'Hors ligne' } ,

        columns :
        {
            name    : 'Nom' ,
            job     : 'Métier' ,
            company : 'Société' ,
            place   : 'Ville' ,
            date    : 'Date' ,
            colour  : 'Couleur' ,
            user    : 'Personne' ,
            status  : 'État' ,
        } ,
        jobs : { quality : 'Contrôle qualité' , support : 'Assistance' , accounting : 'Comptabilité' } ,
        colours : { blue : 'Bleu' , purple : 'Violet' , red : 'Rouge' , green : 'Vert' , yellow : 'Jaune' } ,
        number  : 'N°' ,
        person  : 'Personne {0}' ,
        company : 'Société {0}' ,
    } ,

    en :
    {
        basic : { title : 'A plain table' , framed : 'With a border and a background (`containerClassName`)' } ,
        rows : { title : 'The rows' , active : 'A chosen row' , hover : 'Hover a row' } ,
        zebra : { title : 'Every other row (`zebra`)' } ,
        sizes : { title : 'The sizes (`size`)' } ,

        pinRows :
        {
            title : 'Titles that stay in place (`pinRows`)' ,
            text  : 'Scroll: the title of each group stays at the top.' ,
        } ,

        pinCols :
        {
            title : 'Columns that stay in place (`pinRows`, `pinCols`)' ,
            text  : 'Scroll both ways: the edges do not move.' ,
        } ,

        rich :
        {
            title   : 'With checkboxes, avatars and buttons' ,
            all     : 'Choose all the rows' ,
            one     : 'Choose {0}' ,
            country : 'France' ,
            details : 'Details' ,
            actions : 'Actions' ,
        } ,
        status : { title : 'With a state' , online : 'Online' , offline : 'Offline' } ,

        columns :
        {
            name    : 'Name' ,
            job     : 'Job' ,
            company : 'Company' ,
            place   : 'City' ,
            date    : 'Date' ,
            colour  : 'Colour' ,
            user    : 'Person' ,
            status  : 'State' ,
        } ,
        jobs : { quality : 'Quality control' , support : 'Support' , accounting : 'Accounting' } ,
        colours : { blue : 'Blue' , purple : 'Purple' , red : 'Red' , green : 'Green' , yellow : 'Yellow' } ,
        number  : 'No.' ,
        person  : 'Person {0}' ,
        company : 'Company {0}' ,
    } ,
} ;

export default table ;
