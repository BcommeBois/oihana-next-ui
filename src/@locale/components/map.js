/**
 * Default labels of the map components.
 *
 * `draw` names the buttons of the drawing toolbar : they are icons, and an icon
 * with no name is announced as « button ». `list` is the list of the markers, and
 * `legend` the name of the legend.
 *
 * `empty`, `noStyle` and `failed` are what `Map` shows instead of a map ;
 * `geolocate` and `search` name the buttons of `MapGeolocate` and `MapSearch`,
 * `stop` the stops of `MapRoute` that have no name (`{0}`, their rank). `measure` is
 * the panel of `MapMeasure`.
 */
const map =
{
    fr :
    {
        draw :
        {
            circle    : 'Cercle' ,
            polygon   : 'Polygone' ,
            rectangle : 'Rectangle' ,
            redo      : 'Rétablir' ,
            select    : 'Sélectionner et modifier' ,
            undo      : 'Annuler' ,
        } ,
        empty     : 'Aucun lieu' ,
        failed    : 'La carte ne peut pas s’afficher sur cet appareil' ,
        geolocate : 'Ma position' ,
        legend    : 'Légende' ,
        list :
        {
            empty   : 'Aucun lieu à afficher' ,
            label   : 'Lieux de la carte' ,
            unnamed : 'Lieu {0}' ,
        } ,
        measure :
        {
            area      : 'Surface' ,
            clear     : 'Retirer les points' ,
            crossed   : 'Les côtés se croisent : déplacez un point' ,
            crow      : 'À vol d’oiseau' ,
            distance  : 'Distance' ,
            measure   : 'Mesurer' ,
            more      : { area : 'Il faut au moins trois points' , distance : 'Cliquez un deuxième point' } ,
            perimeter : 'Périmètre {0}' ,
            point     : 'Point {0}' ,
            redo      : 'Rétablir' ,
            start     : 'Cliquez sur la carte pour poser un point' ,
            stop      : 'Arrêter de mesurer' ,
            undo      : 'Annuler' ,
        } ,
        noStyle : 'Aucun style de carte' ,
        search  : 'Rechercher' ,
        stop    : 'Étape {0}' ,
    } ,
    en :
    {
        draw :
        {
            circle    : 'Circle' ,
            polygon   : 'Polygon' ,
            rectangle : 'Rectangle' ,
            redo      : 'Redo' ,
            select    : 'Select and edit' ,
            undo      : 'Undo' ,
        } ,
        empty     : 'No location' ,
        failed    : 'Map unavailable on this device' ,
        geolocate : 'My location' ,
        legend    : 'Legend' ,
        list :
        {
            empty   : 'No place to show' ,
            label   : 'Places on the map' ,
            unnamed : 'Place {0}' ,
        } ,
        measure :
        {
            area      : 'Area' ,
            clear     : 'Remove the points' ,
            crossed   : 'The sides cross: move a point' ,
            crow      : 'As the crow flies' ,
            distance  : 'Distance' ,
            measure   : 'Measure' ,
            more      : { area : 'Three points at least' , distance : 'Click a second point' } ,
            perimeter : 'Perimeter {0}' ,
            point     : 'Point {0}' ,
            redo      : 'Redo' ,
            start     : 'Click the map to add a point' ,
            stop      : 'Stop measuring' ,
            undo      : 'Undo' ,
        } ,
        noStyle : 'No map style' ,
        search  : 'Search' ,
        stop    : 'Stop {0}' ,
    } ,
} ;

export default map ;
