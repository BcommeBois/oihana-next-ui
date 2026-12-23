/**
 * Default labels of the map components.
 *
 * `draw` names the buttons of the drawing toolbar : they are icons, and an icon
 * with no name is announced as « button ». `list` is the list of the markers.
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
        list :
        {
            empty   : 'Aucun lieu à afficher' ,
            label   : 'Lieux de la carte' ,
            unnamed : 'Lieu {0}' ,
        } ,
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
        list :
        {
            empty   : 'No place to show' ,
            label   : 'Places on the map' ,
            unnamed : 'Place {0}' ,
        } ,
    } ,
} ;

export default map ;
