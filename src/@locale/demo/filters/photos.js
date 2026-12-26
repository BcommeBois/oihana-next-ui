/**
 * The words of the photo library, and of the criteria that filter it.
 */
const photos =
{
    fr :
    {
        name     : '{0} n° {1}' ,
        subjects : [ 'Le port' , 'La forêt' , 'Le marché' , 'La falaise' , 'Le phare' , 'La gare' , 'Le pont' , 'La place' ] ,

        colours  : { red : 'Rouge' , green : 'Vert' , blue : 'Bleu' , grey : 'Gris' } ,
        statuses : { draft : 'Brouillon' , review : 'À valider' , published : 'Publiée' } ,
        sorts    : { recent : 'Plus récentes' , oldest : 'Plus anciennes' , name : 'Par nom' } ,
        themes   : { city : 'Ville' , nature : 'Nature' , sea : 'Mer' , travel : 'Voyage' } ,

        criteria :
        {
            author    : 'Auteur' ,
            colour    : 'Couleur' ,
            favourite : 'Favoris' ,
            period    : 'Date' ,
            rating    : 'Note' ,
            size      : 'Largeur' ,
            sort      : 'Trier' ,
            status    : 'Statut' ,
            theme     : 'Thème' ,
        } ,

        count     : '{0} sur {1} photos' ,
        empty     : 'Aucune photo.' ,
        favourite : 'Favori' ,

        rating :
        {
            chip  : 'Note ≥ {0}' ,
            least : 'Au moins…' ,
            title : 'Note minimale' ,
        } ,
    } ,

    en :
    {
        name     : '{0} no. {1}' ,
        subjects : [ 'The harbour' , 'The forest' , 'The market' , 'The cliff' , 'The lighthouse' , 'The station' , 'The bridge' , 'The square' ] ,

        colours  : { red : 'Red' , green : 'Green' , blue : 'Blue' , grey : 'Grey' } ,
        statuses : { draft : 'Draft' , review : 'To approve' , published : 'Published' } ,
        sorts    : { recent : 'Newest first' , oldest : 'Oldest first' , name : 'By name' } ,
        themes   : { city : 'City' , nature : 'Nature' , sea : 'Sea' , travel : 'Travel' } ,

        criteria :
        {
            author    : 'Author' ,
            colour    : 'Colour' ,
            favourite : 'Favourites' ,
            period    : 'Date' ,
            rating    : 'Rating' ,
            size      : 'Width' ,
            sort      : 'Sort' ,
            status    : 'Status' ,
            theme     : 'Theme' ,
        } ,

        count     : '{0} of {1} photos' ,
        empty     : 'No photo.' ,
        favourite : 'Favourite' ,

        rating :
        {
            chip  : 'Rating ≥ {0}' ,
            least : 'At least…' ,
            title : 'Lowest rating' ,
        } ,
    } ,
} ;

export default photos ;
