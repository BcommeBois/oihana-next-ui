const schema =
{
    fr :
    {
        names :
        {
            rungis  : 'Entrepôt de Rungis' ,
            outside : 'Coordonnée impossible' ,
            both    : 'Deux sources qui divergent' ,
        } ,

        point :
        {
            title       : 'Un point, quelle que soit la forme de la source' ,
            text        : 'L’adaptateur lit les propriétés, jamais `@type` : un objet qui porte une latitude et une longitude est un point, quel que soit son nom.' ,
            geo         : 'Place avec geo' ,
            flat        : 'Warehouse à plat' ,
            strings     : 'GeoCoordinates, valeurs en texte' ,
            outside     : 'Latitude hors limites' ,
            note        : 'L’adaptateur rend `null` plutôt qu’une erreur : une carte à laquelle il manque un point reste une carte.' ,
            coordinates : 'latitude {0} · longitude {1}' ,
            altitude    : 'altitude {0} m' ,
        } ,

        prefer :
        {
            title  : 'Quand une Place dit deux choses' ,
            text   : 'Le même objet porte `geo` et ses propres `latitude` et `longitude`, avec des valeurs différentes. `prefer` décide laquelle gagne.' ,
            label  : 'Place portant les deux' ,
            usual  : "Par défaut : `prefer : 'geo'`" ,
            forced : "Forcé : `prefer : 'flat'`" ,
        } ,

        shapes :
        {
            title   : 'Les géométries, et l’inversion des axes' ,
            text    : 'schema.org écrit « latitude longitude » dans un texte, GeoJSON écrit `[ longitude , latitude ]` dans un tableau. L’adaptateur s’occupe de l’inversion.' ,
            polygon : 'Polygon : l’anneau est refermé' ,
            circle  : 'Circle : un Point et un rayon' ,
            box     : 'Box : deux coins, quatre côtés' ,
        } ,

        collection :
        {
            title : 'La collection GeoJSON' ,
            text  : 'Ce que lit une source de carte. Le point hors limites est écarté plutôt que placé à zéro.' ,
        } ,
    } ,

    en :
    {
        names :
        {
            rungis  : 'Rungis warehouse' ,
            outside : 'Impossible coordinate' ,
            both    : 'Two sources that disagree' ,
        } ,

        point :
        {
            title       : 'A point, whatever the shape of the source' ,
            text        : 'The adapter reads the properties, never `@type`: an object that carries a latitude and a longitude is a point, whatever its name.' ,
            geo         : 'Place with geo' ,
            flat        : 'Flat Warehouse' ,
            strings     : 'GeoCoordinates, values as text' ,
            outside     : 'Latitude out of bounds' ,
            note        : 'The adapter returns `null` rather than an error: a map that lacks a point is still a map.' ,
            coordinates : 'latitude {0} · longitude {1}' ,
            altitude    : 'altitude {0} m' ,
        } ,

        prefer :
        {
            title  : 'When a Place says two things' ,
            text   : 'The same object carries `geo` and its own `latitude` and `longitude`, with different values. `prefer` decides which one wins.' ,
            label  : 'Place that carries both' ,
            usual  : "By default: `prefer : 'geo'`" ,
            forced : "Forced: `prefer : 'flat'`" ,
        } ,

        shapes :
        {
            title   : 'Shapes, and the swapped axes' ,
            text    : 'schema.org writes “latitude longitude” in a text, GeoJSON writes `[ longitude , latitude ]` in an array. The adapter takes care of the swap.' ,
            polygon : 'Polygon: the ring is closed' ,
            circle  : 'Circle: a Point and a radius' ,
            box     : 'Box: two corners, four sides' ,
        } ,

        collection :
        {
            title : 'The GeoJSON collection' ,
            text  : 'What a map source reads. The point out of bounds is left out rather than placed at zero.' ,
        } ,
    } ,
} ;

export default schema ;
