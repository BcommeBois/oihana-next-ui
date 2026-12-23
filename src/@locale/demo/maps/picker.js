const picker =
{
    fr :
    {
        both :
        {
            title : 'Deux entrées, une valeur' ,
            text  : 'Tapez dans un champ ou glissez le marqueur : les deux écrivent le même point, et chacun suit l’autre. Le champ attend d’être quitté pour donner sa valeur : « 48.8 » n’est pas encore une latitude.' ,
            back  : 'Revenir à Notre-Dame' ,
            note  : 'La valeur gardée n’est pas arrondie : glissez le marqueur et comparez les décimales du champ avec celles de la ligne du dessus. Seul l’affichage est arrondi, à six décimales, soit onze centimètres.' ,
        } ,

        search :
        {
            title       : 'Chercher, puis corriger' ,
            text        : 'Tapez une adresse, choisissez une suggestion : le point se place. Glissez ensuite le marqueur si l’adresse est tombée au milieu de la rue. Le géocodeur est une fonction qu’on donne : ici la Base Adresse Nationale, gratuite et sans clé.' ,
            label       : 'Adresse' ,
            placeholder : '8 boulevard du Port, Amiens' ,
            note        : 'Le géocodeur rend un `Place` entier, pas seulement un point : {0} · {1} {2}' ,
        } ,

        alone :
        {
            title       : 'Le champ de recherche seul' ,
            text        : '`InputAddressSearch` fait partie des champs et n’apporte aucune dépendance de carte. Les flèches parcourent la liste, Entrée choisit, Échap ferme, et le curseur ne quitte jamais le champ.' ,
            placeholder : 'Tapez au moins trois caractères' ,
        } ,

        half :
        {
            title : 'Un point à moitié rempli ne dessine rien' ,
            text  : 'Videz un des deux champs : le marqueur disparaît et la carte reste où elle est. Un point à « 48.85 , 0 » est un vrai endroit : l’afficher serait une erreur.' ,
        } ,

        map :
        {
            title : 'La carte seule' ,
            text  : '`MapPicker` sans les champs, quand on corrige une position à la souris et qu’il n’y a rien à taper.' ,
            drag  : 'pendant le glissé : {0}' ,
            hint  : 'glissez le marqueur pour suivre la position en continu' ,
        } ,

        field :
        {
            title         : 'Le champ seul' ,
            text          : '`InputCoordinate` n’apporte aucune dépendance : un formulaire sans carte peut s’en servir. Les bornes viennent de l’axe : une latitude ne dépasse pas ±90.' ,
            latitude      : 'Latitude' ,
            latitudeHelp  : 'Essayez 120 : la valeur est ramenée à 90 en quittant le champ' ,
            longitude     : 'Longitude' ,
            longitudeHelp : 'Les séparateurs de milliers sont interdits, le signe est permis' ,
        } ,
    } ,

    en :
    {
        both :
        {
            title : 'Two ways in, one value' ,
            text  : 'Type in a field or drag the marker: both write the same point, and each follows the other. The field waits to be left before giving its value: “48.8” is not a latitude yet.' ,
            back  : 'Back to Notre-Dame' ,
            note  : 'The value kept is not rounded: drag the marker and compare the decimals of the field with those of the line above. Only the display is rounded, to six decimals, that is eleven centimetres.' ,
        } ,

        search :
        {
            title       : 'Search, then correct' ,
            text        : 'Type an address, choose a suggestion: the point takes its place. Then drag the marker if the address fell in the middle of the street. The geocoder is a function you give: here the French national address base, free and without a key.' ,
            label       : 'Address' ,
            placeholder : '8 boulevard du Port, Amiens' ,
            note        : 'The geocoder returns a whole `Place`, not only a point: {0} · {1} {2}' ,
        } ,

        alone :
        {
            title       : 'The search field alone' ,
            text        : '`InputAddressSearch` is one of the fields and brings no map dependency. The arrows move through the list, Enter chooses, Escape closes, and the cursor never leaves the field.' ,
            placeholder : 'Type at least three characters' ,
        } ,

        half :
        {
            title : 'A half-filled point draws nothing' ,
            text  : 'Empty one of the two fields: the marker goes and the map stays where it is. A point at “48.85 , 0” is a real place: showing it would be a mistake.' ,
        } ,

        map :
        {
            title : 'The map alone' ,
            text  : '`MapPicker` without the fields, when a position is corrected with the mouse and there is nothing to type.' ,
            drag  : 'while dragging: {0}' ,
            hint  : 'drag the marker to follow the position as it moves' ,
        } ,

        field :
        {
            title         : 'The field alone' ,
            text          : '`InputCoordinate` brings no dependency: a form without a map can use it. The bounds come from the axis: a latitude does not go past ±90.' ,
            latitude      : 'Latitude' ,
            latitudeHelp  : 'Try 120: the value is brought back to 90 when you leave the field' ,
            longitude     : 'Longitude' ,
            longitudeHelp : 'Thousands separators are not allowed, the sign is' ,
        } ,
    } ,
} ;

export default picker ;
