/**
 * Labels of the lab's filter criteria : each criterion names itself and leaves
 * the rest (« Apply », « Retry »…) to `components.filter`.
 */
const criteria =
{
    fr :
    {
        heading : 'Un critère de chaque sorte' ,
        fails   : 'Le serveur échoue (à partir de la 2ᵉ page de « Membre »)' ,

        colours :
        {
            red : 'Rouge' , orange : 'Orange' , yellow : 'Jaune' , green : 'Vert' , blue : 'Bleu' , indigo : 'Indigo' , violet : 'Violet' ,
        } ,

        countries : [ 'Allemagne' , 'Brésil' , 'Canada' , 'Colombie' , 'Croatie' , 'Espagne' , 'Féroé' , 'Islande' , 'Norvège' , 'Pérou' , 'Pologne' , 'Suède' , 'Tchéquie' , 'Viêt Nam' ] ,

        statuses :
        {
            todo : 'À faire' , doing : 'En cours' , review : 'En revue' , done : 'Terminé' , blocked : 'Bloqué' , paused : 'En pause' , archived : 'Archivé' ,
        } ,

        fits   : { any : 'Toutes' , slim : 'Ajustée' , loose : 'Ample' } ,
        sorts  : { recent : 'Du plus récent au plus ancien' , oldest : 'Du plus ancien au plus récent' , name : 'Par nom' } ,

        favourite : { title : 'Favoris' } ,
        period    : { title : 'Date' } ,
        sort      : { title : 'Trier' } ,
        colour :
        {
            all    : 'Toutes les couleurs' ,
            empty  : 'Aucune couleur.' ,
            search : 'Rechercher une couleur…' ,
            title  : 'Couleur' ,
            count  : 'Articles' ,
        } ,

        country :
        {
            all    : 'Tous les pays' ,
            empty  : 'Aucun pays.' ,
            search : 'Rechercher un pays…' ,
            title  : 'Pays' ,
        } ,

        member :
        {
            all     : 'Tous les membres' ,
            empty   : 'Aucun membre.' ,
            search  : 'Rechercher un membre…' ,
            title   : 'Membre' ,
            unknown : 'Membre {0}' ,
        } ,

        label :
        {
            empty  : 'Aucune étiquette.' ,
            search : 'Rechercher une étiquette…' ,
            title  : 'Étiquette' ,
            item   : 'Étiquette n° {0}' ,
            none   : 'Sans étiquette' ,
        } ,

        format :
        {
            title  : 'Format' ,
            height : 'Hauteur' ,
            size   : 'Poids' ,
            width  : 'Largeur' ,
            unit   : 'Mo' ,
            note   : '{0} images renseignées' ,
        } ,

        price :
        {
            title : 'Prix' ,
        } ,

        size :
        {
            title : 'Taille' ,
            fit   : 'Coupe' ,
        } ,

        status :
        {
            title : 'Statut' ,
        } ,
    } ,

    en :
    {
        heading : 'One criterion of each kind' ,
        fails   : 'The server fails (from the 2nd page of “Member”)' ,

        colours :
        {
            red : 'Red' , orange : 'Orange' , yellow : 'Yellow' , green : 'Green' , blue : 'Blue' , indigo : 'Indigo' , violet : 'Violet' ,
        } ,

        countries : [ 'Germany' , 'Brazil' , 'Canada' , 'Colombia' , 'Croatia' , 'Spain' , 'Faroe Islands' , 'Iceland' , 'Norway' , 'Peru' , 'Poland' , 'Sweden' , 'Czechia' , 'Vietnam' ] ,

        statuses :
        {
            todo : 'To do' , doing : 'In progress' , review : 'In review' , done : 'Done' , blocked : 'Blocked' , paused : 'Paused' , archived : 'Archived' ,
        } ,

        fits   : { any : 'Any' , slim : 'Slim' , loose : 'Loose' } ,
        sorts  : { recent : 'Newest first' , oldest : 'Oldest first' , name : 'By name' } ,

        favourite : { title : 'Favourites' } ,
        period    : { title : 'Date' } ,
        sort      : { title : 'Sort' } ,
        colour :
        {
            all    : 'All colours' ,
            empty  : 'No colour.' ,
            search : 'Search a colour…' ,
            title  : 'Colour' ,
            count  : 'Items' ,
        } ,

        country :
        {
            all    : 'All countries' ,
            empty  : 'No country.' ,
            search : 'Search a country…' ,
            title  : 'Country' ,
        } ,

        member :
        {
            all     : 'All members' ,
            empty   : 'No member.' ,
            search  : 'Search a member…' ,
            title   : 'Member' ,
            unknown : 'Member {0}' ,
        } ,

        label :
        {
            empty  : 'No label.' ,
            search : 'Search a label…' ,
            title  : 'Label' ,
            item   : 'Label {0}' ,
            none   : 'No label' ,
        } ,

        format :
        {
            title  : 'Format' ,
            height : 'Height' ,
            size   : 'File size' ,
            width  : 'Width' ,
            unit   : 'MB' ,
            note   : '{0} images filled in' ,
        } ,

        price :
        {
            title : 'Price' ,
        } ,

        size :
        {
            title : 'Size' ,
            fit   : 'Fit' ,
        } ,

        status :
        {
            title : 'Status' ,
        } ,
    } ,
} ;

export default criteria ;
