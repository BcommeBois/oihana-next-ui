const tableSortHeader =
{
    fr :
    {
        title : 'Trier par une colonne (`TableSortHeader`)' ,
        text  : 'Cliquez sur un en-tête pour trier, et encore une fois pour changer le sens : un montant s’ouvre du plus grand au plus petit, un nom de A à Z. Le tri est gardé dans l’adresse (`?sort=name`), et la double flèche (`hint`) montre les autres colonnes qui se trient. Un lecteur d’écran annonce le tri (`aria-sort`).' ,
        columns : { name : 'Agence' , orders : 'Commandes' , total : 'Total' , rate : 'Taux de marge' } ,

        rows :
        {
            north : 'Agence du nord' ,
            east  : 'Agence de l’est' ,
            south : 'Agence du sud' ,
            west  : 'Agence de l’ouest' ,
        } ,

        why :
        {
            east : 'Aucun prix d’achat n’est connu pour cette agence.' ,
            west : 'Cette agence a ouvert après la période.' ,
        } ,

        measure :
        {
            title       : 'Une valeur qui peut manquer (`Measure`)' ,
            text        : 'Seul un vrai nombre est écrit. Une valeur absente est un tiret, jamais un zéro.' ,
            figure      : 'Un nombre :' ,
            zero        : 'Zéro, qui est un nombre :' ,
            reason      : 'Avec une raison, à lire au survol du tiret :' ,
            hint        : 'Rien n’est connu pour cette période.' ,
            other       : 'Un autre texte que le tiret :' ,
            placeholder : 'inconnu' ,
        } ,
    } ,

    en :
    {
        title : 'Sorting by a column (`TableSortHeader`)' ,
        text  : 'Click a header to sort, and once more to change the direction: an amount opens from the largest to the smallest, a name from A to Z. The sort is kept in the address (`?sort=name`), and the double arrow (`hint`) shows the other columns that sort. A screen reader tells the sort (`aria-sort`).' ,
        columns : { name : 'Branch' , orders : 'Orders' , total : 'Total' , rate : 'Margin rate' } ,

        rows :
        {
            north : 'Northern branch' ,
            east  : 'Eastern branch' ,
            south : 'Southern branch' ,
            west  : 'Western branch' ,
        } ,

        why :
        {
            east : 'No purchase price is known for this branch.' ,
            west : 'This branch opened after the period.' ,
        } ,

        measure :
        {
            title       : 'A value that may be missing (`Measure`)' ,
            text        : 'Only a real number is written. A missing value is a dash, never a zero.' ,
            figure      : 'A number:' ,
            zero        : 'Zero, which is a number:' ,
            reason      : 'With a reason, to read by hovering the dash:' ,
            hint        : 'Nothing is known for this period.' ,
            other       : 'Another text than the dash:' ,
            placeholder : 'unknown' ,
        } ,
    } ,
} ;

export default tableSortHeader ;
