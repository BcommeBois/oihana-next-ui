/**
 * Default labels of the map components.
 *
 * `draw` names the buttons of the drawing toolbar : they are icons, and an icon
 * with no name is announced as « button ». `list` is the list of the markers.
 *
 * `empty`, `noStyle` and `failed` are what `Map` shows instead of a map ;
 * `geolocate` and `search` name the buttons of `MapGeolocate` and `MapSearch`,
 * `stop` the stops of `MapRoute` that have no name (`{0}`, their rank).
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
            select    : 'Sélectionner et modifier' ,
        } ,
        empty     : 'Aucun lieu' ,
        failed    : 'La carte ne peut pas s’afficher sur cet appareil' ,
        geolocate : 'Ma position' ,
        list :
        {
            empty   : 'Aucun lieu à afficher' ,
            label   : 'Lieux de la carte' ,
            unnamed : 'Lieu {0}' ,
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
            select    : 'Select and edit' ,
        } ,
        empty     : 'No location' ,
        failed    : 'Map unavailable on this device' ,
        geolocate : 'My location' ,
        list :
        {
            empty   : 'No place to show' ,
            label   : 'Places on the map' ,
            unnamed : 'Place {0}' ,
        } ,
        noStyle : 'No map style' ,
        search  : 'Search' ,
        stop    : 'Stop {0}' ,
    } ,
} ;

export default map ;
