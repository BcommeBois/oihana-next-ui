const route =
{
    fr :
    {
        order :
        {
            title    : 'Une tournée, dans son ordre' ,
            text     : 'Les arrêts arrivent en désordre et portent leur rang. Le composant les trie, les numérote, et cadre la carte sur l’ensemble.' ,
            path     : 'Avec le tracé routier' ,
            names    : 'Avec les noms (labels)' ,
            selected : 'Arrêt choisi : {0}' ,
            hint     : 'Cliquez un arrêt.' ,
            note     : 'Sans tracé, les arrêts sont reliés par des traits droits en pointillés : c’est un ordre de passage, pas une route. Avec, le tracé fourni est dessiné en trait plein. Dans les deux cas, le composant ne calcule aucun itinéraire.' ,
        } ,

        colors :
        {
            title : 'Deux tournées, deux couleurs venues de la donnée' ,
            text  : 'La couleur est déjà dans la donnée, en hexadécimal. Elle va jusqu’au trait et au fond des pastilles, dont le texte est calculé pour rester lisible. La légende (`legend`) est à droite de la carte, et passe dessous sur un téléphone.' ,
            label : 'Deux tournées' ,
            stops : '{0} · {1} arrêts' ,
            note  : 'Une seule des deux cadre la carte : deux `fit` sur la même carte se disputeraient la vue, et la dernière gagnerait.' ,
        } ,

        plain :
        {
            title : 'Sans les numéros' ,
            text  : '`showOrder={ false }` rend les icônes ordinaires. C’est utile quand l’ordre ne compte pas : une zone desservie plutôt qu’un circuit.' ,
            label : 'Tournée sans numéros' ,
            reset : 'Réinitialiser la sélection' ,
        } ,
    } ,

    en :
    {
        order :
        {
            title    : 'A route, in its order' ,
            text     : 'The stops arrive out of order and carry their rank. The component sorts them, numbers them, and frames the map on all of them.' ,
            path     : 'With the road path' ,
            names    : 'With the names (labels)' ,
            selected : 'Chosen stop: {0}' ,
            hint     : 'Click a stop.' ,
            note     : 'Without a path, the stops are joined by straight dashed lines: an order of visit, not a road. With one, the given path is drawn as a solid line. In both cases, the component computes no itinerary.' ,
        } ,

        colors :
        {
            title : 'Two routes, two colours read from the data' ,
            text  : 'The colour is already in the data, as a hexadecimal. It goes to the line and to the background of the badges, whose text is computed to stay readable. The legend (`legend`) is on the right of the map, and goes under it on a phone.' ,
            label : 'Two routes' ,
            stops : '{0} · {1} stops' ,
            note  : 'Only one of the two frames the map: two `fit` on the same map would fight for the view, and the last one would win.' ,
        } ,

        plain :
        {
            title : 'Without the numbers' ,
            text  : '`showOrder={ false }` brings back the ordinary icons. It is useful when the order does not matter: an area served rather than a circuit.' ,
            label : 'Route without numbers' ,
            reset : 'Reset the selection' ,
        } ,
    } ,
} ;

export default route ;
